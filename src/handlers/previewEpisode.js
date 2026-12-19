const db = require("../database/db");

module.exports = (bot) => {

    bot.action(/^preview_episode_(\d+)$/, async (ctx) => {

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

        if (!episode.audio_file_id) {
            return ctx.reply("❌ فایل صوتی ثبت نشده.");
        }

        await ctx.replyWithAudio(

            episode.audio_file_id,

            {
                caption:
`🎧 تست پخش

قسمت ${episode.episode_number}

${episode.title || ""}`
            }

        );

    });

};