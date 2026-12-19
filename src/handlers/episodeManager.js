const episodeMenu = require("../keyboards/episodeMenu");
const db = require("../database/db");

module.exports = (bot) => {

    bot.action(/^episode_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const episodeId = Number(ctx.match[1]);

        const episode = db.prepare(`
            SELECT *
            FROM episodes
            WHERE id=?
        `).get(episodeId);

        if (!episode) {
            return ctx.reply("❌ اپیزود پیدا نشد.");
        }

        await ctx.editMessageText(

`🎵 قسمت ${episode.episode_number}

📝 ${episode.title || "بدون عنوان"}

یکی از گزینه‌های زیر را انتخاب کنید.`,

            episodeMenu(episode)

        );

    });

};