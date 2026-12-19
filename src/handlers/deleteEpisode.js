const db = require("../database/db");
const { deleteEpisode } = require("../database/episodesRepository");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    // ==========================================
    // نمایش صفحه تأیید حذف اپیزود
    // ==========================================

    bot.action(/^delete_episode_(\d+)$/, async (ctx) => {

        try {

            console.log("🔥 DELETE BUTTON CLICKED");

            await ctx.answerCbQuery();

            const episodeId = Number(ctx.match[1]);

            const episode = db.prepare(`
                SELECT *
                FROM episodes
                WHERE id=?
            `).get(episodeId);

            if (!episode) {

                return ctx.reply(
                    "❌ اپیزود پیدا نشد."
                );

            }

            await ctx.editMessageText(

`🗑 حذف اپیزود

🎵 قسمت ${episode.episode_number}

📝 ${episode.title || "بدون عنوان"}

⚠️ آیا از حذف این اپیزود مطمئن هستید؟`,

                Markup.inlineKeyboard([

                    [
                        Markup.button.callback(
                            "✅ بله، حذف شود",
                            `confirm_delete_episode_${episode.id}`
                        )
                    ],

                    [
                        Markup.button.callback(
                            "❌ انصراف",
                            `episode_${episode.id}`
                        )
                    ]

                ])

            );

        } catch (err) {

            console.error(
                "DELETE CONFIRM ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در نمایش تأیید حذف اپیزود."
            );

        }

    });


    // ==========================================
    // حذف نهایی اپیزود
    // ==========================================

    bot.action(/^confirm_delete_episode_(\d+)$/, async (ctx) => {

        try {

            console.log("🔥 CONFIRM DELETE CLICKED");

            await ctx.answerCbQuery();

            const episodeId = Number(ctx.match[1]);

            // دریافت اپیزود قبل از حذف
            // چون بعد از DELETE دیگر book_id را نداریم
            const episode = db.prepare(`
                SELECT *
                FROM episodes
                WHERE id=?
            `).get(episodeId);

            if (!episode) {

                return ctx.reply(
                    "❌ اپیزود پیدا نشد یا قبلاً حذف شده است."
                );

            }

            // ذخیره شناسه کتاب
            const bookId = episode.book_id;

            // حذف اپیزود
            const result = deleteEpisode(episodeId);

            // بررسی اینکه واقعاً حذف شده باشد
            if (result.changes === 0) {

                return ctx.reply(
                    "❌ حذف اپیزود انجام نشد."
                );

            }

            // کم کردن تعداد کل اپیزودهای کتاب
            db.prepare(`
                UPDATE books
                SET total_episodes = CASE
                    WHEN total_episodes > 0
                    THEN total_episodes - 1
                    ELSE 0
                END
                WHERE book_id=?
            `).run(bookId);


            // نمایش پیام موفقیت
            // و برگشت به پنل مدیریت اپیزودهای همان کتاب

            await ctx.editMessageText(

                "✅ اپیزود با موفقیت حذف شد.",

                Markup.inlineKeyboard([

                    [
                        Markup.button.callback(
                            "🔙 بازگشت به مدیریت اپیزودها",
                            `manage_book_${bookId}`
                        )
                    ]

                ])

            );

        } catch (err) {

            console.error(
                "DELETE EPISODE ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطایی هنگام حذف اپیزود رخ داد."
            );

        }

    });

};