const { updateBookTranslator } = require("../database/bookRepository");

module.exports = (bot) => {

    bot.action(/^edit_translator_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        ctx.session.editTranslator = ctx.match[1];

        await ctx.reply("🌍 مترجم جدید را ارسال کنید.");

    });

    bot.on("text", async (ctx, next) => {

        if (!ctx.session.editTranslator)
            return next();

        updateBookTranslator(
            ctx.session.editTranslator,
            ctx.message.text
        );

        delete ctx.session.editTranslator;

        await ctx.reply("✅ مترجم بروزرسانی شد.");

    });

};