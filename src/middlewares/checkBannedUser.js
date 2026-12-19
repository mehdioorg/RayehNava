const db = require("../database/db");

module.exports = async (ctx, next) => {

    // پیام‌های بدون کاربر را رد کن
    if (!ctx.from) {
        return next();
    }

    try {

        const user = db.prepare(`
            SELECT is_banned
            FROM users
            WHERE telegram_id = ?
        `).get(ctx.from.id);

        // اگر کاربر پیدا نشد
        if (!user) {
            return next();
        }

        // اگر کاربر مسدود است
        if (user.is_banned == 1) {

            // برای Callback Query
            if (ctx.callbackQuery) {

                await ctx.answerCbQuery(
                    "🚫 دسترسی شما به ربات مسدود شده است.",
                    {
                        show_alert: true
                    }
                );

                return;
            }

            // برای پیام‌های معمولی
            return ctx.reply(
                "🚫 دسترسی شما به این ربات مسدود شده است.\n\nدر صورت نیاز با مدیریت تماس بگیرید."
            );

        }

        // کاربر فعال است
        return next();

    } catch (err) {

        console.error(
            "BAN MIDDLEWARE ERROR:",
            err
        );

        return next();

    }

};