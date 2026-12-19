const { updateBookNarrator } = require("../database/bookRepository");

module.exports = (bot) => {

    bot.action(/^edit_narrator_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        ctx.session.editNarrator = ctx.match[1];

        await ctx.reply("🎙 گوینده جدید را ارسال کنید.");

    });

    bot.on("text", async (ctx, next) => {

        if (!ctx.session.editNarrator)
            return next();

        updateBookNarrator(
            ctx.session.editNarrator,
            ctx.message.text
        );

        delete ctx.session.editNarrator;

        await ctx.reply("✅ گوینده بروزرسانی شد.");

    });

};