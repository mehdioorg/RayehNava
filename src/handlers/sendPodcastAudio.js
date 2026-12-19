const { getPodcastById } = require("../database/podcastRepository");
const { getRole } = require("../database/userRepository");
const { isContentAdmin } = require("../utils/permissions");

module.exports = (bot) => {

    bot.action(/^send_podcast_audio_(\d+)$/, async (ctx) => {

        await ctx.answerCbQuery("🎧 در حال ارسال فایل صوتی...");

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

            if (!podcast.audio_file_id) {

                return ctx.reply(
                    "❌ فایل صوتی این پادکست پیدا نشد."
                );

            }

            console.log(
                "SENDING PODCAST AUDIO:"
            );

            console.log(
                "PODCAST ID:",
                podcast.id
            );

            console.log(
                "AUDIO FILE ID:",
                podcast.audio_file_id
            );


            // ارسال مستقیم فایل صوتی
            await ctx.replyWithAudio(

                podcast.audio_file_id,

                {
                    caption:
`🎙️ ${podcast.title || "پادکست"}

${podcast.description || ""}`,

                    title:
                        podcast.title || "پادکست",

                    performer:
                        "رایحه نوا"

                }

            );


        } catch (err) {

            console.error(
                "SEND PODCAST AUDIO ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در ارسال فایل صوتی پادکست."
            );

        }

    });

};