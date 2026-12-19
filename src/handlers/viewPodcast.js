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

    bot.action(/^view_podcast_(\d+)$/, async (ctx) => {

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


            // اگر پادکست پیدا نشد
            if (!podcast) {

                return ctx.reply(
                    "❌ پادکست موردنظر پیدا نشد."
                );

            }


            console.log(
                "VIEW PODCAST:"
            );

            console.log(
                "PODCAST ID:",
                podcast.id
            );

            console.log(
                "TITLE:",
                podcast.title
            );

            console.log(
                "COVER:",
                podcast.cover_file_id
            );

            console.log(
                "AUDIO:",
                podcast.audio_file_id
            );


            // تبدیل مدت زمان
            const totalSeconds =
                Number(podcast.duration || 0);

            const minutes =
                Math.floor(totalSeconds / 60);

            const seconds =
                totalSeconds % 60;

            const duration =
                `${minutes}:${String(seconds).padStart(2, "0")}`;


            // تبدیل تاریخ
            const date =
                podcast.created_at
                    ? podcast.created_at
                        .split("T")[0]
                        .replace(/-/g, "/")
                    : "-";


            // متن نمایش پادکست
            const text =
`🎙️ جزئیات پادکست

📌 عنوان:
${podcast.title || "بدون عنوان"}

📝 توضیحات:
${podcast.description || "بدون توضیحات"}

⏱️ مدت زمان:
${duration}

📅 تاریخ ثبت:
${date}

🆔 شناسه:
${podcast.id}`;


            // نمایش کاور
            await ctx.replyWithPhoto(

                podcast.cover_file_id,

                {

                    caption: text,

                    ...Markup.inlineKeyboard([

                        [

                            Markup.button.callback(
                                "🎧 ارسال فایل صوتی",
                                `send_podcast_audio_${podcast.id}`
                            )

                        ],

                        [

                            Markup.button.callback(
                                "🗑 حذف پادکست",
                                `delete_podcast_${podcast.id}`
                            )

                        ],

                        [

                            Markup.button.callback(
                                "🔙 بازگشت به فهرست",
                                "list_podcasts"
                            )

                        ]

                    ])

                }

            );


        } catch (err) {

            console.error(
                "VIEW PODCAST ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در نمایش اطلاعات پادکست."
            );

        }

    });

};