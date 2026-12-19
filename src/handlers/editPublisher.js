const { updateBookPublisher } = require("../database/bookRepository");

module.exports = (bot) => {

    bot.action(/^edit_publisher_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        ctx.session.editPublisher = ctx.match[1];

        await ctx.reply("🏢 ناشر جدید را ارسال کنید.");

    });

    bot.on("text", async (ctx, next) => {

        if (!ctx.session.editPublisher)
            return next();

        updateBookPublisher(
            ctx.session.editPublisher,
            ctx.message.text
        );

        delete ctx.session.editPublisher;

        await ctx.reply("✅ ناشر بروزرسانی شد.");

    });

};