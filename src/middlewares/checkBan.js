const { getUser } = require("../database/userRepository");

module.exports = async (ctx, next) => {

    try {

        if (!ctx.from) {
            return next();
        }

        const user = getUser(ctx.from.id);

        if (!user) {
            return next();
        }

        if (Number(user.is_banned) === 1) {

            // اگر کاربر روی دکمه‌ای کلیک کرده
            if (ctx.callbackQuery) {

                await ctx.answerCbQuery(
                    "🚫 حساب شما مسدود شده است.",
                    {
                        show_alert: true
                    }
                );

            } else {

                await ctx.reply(
`🚫 دسترسی شما مسدود شده است.

حساب شما توسط مدیریت مسدود شده است و امکان استفاده از ربات را ندارید.`
                );

            }

            // ⛔ اجازه ادامه به Handlerهای بعدی نده
            return;

        }

        return next();

    } catch (err) {

        console.error(
            "CHECK BAN ERROR:",
            err
        );

        return next();

    }

};