console.log("🔥 LOADING publishNotification.js");


const { getRole, getAllUsers } = require("../database/userRepository");
const { isContentAdmin } = require("../utils/permissions");
const { addLog } = require("../database/logRepository");

module.exports = (bot) => {

    console.log("🔥 publishNotification HANDLER REGISTERED");

    // =====================================
    // شروع اعلان انتشار
    // =====================================

    bot.action("publish_notification", async (ctx) => {

        await ctx.answerCbQuery();


        const role = getRole(ctx.from.id);


        if (
            role !== "owner"
           )
           {
            return ctx.reply(
            "⛔ فقط Owner دسترسی دارد."
            );
           }


        ctx.session.publishNotification = true;


        await ctx.reply(
`📢 ارسال اعلان انتشار

لطفاً متن تبلیغاتی مورد نظر را ارسال کنید.

مثال:

🎧 اثر جدید رایحه نوا منتشر شد...

❌ برای لغو عملیات بنویسید:
لغو`
        );


    });



    // =====================================
    // دریافت متن اعلان
    // =====================================

    bot.on("text", async (ctx) => {

        console.log(
            "🔥 PUBLISH TEXT HANDLER:",
            ctx.message.text
        );
    
    
        console.log(
            "🔥 SESSION:",
            ctx.session
        );
    
    
        if (!ctx.session?.publishNotification) {
            return;
        }


        // لغو
        if (ctx.message.text === "لغو") {


            delete ctx.session.publishNotification;
            delete ctx.session.notificationText;


            return ctx.reply(
                "❌ عملیات اعلان لغو شد."
            );


        }



        const text = ctx.message.text;



        if (!text) {


            return ctx.reply(
                "⚠️ لطفاً فقط متن ارسال کنید."
            );


        }



        // ذخیره متن

        ctx.session.notificationText = text;

ctx.session.publishNotificationStep = "confirm";

const totalUsers = getAllUsers().length;

await ctx.reply(
    `📝 پیش‌نمایش پیام:
    
    ----------------
    
    ${text}
    
    ----------------
    
    👥 تعداد گیرندگان:
    ${totalUsers} نفر
    
    آیا ارسال شود؟`,
    {
    reply_markup:{
    inline_keyboard:[
    [
    {
    text:"✅ ارسال همگانی",
    callback_data:"confirm_notification"
    }
    ],
    [
    {
    text:"❌ لغو",
    callback_data:"cancel_notification"
    }
    ]
    ]
    }
    }
    );



    });





    // =====================================
    // تایید ارسال اعلان
    // =====================================


    bot.action("confirm_notification", async (ctx) => {

        console.log("CONFIRM NOTIFICATION STARTED");

        await ctx.answerCbQuery().catch(() => {});



        const text = ctx.session.notificationText;



        if (!text) {


            return ctx.reply(
                "❌ متن اعلان پیدا نشد."
            );


        }



        const users = getAllUsers();

        console.log(
            "USERS COUNT:",
            users.length
        );
        
        console.log(
            "USERS LIST:",
            users
        );



        let success = 0;
        let failed = 0;



        for (const user of users) {


            try {


                await bot.telegram.sendMessage(
                    user.telegram_id,
                    text
                );


                success++;


            } catch (err) {


                failed++;


                console.log(
                    "NOTIFICATION FAILED:",
                    user.telegram_id
                );


            }


        }
        addLog(
            ctx.from.id,
            "broadcast_message",
            `ارسال پیام همگانی | موفق: ${success} | ناموفق: ${failed}`
        );





        // پاک کردن Session

        delete ctx.session.publishNotification;
        delete ctx.session.notificationText;



        await ctx.editMessageText(
`📢 اعلان ارسال شد.

✅ موفق:
${success} کاربر

❌ ناموفق:
${failed} کاربر`
        );



    });






    // =====================================
    // لغو اعلان
    // =====================================


    bot.action("cancel_notification", async (ctx) => {


        await ctx.answerCbQuery();



        delete ctx.session.publishNotification;
        delete ctx.session.notificationText;



        await ctx.editMessageText(
            "❌ ارسال اعلان لغو شد."
        );


    });



};