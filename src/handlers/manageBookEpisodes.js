const { getBookByBookId } = require("../database/bookRepository");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    bot.action(/^manage_book_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const bookId = ctx.match[1];

        const book = getBookByBookId(bookId);

        if (!book) {
            return ctx.reply("❌ کتاب پیدا نشد.");
        }

        await ctx.editMessageText(

`🎙 مدیریت اپیزودها

📚 ${book.title}

یکی از گزینه‌های زیر را انتخاب کنید.`,

            Markup.inlineKeyboard([

                [
                    Markup.button.callback(
                        "➕ افزودن اپیزود",
                        `add_episode_${book.book_id}`
                    )
                ],

                [
                    Markup.button.callback(
                        "📋 لیست اپیزودها",
                        `episodes_list_${book.book_id}`
                    )
                ],

                [
                    Markup.button.callback(
                        "⬅️ بازگشت",
                        `admin_book_${book.book_id}`
                    )
                ]

            ])

        );

    });

};