const { updateBookDescription } = require("../database/bookRepository");

module.exports = (bot) => {

    bot.action(/^edit_description_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        ctx.session.editDescription = ctx.match[1];

        await ctx.reply("📝 توضیحات جدید را ارسال کنید.");

    });

    bot.on("text", async (ctx, next) => {

        if (!ctx.session.editDescription)
            return next();

        updateBookDescription(
            ctx.session.editDescription,
            ctx.message.text
        );

        delete ctx.session.editDescription;

        await ctx.reply("✅ توضیحات بروزرسانی شد.");

    });

};