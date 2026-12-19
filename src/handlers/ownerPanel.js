const ownerPanel = require("../keyboards/ownerPanel");
const { getRole } = require("../database/userRepository");

module.exports = (bot) => {

    bot.action("open_owner_panel", async (ctx) => {

        await ctx.answerCbQuery();

        const role = getRole(ctx.from.id);

        if (role !== "owner") {

            return ctx.reply("⛔ شما دسترسی به این بخش را ندارید.");

        }

        await ctx.editMessageText(

`👑 پنل والامقام راحیه نوا

-------------

از این بخش می‌توانید تمام قسمت‌های ربات را مدیریت کنید.`,

            ownerPanel()

        );

    });

};
