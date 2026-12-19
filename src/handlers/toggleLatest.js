const {
    toggleLatest,
    getBookByBookId
} = require("../database/bookRepository");

const editBookMenu = require("../keyboards/editBookMenu");

module.exports = (bot) => {

    bot.action(/^toggle_latest_(.+)$/, async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const bookId = ctx.match[1];

            toggleLatest(bookId);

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

            await ctx.reply("❌ خطا در تغییر وضعیت جدیدترین کتاب.");

        }

    });

};