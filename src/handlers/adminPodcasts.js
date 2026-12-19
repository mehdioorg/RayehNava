const adminPodcastsMenu = require("../keyboards/adminPodcastsMenu");
const { isContentAdmin } = require("../utils/permissions");
const { getRole } = require("../database/userRepository");

module.exports = (bot) => {

    bot.action("admin_podcasts", async (ctx) => {

        await ctx.answerCbQuery();

        const role = getRole(ctx.from.id);

        if (role !== "owner" && !isContentAdmin(ctx.from.id)) {

            return ctx.reply(
                "⛔ شما به این بخش دسترسی ندارید."
            );

        }

        await ctx.editMessageText(

`🎙 مدیریت پادکست‌ها

از این بخش می‌توانید پادکست‌های رایحه نوا را مدیریت کنید.`,

            adminPodcastsMenu()

        );

    });

};