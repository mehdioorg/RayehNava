
module.exports = (bot) => {

    bot.on("audio", async (ctx) => {

        console.log("UPLOAD HANDLER CALLED");

        return;

    });

};
const db = require("../database/db");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    bot.on("audio", async (ctx) => {

        console.log("UPLOAD HANDLER");
        console.log(ctx.session);
    
        if (!ctx.session?.addEpisodeBookId) {
            console.log("NO SESSION");
            return;
        }
    
        console.log("BOOK =", ctx.session.addEpisodeBookId);
    

        try {

            const bookId = ctx.session.addEpisodeBookId;
            const audio = ctx.message.audio;

            const lastEpisode = db.prepare(`
                SELECT MAX(episode_number) AS num
                FROM episodes
                WHERE book_id=?
            `).get(bookId);

            const episodeNumber = (lastEpisode.num || 0) + 1;

            console.log({
                bookId,
                episodeNumber,
                fileId: audio.file_id,
                duration: audio.duration,
                size: audio.file_size
            });
            
            db.prepare(`
                INSERT INTO episodes(

                    book_id,
                    episode_number,
                    title,
                    description,
                    duration,
                    audio_file_id,
                    file_size,
                    created_at

                )
                VALUES(?,?,?,?,?,?,?,?)
            `).run(

                bookId,
                episodeNumber,
                "@RayehNava",
                "",
                String(audio.duration),
                audio.file_id,
                String(audio.file_size),
                new Date().toISOString()

            );

            db.prepare(`
                UPDATE books
                SET total_episodes = total_episodes + 1
                WHERE book_id=?
            `).run(bookId);

            const savedBookId = bookId;

            delete ctx.session.addEpisodeBookId;
            
            await ctx.reply(
                `✅ قسمت ${episodeNumber} با موفقیت ذخیره شد.`,
                Markup.inlineKeyboard([
                    [
                        Markup.button.callback(
                            "🔙 بازگشت به مدیریت اپیزودها",
                            `manage_book_${savedBookId}`
                        )
                    ]
                ])
            );

        } catch (err) {

            console.error("UPLOAD ERROR:");
            console.error(err);
            console.error(err.message);
            console.error(err.stack);
            
            await ctx.reply(
                "❌ خطا در ذخیره اپیزود."
            );

        }

    });

};
