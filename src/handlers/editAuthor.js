const { updateBookAuthor } = require("../database/bookRepository");

module.exports = (bot) => {

    bot.action(/^edit_author_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        ctx.session.editBookAuthor = ctx.match[1];

        await ctx.reply(

`👤 نام نویسنده جدید را ارسال کنید.

❌ /cancel`

        );

    });

    bot.on("text", async (ctx, next) => {

        if (!ctx.session.editBookAuthor)
            return next();

        updateBookAuthor(

            ctx.session.editBookAuthor,
            ctx.message.text

        );

        delete ctx.session.editBookAuthor;

        await ctx.reply("✅ نویسنده بروزرسانی شد.");

    });

};