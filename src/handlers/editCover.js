const { updateBookCover } = require("../database/bookRepository");

module.exports = (bot) => {

    bot.action(/^edit_cover_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        ctx.session.editCover = ctx.match[1];

        await ctx.reply(

`🖼 کاور جدید را ارسال کنید.

فقط عکس ارسال کنید.`

        );

    });

    bot.on("photo", async (ctx, next) => {

        if (!ctx.session.editCover)
            return next();

        const photo = ctx.message.photo.pop();

        updateBookCover(

            ctx.session.editCover,
            photo.file_id

        );

        delete ctx.session.editCover;

        await ctx.reply("✅ کاور کتاب بروزرسانی شد.");

    });

};