const { Markup } = require("telegraf");

const {
    getAllPodcasts
} = require("../database/podcastRepository");

const {
    getRole
} = require("../database/userRepository");

const {
    isContentAdmin
} = require("../utils/permissions");

module.exports = (bot) => {

    const showPodcastsList = async (ctx) => {

        await ctx.answerCbQuery();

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

            const podcasts =
                getAllPodcasts();
        
        
            console.log(
                "PODCAST LIST RESULT:",
                podcasts
            );


            // =====================================
            // اگر پادکستی وجود نداشت
            // =====================================

            if (!podcasts.length) {

                return ctx.editMessageText(

`🎙️ مدیریت پادکست‌ها

هنوز هیچ پادکستی ثبت نشده است.`,

                    Markup.inlineKeyboard([

                        [
                            Markup.button.callback(
                                "🔙 بازگشت",
                                "admin_podcasts"
                            )
                        ]

                    ])

                );

            }


            // =====================================
            // متن لیست
            // =====================================

            let text =
`🎙️ مدیریت پادکست‌ها

📚 تعداد پادکست‌ها: ${podcasts.length}

پادکست موردنظر را برای حذف انتخاب کنید:`;


            // =====================================
            // دکمه‌های پادکست
            // =====================================

            const buttons = [];


            podcasts.forEach(
                (podcast, index) => {

                    buttons.push([

                        Markup.button.callback(

                            `${index + 1}. ${podcast.title || "پادکست بدون عنوان"}`,

                            `delete_podcast_${podcast.id}`

                        )

                    ]);

                }
            );


            // =====================================
            // دکمه بازگشت
            // =====================================

            buttons.push([

                Markup.button.callback(
                    "🔙 بازگشت",
                    "admin_podcasts"
                )

            ]);


            // =====================================
            // نمایش
            // =====================================

            await ctx.editMessageText(

                text,

                Markup.inlineKeyboard(
                    buttons
                )

            );


        } catch (err) {

            console.error(
                "PODCAST LIST ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در نمایش فهرست پادکست‌ها."
            );

        }

    };


    // Callback فهرست
    bot.action(
        "list_podcasts",
        showPodcastsList
    );


    // Callback جایگزین
    bot.action(
        "admin_podcasts_list",
        showPodcastsList
    );

};