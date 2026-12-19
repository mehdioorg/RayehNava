const { isContentAdmin } = require("../utils/permissions");

module.exports = (bot) => {

    bot.action("add_book", async (ctx) => {

        await ctx.answerCbQuery();

        if (!isContentAdmin(ctx.from.id)) {

            return ctx.reply("❌ شما دسترسی به این بخش را ندارید.");

        }

        return ctx.scene.enter("add-book");

    });

};