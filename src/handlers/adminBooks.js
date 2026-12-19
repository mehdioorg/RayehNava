const { isContentAdmin } = require("../utils/permissions");
const adminBooksMenu = require("../keyboards/adminBooksMenu");

module.exports = (bot) => {

    bot.action("admin_books", async (ctx) => {

        await ctx.answerCbQuery();

        if (!isContentAdmin(ctx.from.id)) {
            return ctx.reply("⛔ شما به این بخش دسترسی ندارید.");
        }

        await ctx.editMessageText(

`📚 مدیریت کتاب‌های صوتی

از این بخش می‌توانید کتاب‌های صوتی رایحه نوا را مدیریت کنید.

━━━━━━━━━━━━━━━━━━

یکی از گزینه‌های زیر را انتخاب کنید.`,

            adminBooksMenu()

        );

    });

};