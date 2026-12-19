const { getBooks } = require("../database/bookRepository");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    bot.action("list_books", async (ctx) => {

        await ctx.answerCbQuery();

        const books = getBooks();

        if (!books.length) {

            return ctx.reply("❌ هنوز هیچ کتابی ثبت نشده است.");

        }

        const keyboard = [];

        books.forEach(book => {

            keyboard.push([

                Markup.button.callback(
                    `📚 ${book.title}`,
                    `admin_book_${book.book_id}`
                )

            ]);

        });

        keyboard.push([

            Markup.button.callback(
                "⬅ بازگشت",
                "admin_books"
            )

        ]);

        await ctx.editMessageText(

            "📚 لیست کتاب‌های ثبت شده",

            Markup.inlineKeyboard(keyboard)

        );

    });

};