const { Markup } = require("telegraf");

const {
    getPodcastById
} = require("../database/podcastRepository");

const {
    getRole
} = require("../database/userRepository");

const {
    isContentAdmin
} = require("../utils/permissions");


module.exports = (bot) => {

    bot.action(/^delete_podcast_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const podcastId = Number(ctx.match[1]);

        const role = getRole(ctx.from.id);

        // فقط Owner و Content Admin
        if (
            role !== "owner" &&
            !isContentAdmin(ctx.from.id)
        ) {

            return ctx.reply(
                "⛔ شما به این بخش دسترسی ندارید."
            );

        }

        try {

            const podcast =
                getPodcastById(podcastId);


            if (!podcast) {

                return ctx.reply(
                    "❌ پادکست موردنظر پیدا نشد."
                );

            }


            await ctx.reply(

`⚠️ تأیید حذف پادکست

🎙️ عنوان:
${podcast.title || "بدون عنوان"}

🆔 شناسه:
${podcast.id}

آیا مطمئن هستید که می‌خواهید این پادکست را حذف کنید؟

❗ این عملیات قابل بازگشت نیست.`,

                Markup.inlineKeyboard([

                    [

                        Markup.button.callback(
                            "✅ بله، حذف شود",
                            `confirm_delete_podcast_${podcast.id}`
                        ),

                        Markup.button.callback(
                            "❌ خیر، لغو",
                            `cancel_delete_podcast_${podcast.id}`
                        )

                    ]

                ])

            );


        } catch (err) {

            console.error(
                "DELETE PODCAST CONFIRM ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در آماده‌سازی حذف پادکست."
            );

        }

    });

    bot.action(/^confirm_delete_podcast_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery(
            "🗑 در حال حذف پادکست..."
        );
    
        const podcastId = Number(ctx.match[1]);
    
        const role = getRole(ctx.from.id);
    
        // بررسی دسترسی
        if (
            role !== "owner" &&
            !isContentAdmin(ctx.from.id)
        ) {
    
            return ctx.reply(
                "⛔ شما به این بخش دسترسی ندارید."
            );
    
        }
    
    
        try {
    
            const podcast =
                getPodcastById(podcastId);
    
    
            if (!podcast) {
    
                return ctx.reply(
                    "❌ این پادکست قبلاً حذف شده است."
                );
    
            }
    
    
            // حذف از دیتابیس
            const result =
                require("../database/podcastRepository")
                    .deletePodcast(podcastId);
    
    
            if (result.changes === 0) {
    
                return ctx.reply(
                    "❌ پادکست حذف نشد."
                );
    
            }
    
    
            console.log(
                "PODCAST DELETED:"
            );
    
            console.log(
                "PODCAST ID:",
                podcastId
            );
    
            console.log(
                "DELETED BY:",
                ctx.from.id
            );
    
    
            await ctx.reply(
    
    `✅ پادکست با موفقیت حذف شد.
    
    🎙️ ${podcast.title || "بدون عنوان"}
    
    🗑 رکورد پادکست از دیتابیس حذف شد.`,
    
                Markup.inlineKeyboard([
    
                    [
    
                        Markup.button.callback(
                            "📋 بازگشت به فهرست پادکست‌ها",
                            "list_podcasts"
                        )
    
                    ],
    
                    [
    
                        Markup.button.callback(
                            "🔙 مدیریت پادکست‌ها",
                            "admin_podcasts"
                        )
    
                    ]
    
                ])
    
            );
    
    
        } catch (err) {
    
            console.error(
                "DELETE PODCAST ERROR:",
                err
            );
    
            await ctx.reply(
                "❌ خطا در حذف پادکست."
            );
    
        }
    
    });

    bot.action(/^cancel_delete_podcast_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery(
            "❌ حذف لغو شد."
        );
    
        await ctx.reply(
    
    `❌ حذف پادکست لغو شد.
    
    هیچ تغییری در اطلاعات پادکست ایجاد نشد.`,
    
            Markup.inlineKeyboard([
    
                [
    
                    Markup.button.callback(
                        "📋 بازگشت به فهرست پادکست‌ها",
                        "list_podcasts"
                    )
    
                ]
    
            ])
    
        );
    
    });
    
};
