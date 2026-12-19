const settings = require("../database/settingsRepository");
const { getRole } = require("../database/userRepository");


module.exports = async (ctx, next) => {


    const maintenance =
        settings.get("maintenance_mode");


    // اگر تعمیرات خاموش است
    if (maintenance !== "true") {

        return next();

    }


    // نقش کاربر
    const role = getRole(ctx.from.id);


    // Owner و Admin ها عبور کنند
    if (
        role === "owner" ||
        role === "admin" ||
        role === "content_admin"
    ) {

        return next();

    }


    // کاربران عادی
    return ctx.reply(
`🛠 رایحه نوا در حال بروزرسانی است.

لطفاً کمی بعد دوباره تلاش کنید.
`
    );


};