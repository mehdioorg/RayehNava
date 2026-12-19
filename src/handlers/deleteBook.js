const { getBookByBookId, deleteBook } = require("../database/bookRepository");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    // صفحه تأیید حذف
    bot.action(/^delete_book_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const bookId = ctx.match[1];

        const book = getBookByBookId(bookId);

        if (!book) {

            return ctx.reply("❌ کتاب پیدا نشد.");

        }

        await ctx.editMessageText(

`🗑 حذف کتاب

کتاب:

📚 ${book.title}

آیا مطمئن هستید؟`,

            Markup.inlineKeyboard([

                [

                    Markup.button.callback(
                        "✅ بله حذف شود",
                        `confirm_delete_book_${book.book_id}`
                    )

                ],

                [

                    Markup.button.callback(
                        "❌ خیر",
                        `admin_book_${book.book_id}`
                    )

                ]

            ])

        );

    });

    // حذف واقعی
    bot.action(/^confirm_delete_book_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const bookId = ctx.match[1];

        deleteBook(bookId);

        await ctx.editMessageText("✅ کتاب با موفقیت حذف شد.");

    });

};