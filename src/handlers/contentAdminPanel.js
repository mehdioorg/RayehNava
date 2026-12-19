const { isContentAdmin } = require("../utils/permissions");
const { getRole } = require("../database/userRepository");
const contentAdminMenu = require("../keyboards/contentAdminMenu");

module.exports = (bot) => {

    bot.action("open_content_panel", async (ctx) => {

        await ctx.answerCbQuery();

        const role = getRole(ctx.from.id);

        if (role !== "owner" && !isContentAdmin(ctx.from.id)) {

            return ctx.reply(
                "⛔ شما به این بخش دسترسی ندارید."
            );

        }

        await ctx.editMessageText(
            `🛡 پنل مدیریت محتوای رایحه نوا

به بخش مدیریت محتوای رایحه نوا خوش آمدید.`,
            contentAdminMenu()
        );

    });

};