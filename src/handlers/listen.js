const { getBookByBookId } = require("../database/bookRepository");
const { getEpisodes } = require("../database/episodesRepository");
const playerMenu = require("../keyboards/playerMenu");

module.exports = (bot) => {

    bot.action(/^listen_(.+)$/, async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const bookId = ctx.match[1];

            const book = getBookByBookId(bookId);

            if (!book) {
                return ctx.reply("❌ کتاب پیدا نشد.");
            }

            // دریافت اپیزودهای کتاب
            const episodes = getEpisodes(book.book_id);


            if (episodes.length === 0) {
                return ctx.reply(
                    "❌ هنوز هیچ اپیزودی برای این کتاب ثبت نشده است."
                );
            }

            // اولین اپیزود
            const firstEpisode = episodes[0];

            await ctx.replyWithAudio(
                firstEpisode.audio_file_id,
                {
                    caption:
            `🎵 ${book.title}
            
            قسمت ${firstEpisode.episode_number}
            
            ${firstEpisode.title || ""}`,
            
            ...playerMenu(firstEpisode, book.total_episodes)
                }
            );

        } catch (err) {

            console.error("LISTEN ERROR:", err);

            await ctx.reply(
                "❌ خطایی در شروع پخش کتاب رخ داد."
            );

        }

    });

};