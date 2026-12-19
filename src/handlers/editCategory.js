const { updateBookCategory } = require("../database/bookRepository");

module.exports = (bot) => {

    bot.action(/^edit_category_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        ctx.session.editCategory = ctx.match[1];

        await ctx.reply("📂 دسته‌بندی جدید را ارسال کنید.");

    });

    bot.on("text", async (ctx, next) => {

        if (!ctx.session.editCategory)
            return next();

        updateBookCategory(
            ctx.session.editCategory,
            ctx.message.text
        );

        delete ctx.session.editCategory;

        await ctx.reply("✅ دسته‌بندی بروزرسانی شد.");

    });

};