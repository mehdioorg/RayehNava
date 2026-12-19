const { Markup } = require("telegraf");
const db = require("../database/db");
const { getRole } = require("../database/userRepository");

const waitingUsers = new Set();

module.exports = (bot) => {

    bot.action("add_admin", async (ctx) => {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner") {
            return;
        }

        waitingUsers.add(ctx.from.id);

        await ctx.reply(

`➕ افزودن مدیر محتوا

آیدی عددی کاربر را ارسال کنید.

مثال:

1811008915`

        );

    });

    bot.on("text", async (ctx, next) => {

        if (!waitingUsers.has(ctx.from.id))
            return next();

        waitingUsers.delete(ctx.from.id);

        const telegramId = Number(ctx.message.text);

        if (isNaN(telegramId)) {

            return ctx.reply("❌ آیدی نامعتبر است.");

        }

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

        await ctx.reply(

`👤 ${user.first_name}

ID : ${user.telegram_id}

Username :
${user.username || "-"}

آیا این کاربر مدیر محتوا شود؟`,

            Markup.inlineKeyboard([

                [

                    Markup.button.callback(

                        "✅ تایید",

                        `confirm_admin_${user.telegram_id}`

                    )

                ],

                [

                    Markup.button.callback(

                        "❌ انصراف",

                        "owner_admins"

                    )

                ]

            ])

        );

    });

};