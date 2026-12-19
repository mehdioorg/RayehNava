const {
    getAllPodcasts
} = require("../database/podcastRepository");
const { sendPage } = require("../messageManager");

const { Markup } = require("telegraf");

function getPodcastTags(description) {

    if (!description) {
        return "";
    }

    const tags = description.match(/#[^\s#]+/g);

    if (!tags) {
        return "";
    }

    return ` | ${tags.slice(0, 2).join(" ")}`;

}

module.exports = (bot) => {


    // 🎙 ورود به بخش پادکست‌ها
    bot.hears("🎙 پادکست‌ها", async (ctx) => {

        try {

            const podcasts = getAllPodcasts();


            if (!podcasts.length) {

                return ctx.reply(
                    "❌ هنوز پادکستی منتشر نشده است."
                );

            }


            const keyboard = Markup.inlineKeyboard(

                podcasts.map(podcast => [

                    Markup.button.callback(

                        `🎙 ${podcast.title} ${getPodcastTags(podcast.description)}`,
                    
                        `user_podcast_${podcast.id}`
                    
                    )

                ])

            );


            await sendPage(
                ctx,
                "replyWithPhoto",
                "AgACAgQAAxkBAAIIF2p2L0ZAMMM_B3O8N5N8RkJo_9PuAAIZDWsbyje4UyCuGoYrCIQDAQADAgADeQADPQQ",
                {
                    reply_markup: keyboard.reply_markup
                }
            );


        } catch (err) {


            console.error(
                "USER PODCAST LIST ERROR:",
                err
            );


            await ctx.reply(
                "❌ خطا در دریافت پادکست‌ها."
            );


        }


    });



    // 🎧 انتخاب پادکست
    bot.action(/^user_podcast_(\d+)$/, async (ctx) => {


        try {


            await ctx.answerCbQuery();


            const id = Number(ctx.match[1]);


            const podcast =
                require("../database/podcastRepository")
                .getPodcastById(id);



            if (!podcast) {

                return ctx.reply(
                    "❌ پادکست پیدا نشد."
                );

            }



            await ctx.reply(

`🎙 ${podcast.title}


📝 ${podcast.description || "بدون توضیحات"}

⏱ مدت زمان:
${podcast.duration || "نامشخص"}`,

                Markup.inlineKeyboard([

                    [

                        Markup.button.callback(

                            "▶️ گوش دادن",

                            `send_podcast_audio_${podcast.id}`

                        )

                    ],

                    [

                        Markup.button.callback(

                            "🔙 بازگشت",

                            "user_podcasts_back"

                        )

                    ]

                ])

            );


        } catch(err) {


            console.error(
                "USER PODCAST VIEW ERROR:",
                err
            );


            await ctx.reply(
                "❌ خطا در نمایش پادکست."
            );


        }


    });



};