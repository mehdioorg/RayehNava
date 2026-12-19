const db = require("../database/db");
const { getRole } = require("../database/userRepository");
const { addLog } = require("../database/adminLogRepository");

module.exports = (bot) => {

    bot.action(/^confirm_admin_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner") {
            return;
        }

        const telegramId = Number(ctx.match[1]);

        const user = db.prepare(
            "SELECT * FROM users WHERE telegram_id=?"
        ).get(telegramId);

        if (!user) {
            return ctx.reply("❌ کاربر پیدا نشد.");
        }

        if (user.role === "owner") {
            return ctx.reply("⛔ مدیرکل قابل تغییر نیست.");
        }

        if (user.role === "content_admin") {
            return ctx.reply("⚠️ این کاربر از قبل مدیر محتوا است.");
        }

        db.prepare(
            "UPDATE users SET role='content_admin' WHERE telegram_id=?"
        ).run(telegramId);


        addLog(
            ctx.from.id,
            "ADD_ADMIN",
            telegramId
        );

        try {

            await ctx.telegram.sendMessage(
        
                telegramId,
        
        `🎉 تبریک!
        
        شما توسط مدیرکل مجموعه، به عنوان
        
        🛡 مدیر محتوای رایحه نوا
        
        منصوب شدید.
        
        از این پس از طریق بخش
        
        👤 پروفایل
        
        می‌توانید وارد
        
        🛡 پنل مدیریت محتوا
        
        شوید.
        
        برای شما آرزوی موفقیت داریم. 🌹`
        
            );
        
        } catch (err) {
        
            console.log("Cannot send message to new admin.");
        
        }
        
        
        await ctx.editMessageText(

`✅ مدیر محتوا با موفقیت اضافه شد.

👤 ${user.first_name}

ID : ${user.telegram_id}

Role : content_admin`

        );

    });

};