const { getBookByBookId } = require("../database/bookRepository");
const editBookMenu = require("../keyboards/editBookMenu");

module.exports = (bot) => {

    bot.action(/^edit_book_(.+)$/, async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const bookId = ctx.match[1];

            const book = getBookByBookId(bookId);

            if (!book) {
                return ctx.reply("❌ کتاب پیدا نشد.");
            }

            await ctx.editMessageText(

`✏️ ویرایش کتاب

📚 ${book.title}

یکی از گزینه‌های زیر را انتخاب کنید.`,

                editBookMenu(book)

            );

        } catch (err) {

            console.error(err);

            await ctx.reply("❌ خطا در باز کردن بخش ویرایش کتاب.");

        }

    });

};