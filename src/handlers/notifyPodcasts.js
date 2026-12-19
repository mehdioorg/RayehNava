const { Markup } = require("telegraf");
const { getAllPodcasts } = require("../database/podcastRepository");

module.exports = (bot) => {


    bot.action("notify_podcasts", async (ctx) => {

        await ctx.answerCbQuery();


        const podcasts = getAllPodcasts();


        if (!podcasts.length) {

            return ctx.editMessageText(
`🎙 اعلان انتشار پادکست

هنوز هیچ پادکستی ثبت نشده است.`,
                Markup.inlineKeyboard([
                    [
                        Markup.button.callback(
                            "🔙 بازگشت",
                            "publish_notification"
                        )
                    ]
                ])
            );

        }


        let buttons = [];


        podcasts.forEach((podcast, index) => {

            buttons.push([

                Markup.button.callback(
                    `${index + 1}. ${podcast.title}`,
                    `select_notify_podcast_${podcast.id}`
                )

            ]);

        });


        buttons.push([

            Markup.button.callback(
                "🔙 بازگشت",
                "publish_notification"
            )

        ]);


        await ctx.editMessageText(
`🎙 انتخاب پادکست برای اعلان انتشار

تعداد پادکست‌های ثبت شده:
${podcasts.length}

لطفاً یک پادکست را انتخاب کنید:`,
            Markup.inlineKeyboard(buttons)
        );


    });


};