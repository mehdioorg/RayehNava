const { Markup } = require("telegraf");
const { getUser } = require("../database/userRepository");
const { getUserFavorites } = require("../database/favoritesRepository");

module.exports = (bot) => {

    bot.hears("👤 پروفایل", async (ctx) => {

        try {

            const user = getUser(ctx.from.id);

            if (!user) {
                return ctx.reply("❌ اطلاعات شما یافت نشد.");
            }

            // دریافت کتاب‌های مورد علاقه کاربر
            const favorites = getUserFavorites(ctx.from.id);

            let favoritesText = "";

            if (favorites.length === 0) {

                favoritesText =
`❤️ علاقه‌مندی‌های من:

هنوز کتابی به علاقه‌مندی‌های شما اضافه نشده است.`;

            } else {

                favoritesText =
`❤️ علاقه‌مندی‌های من:

${favorites
    .map((book, index) => `${index + 1}. 📖 ${book.title}`)
    .join("\n")}`;

            }

            const buttons = [];

            // پنل مالک
            if (user.role === "owner") {

                buttons.push([

                    Markup.button.callback(
                        "👑 پنل والامقام",
                        "open_owner_panel"
                    )

                ]);

            }

            // پنل مدیریت محتوا
            if (user.role === "content_admin") {

                buttons.push([

                    Markup.button.callback(
                        "🛡 پنل مدیریت محتوا",
                        "open_content_panel"
                    )

                ]);

            }

            await ctx.reply(

`👤 پروفایل شما

🆔 ${ctx.from.id}

👤 نام:
${user.first_name}

📛 نام کاربری:
${user.username || "-"}

🎖 نقش:
${user.role}

📅 عضویت:
${user.joined_at.split("T")[0]}

━━━━━━━━━━━━━━

${favoritesText}`,

                Markup.inlineKeyboard(buttons)

            );

        } catch (err) {

            console.error("PROFILE ERROR:", err);

            await ctx.reply(
                "❌ خطا در نمایش پروفایل."
            );

        }

    });

};