const db = require("../database/db");
const { Markup } = require("telegraf");
const { getRole } = require("../database/userRepository");

module.exports = (bot) => {

    bot.action(/^admin_info_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner")
            return;

        const telegramId = Number(ctx.match[1]);

        const user = db.prepare(
            "SELECT * FROM users WHERE telegram_id=?"
        ).get(telegramId);

        if (!user) {

            return ctx.editMessageText("❌ کاربر پیدا نشد.");

        }

        await ctx.editMessageText(

`👤 ${user.first_name}

🆔 ${user.telegram_id}

👤 نام:
${user.first_name}

📛 نام خانوادگی:
${user.last_name || "-"}

📌 یوزرنیم:
${user.username || "-"}

🛡 نقش:
${user.role}

📅 عضویت:
${user.joined_at.split("T")[0]}`,

            Markup.inlineKeyboard([

                [

                    Markup.button.callback(

                        "❌ حذف از مدیران",

                        `remove_admin_${user.telegram_id}`

                    )

                ],

                [

                    Markup.button.callback(

                        "🔙 بازگشت",

                        "list_admins"

                    )

                ]

            ])

        );

    });

};