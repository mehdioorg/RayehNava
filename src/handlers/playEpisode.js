const db = require("../database/db");
const playerMenu = require("../keyboards/playerMenu");

module.exports = (bot) => {

    bot.action(/^play_(\d+)$/, async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const episodeId = Number(ctx.match[1]);

            // دریافت قسمت انتخاب شده
            const episode = db.prepare(`
                SELECT *
                FROM episodes
                WHERE id=?
            `).get(episodeId);

            if (!episode) {
                return ctx.reply("❌ قسمت پیدا نشد.");
            }

            // تعداد کل قسمت‌های این کتاب
            const total = db.prepare(`
                SELECT COUNT(*) AS c
                FROM episodes
                WHERE book_id=?
            `).get(episode.book_id).c;

            await ctx.replyWithAudio(

                episode.audio_file_id,

                {
                    caption:
`🎧 قسمت ${episode.episode_number}

⏱ مدت: ${episode.duration || "نامشخص"} ثانیه`,

                    ...playerMenu(
                        episode,
                        total
                    )
                }

            );

        } catch (err) {

            console.error("PLAY EPISODE ERROR:", err);

            await ctx.reply(
                "❌ خطا در پخش قسمت."
            );

        }

    });

};