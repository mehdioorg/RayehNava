const db = require("../database/db");
const { Markup } = require("telegraf");
const { getRole } = require("../database/userRepository");

module.exports = (bot) => {

    bot.action(/^remove_admin_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner")
            return;

        const telegramId = Number(ctx.match[1]);

        const user = db.prepare(
            "SELECT * FROM users WHERE telegram_id=?"
        ).get(telegramId);

        if (!user)
            return ctx.reply("❌ کاربر پیدا نشد.");

        if (user.role === "owner")
            return ctx.reply("⛔ مدیرکل قابل حذف نیست.");

        await ctx.editMessageText(

`⚠️ حذف مدیر محتوا

آیا از حذف

${user.first_name}

مطمئن هستید؟`,

            Markup.inlineKeyboard([

                [

                    Markup.button.callback(
                        "✅ بله",
                        `confirm_remove_admin_${telegramId}`
                    )

                ],

                [

                    Markup.button.callback(
                        "❌ خیر",
                        `admin_info_${telegramId}`
                    )

                ]

            ])

        );

    });

};