const episodes = require("../data/episodes");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    bot.action(/^page_(.+)_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const bookId = ctx.match[1];
        const page = Number(ctx.match[2]);

        const list = episodes[bookId];

        if (!list) {
            return ctx.reply("❌ اپیزودی پیدا نشد.");
        }

        const perPage = 5;

        const start = (page - 1) * perPage;
        const end = start + perPage;

        const keyboard = [];

        list.slice(start, end).forEach(ep => {

            keyboard.push([
                Markup.button.callback(
                    `🎧 ${ep.title}`,
                    `play_${bookId}_${ep.id}`
                )
            ]);

        });

        const nav = [];

        if (page > 1) {
            nav.push(
                Markup.button.callback(
                    "⬅️ قبلی",
                    `page_${bookId}_${page - 1}`
                )
            );
        }

        if (end < list.length) {
            nav.push(
                Markup.button.callback(
                    "➡️ بعدی",
                    `page_${bookId}_${page + 1}`
                )
            );
        }

        if (nav.length) {
            keyboard.push(nav);
        }

        await ctx.editMessageReplyMarkup({
            inline_keyboard: keyboard
        });

    });

};