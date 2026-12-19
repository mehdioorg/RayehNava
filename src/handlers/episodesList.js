const { getBookByBookId } = require("../database/bookRepository");
const { getEpisodes } = require("../database/episodesRepository");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    bot.action(/^episodes_list_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();
    
        const bookId = ctx.match[1];
    
        console.log("==========");
        console.log("Callback:", ctx.callbackQuery.data);
        console.log("bookId:", bookId);
    
        const book = getBookByBookId(bookId);
    
        console.log("Book:", book);
    
        if (!book) {
            return ctx.reply("کتاب پیدا نشد.");
        }
        const episodes = getEpisodes(book.book_id);

        const keyboard = [];

        if (episodes.length === 0) {

            keyboard.push([
                Markup.button.callback(
                    "❌ هنوز اپیزودی ثبت نشده",
                    "nothing"
                )
            ]);

        } else {

            episodes.forEach(ep => {

                keyboard.push([

                    Markup.button.callback(
                        `🎙 قسمت ${ep.episode_number}`,
                        `episode_${ep.id}`
                    )

                ]);

            });

        }

        keyboard.push([

            Markup.button.callback(
                "⬅️ بازگشت",
                `manage_book_${book.book_id}`
            )

        ]);

        await ctx.editMessageText(

`📚 ${book.title}

🎙 لیست اپیزودها`,

            Markup.inlineKeyboard(keyboard)

        );

    });

};