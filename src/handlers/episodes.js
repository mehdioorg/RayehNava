const { getBookByBookId } = require("../database/bookRepository");
const { getEpisodes } = require("../database/episodesRepository");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    bot.action(/^episodes_(.+)$/, async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const bookUniqueId = ctx.match[1];

            console.log("EPISODES CALLBACK:", ctx.callbackQuery.data);
            console.log("BOOK UNIQUE ID:", bookUniqueId);

            const book = getBookByBookId(bookUniqueId);

            console.log("BOOK:", book);

            if (!book) {
                return ctx.reply("❌ کتاب پیدا نشد.");
            }

            const episodes = getEpisodes(book.book_id);

            console.log("BOOK ID:", book.book_id);
            console.log("EPISODES:", episodes);

            if (episodes.length === 0) {

                return ctx.reply(
                    "❌ هنوز هیچ قسمتی برای این کتاب ثبت نشده است."
                );

            }

            const keyboard = [];

            // نمایش قسمت‌ها به صورت دوتایی
            for (let i = 0; i < episodes.length; i += 2) {

                const row = [];

                row.push(
                    Markup.button.callback(
                        `▶️ قسمت ${episodes[i].episode_number}`,
                        `play_${episodes[i].id}`
                    )
                );

                if (episodes[i + 1]) {

                    row.push(
                        Markup.button.callback(
                            `▶️ قسمت ${episodes[i + 1].episode_number}`,
                            `play_${episodes[i + 1].id}`
                        )
                    );

                }

                keyboard.push(row);

            }


            // بازگشت به مشاهده کتاب
            keyboard.push([

                Markup.button.callback(
                    "🔙 بازگشت",
                    `book_${book.book_id}`
                )

            ]);

            await ctx.reply(
                `📖 فهرست قسمت‌های کتاب «${book.title}»`,
                Markup.inlineKeyboard(keyboard)
            );

        } catch (err) {

            console.error("EPISODES LIST ERROR:", err);

            await ctx.reply(
                "❌ خطا در نمایش فهرست قسمت‌ها."
            );

        }

    });

};