const { updateBookTitle } = require("../database/bookRepository");

module.exports = (bot) => {

    bot.action(/^edit_title_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const bookId = ctx.match[1];

        ctx.session.editBookTitle = bookId;

        await ctx.reply(

`✏ عنوان جدید کتاب را ارسال کنید.

برای لغو:

❌ /cancel`

        );

    });

    bot.on("text", async (ctx, next) => {

        if (!ctx.session.editBookTitle)
            return next();

        const bookId = ctx.session.editBookTitle;

        updateBookTitle(

            bookId,
            ctx.message.text

        );

        delete ctx.session.editBookTitle;

        await ctx.reply("✅ عنوان کتاب بروزرسانی شد.");

    });

};