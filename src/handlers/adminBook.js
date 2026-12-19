const { getBookByBookId } = require("../database/bookRepository");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    bot.action(/^admin_book_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const bookId = ctx.match[1];

        const book = getBookByBookId(bookId);

        if (!book) {

            return ctx.reply("❌ کتاب پیدا نشد.");

        }

        await ctx.editMessageText(

`📚 ${book.title}

از این بخش می‌توانید کتاب را مدیریت کنید.`,

            Markup.inlineKeyboard([

                [

                    Markup.button.callback(
                        "✏ ویرایش کتاب",
                        `edit_book_${book.book_id}`
                    )

                ],

                [

                    Markup.button.callback(
                        "🎙 مدیریت اپیزودهای کتاب",
                        `manage_book_${book.book_id}`
                    )

                ],

                [

                    Markup.button.callback(
                        "🗑 حذف کتاب",
                        `delete_book_${book.book_id}`
                    )

                ],

                [

                    Markup.button.callback(
                        "⬅ بازگشت",
                        "list_books"
                    )

                ]

            ])

        );

    });

};