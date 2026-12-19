const { Markup } = require("telegraf");
const { getRole } = require("../database/userRepository");
const settings = require("../database/settingsRepository");


module.exports = (bot) => {


    bot.action("owner_settings", async (ctx) => {

        await ctx.answerCbQuery()
            .catch(() => {});


        if (getRole(ctx.from.id) !== "owner") {

            return ctx.reply(
                "⛔ فقط Owner دسترسی دارد."
            );

        }


        const maintenance =
            settings.get("maintenance_mode") || "false";


        await ctx.editMessageText(

`⚙️ تنظیمات Owner رایحه نوا

━━━━━━━━━━━━━━

وضعیت ربات:

${
    maintenance === "true"
        ? "🔴 حالت تعمیرات فعال"
        : "🟢 ربات فعال"
}

━━━━━━━━━━━━━━`,

Markup.inlineKeyboard([

    [
        Markup.button.callback(
            maintenance === "true"
                ? "🟢 فعال کردن ربات"
                : "🔴 فعال کردن حالت تعمیرات",
            "toggle_maintenance"
        )
    ],

    [
        Markup.button.callback(
            "🔙 بازگشت",
            "open_owner_panel"
        )
    ]

])

        );


    });


// ===============================
// تغییر وضعیت تعمیرات
// ===============================

bot.action("toggle_maintenance", async (ctx) => {

    await ctx.answerCbQuery()
        .catch(() => {});


    if (getRole(ctx.from.id) !== "owner") {

        return ctx.reply(
            "⛔ فقط Owner دسترسی دارد."
        );

    }


    const current =
        settings.get("maintenance_mode") || "false";


    const newStatus =
        current === "true"
            ? "false"
            : "true";


    settings.set(
        "maintenance_mode",
        newStatus
    );


    await ctx.editMessageText(

`⚙️ تنظیمات Owner رایحه نوا

━━━━━━━━━━━━━━

وضعیت ربات:

${
    newStatus === "true"
        ? "🔴 حالت تعمیرات فعال شد"
        : "🟢 ربات فعال شد"
}

━━━━━━━━━━━━━━`,

Markup.inlineKeyboard([

    [
        Markup.button.callback(
            newStatus === "true"
                ? "🟢 فعال کردن ربات"
                : "🔴 فعال کردن حالت تعمیرات",
            "toggle_maintenance"
        )
    ],

    [
        Markup.button.callback(
            "🔙 بازگشت",
            "open_owner_panel"
        )
    ]

])

    );


});


};