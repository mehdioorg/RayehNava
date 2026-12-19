const {
    toggleFeatured,
    getBookByBookId
} = require("../database/bookRepository");

const editBookMenu = require("../keyboards/editBookMenu");

module.exports = (bot) => {

    bot.action(/^toggle_featured_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const bookId = ctx.match[1];

        toggleFeatured(bookId);

        const book = getBookByBookId(bookId);

        await ctx.editMessageText(

`📚 ویرایش کتاب

کتاب:
${book.title}

یکی از گزینه‌های زیر را انتخاب کنید.`,

            editBookMenu(book)

        );

    });

};