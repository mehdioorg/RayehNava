const ownerAdmins = require("../keyboards/ownerAdmins");
const { getRole } = require("../database/userRepository");
const db = require("../database/db");

module.exports = (bot) => {

    bot.action("owner_admins", async (ctx) => {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner") {
            return;
        }

        const adminsCount = db.prepare(
            "SELECT COUNT(*) AS total FROM users WHERE role='content_admin'"
        ).get().total;

        await ctx.editMessageText(

`👥 مدیریت مدیران محتوا

از این بخش می‌توانید مدیران محتوای مجموعه رایحه نوا را مدیریت کنید.

━━━━━━━━━━━━━━━━━━

📊 تعداد مدیران فعال: ${adminsCount}

برای ادامه یکی از گزینه‌های زیر را انتخاب کنید.`,

            ownerAdmins()

        );

    });

};