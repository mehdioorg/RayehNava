const db = require("../database/db");
const { getRole } = require("../database/userRepository");
const { addLog } = require("../database/adminLogRepository");

module.exports = (bot) => {

    bot.action(/^confirm_remove_admin_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner") {
            return;
        }

        const telegramId = Number(ctx.match[1]);

        db.prepare(
            "UPDATE users SET role='user' WHERE telegram_id=?"
        ).run(telegramId);

        addLog(
            ctx.from.id,
            "REMOVE_ADMIN",
            telegramId
        );

        // ارسال پیام به مدیر حذف شده
        try {

            await ctx.telegram.sendMessage(

                telegramId,

`⚠️ دسترسی مدیریت لغو شد

سلام،

دسترسی شما به عنوان

🛡 مدیر محتوای رایحه نوا

توسط مدیرکل مجموعه لغو شده است.

از این پس امکان ورود به پنل مدیریت محتوا و انجام عملیات مدیریتی را نخواهید داشت.

از همکاری و همراهی شما با مجموعه رایحه نوا سپاسگزاریم. 🌹`

            );

        } catch (err) {

            console.log("Cannot send remove notification:", err.message);

        }

        await ctx.editMessageText(

`✅ مدیر محتوا با موفقیت حذف شد.

👤 شناسه:
${telegramId}

🔄 نقش فعلی:
کاربر عادی`

        );

    });

};