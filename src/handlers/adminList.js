const db = require("../database/db");
const { Markup } = require("telegraf");
const { getRole } = require("../database/userRepository");

module.exports = (bot) => {

    bot.action("list_admins", async (ctx) => {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner") {
            return;
        }

        const admins = db.prepare(`
            SELECT *
            FROM users
            WHERE role='content_admin'
            ORDER BY first_name
        `).all();

        if (admins.length === 0) {

            return ctx.editMessageText(
                "📭 هنوز هیچ مدیر محتوایی ثبت نشده است."
            );

        }

        const buttons = [];

        admins.forEach(user => {

            buttons.push([

                Markup.button.callback(

                    `👤 ${user.first_name}`,

                    `admin_info_${user.telegram_id}`

                )

            ]);

        });

        buttons.push([

            Markup.button.callback(
                "🔙 بازگشت",
                "owner_admins"
            )

        ]);

        await ctx.editMessageText(

            "👥 لیست مدیران محتوا",

            Markup.inlineKeyboard(buttons)

        );

    });

};