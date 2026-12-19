const { getBooks } = require("../database/bookRepository");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    bot.action("manage_episodes", async (ctx) => {

        await ctx.answerCbQuery();

        const books = getBooks();

        if (books.length === 0) {

            return ctx.reply("❌ هنوز هیچ کتابی ثبت نشده است.");

        }

        const keyboard = books.map(book => [

            Markup.button.callback(

                `📚 ${book.title}`,

                `manage_book_${book.book_id}`

            )

        ]);

        keyboard.push([

            Markup.button.callback(
                "🔙 بازگشت",
                "admin_books"
            )

        ]);

        await ctx.editMessageText(

            "📚 کتاب موردنظر را برای مدیریت اپیزودها انتخاب کنید.",

            Markup.inlineKeyboard(keyboard)

        );

    });

};