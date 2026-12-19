const db = require("../database/db");
const { getRole } = require("../database/userRepository");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    bot.action(/^owner_toggle_ban_(\d+)$/, async (ctx) => {

        try {

            await ctx.answerCbQuery();

            // فقط Owner
            if (getRole(ctx.from.id) !== "owner") {

                return ctx.reply(
                    "⛔ شما دسترسی به این بخش را ندارید."
                );

            }

            const telegramId = Number(ctx.match[1]);

            const user = db.prepare(`
                SELECT *
                FROM users
                WHERE telegram_id = ?
            `).get(telegramId);

            if (!user) {

                return ctx.reply(
                    "❌ کاربر پیدا نشد."
                );

            }

            // تغییر وضعیت
            const newStatus =
                user.is_banned == 1
                    ? 0
                    : 1;

            db.prepare(`
                UPDATE users
                SET is_banned = ?
                WHERE telegram_id = ?
            `).run(
                newStatus,
                telegramId
            );

            const statusText =
                newStatus === 1
                    ? "🚫 کاربر با موفقیت سیشتیر شد."
                    : "✅ مسدودی کاربر با موفقیت برداشته شد.";

            await ctx.answerCbQuery(
                statusText
            );

            // اطلاعات جدید کاربر
            const updatedUser = db.prepare(`
                SELECT *
                FROM users
                WHERE telegram_id = ?
            `).get(telegramId);

            const status =
                updatedUser.is_banned == 1
                    ? "🚫 مسدود"
                    : "🟢 فعال";

            await ctx.editMessageText(

`👤 اطلاعات کاربر

━━━━━━━━━━━━━━

👤 نام:
${updatedUser.first_name || "-"}

📛 نام کاربری:
${
    updatedUser.username
        ? "@" + updatedUser.username
        : "-"
}

🆔 شناسه تلگرام:
${updatedUser.telegram_id}

🎖 نقش:
${updatedUser.role}

📌 وضعیت:
${status}

📅 تاریخ عضویت:
${
    updatedUser.joined_at
        ? updatedUser.joined_at.split("T")[0]
        : "-"
}

━━━━━━━━━━━━━━`,

                Markup.inlineKeyboard([

                    [
                        Markup.button.callback(
                            updatedUser.is_banned == 1
                                ? "✅ رفع سیشتیری"
                                : "🚫سیشتیر",
                            `owner_toggle_ban_${updatedUser.telegram_id}`
                        )
                    ],

                    [
                        Markup.button.callback(
                            "🔙 بازگشت به کاربران",
                            "owner_all_users"
                        )
                    ],

                    [
                        Markup.button.callback(
                            "🏠 پنل Owner",
                            "open_owner_panel"
                        )
                    ]

                ])

            );

        } catch (err) {

            console.error(
                "OWNER BAN ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در تغییر وضعیت کاربر."
            );

        }

    });

};