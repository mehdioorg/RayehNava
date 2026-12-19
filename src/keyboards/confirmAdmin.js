const db = require("../database/db");
const { getRole } = require("../database/userRepository");

module.exports = (bot) => {

    bot.action(/^confirm_admin_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner") {
            return ctx.reply("⛔ دسترسی ندارید.");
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

        db.prepare(
            "UPDATE users SET role='content_admin' WHERE telegram_id=?"
        ).run(telegramId);

        await ctx.editMessageText(

`✅ مدیر محتوا اضافه شد

👤 ${user.first_name}

ID:
${user.telegram_id}

Username:
${user.username || "-"}

Role:
content_admin`

        );

    });

};