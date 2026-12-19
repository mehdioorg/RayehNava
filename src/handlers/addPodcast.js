const { getRole } = require("../database/userRepository");
const { isContentAdmin } = require("../utils/permissions");
const { addPodcast } = require("../database/podcastRepository");



function extractPodcastTitle(caption) {

    if (!caption) {
        return "پادکست بدون عنوان";
    }


    const lines = caption
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean);


    if (!lines.length) {
        return "پادکست بدون عنوان";
    }


    let title = lines[0];


    title = title
        .replace(/^["«]+/, "")
        .replace(/["»]+$/, "")
        .trim();


    return title;

}

// =====================================
// استخراج عنوان پادکست از کپشن
// =====================================

function extractPodcastTitle(caption) {

    // اگر کپشن خالی بود
    if (!caption) {

        return "پادکست بدون عنوان";

    }


    // تبدیل کپشن به خطوط جداگانه
    const lines = caption
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean);


    // اگر هیچ خطی وجود نداشت
    if (!lines.length) {

        return "پادکست بدون عنوان";

    }


    // اولین خط = عنوان پادکست
    let title = lines[0];


    // حذف کوتیشن‌های فارسی و انگلیسی
    title = title
        .replace(/^["«']+/, "")
        .replace(/["»']+$/, "")
        .trim();


    // اگر بعد از حذف کوتیشن عنوان خالی شد
    if (!title) {

        return "پادکست بدون عنوان";

    }


    return title;

}


module.exports = (bot) => {


    // =====================================
    // شروع افزودن پادکست
    // =====================================

    bot.action("add_podcast", async (ctx) => {

        await ctx.answerCbQuery();


        const role =
            getRole(ctx.from.id);


        // بررسی دسترسی
        if (
            role !== "owner" &&
            !isContentAdmin(ctx.from.id)
        ) {

            return ctx.reply(
                "⛔ شما به این بخش دسترسی ندارید."
            );

        }


        // فعال کردن فرآیند افزودن پادکست
        ctx.session.addPodcast = true;


        // مرحله اول: دریافت کاور
        ctx.session.addPodcastStep = "cover";


        await ctx.reply(

`🎙️ افزودن پادکست جدید

مرحله 1 از 2

🖼️ لطفاً کاور پادکست را ارسال کنید.

📌 فقط تصویر ارسال کنید.

❌ برای لغو، عبارت «لغو» را ارسال کنید.`

        );

    });



    // =====================================
    // دریافت پیام‌های افزودن پادکست
    // =====================================

    bot.on("message", async (ctx, next) => {


        if (!ctx.session?.addPodcast) {
            return next();
        }
    
    

        // =====================================
        // لغو عملیات
        // =====================================

        if (
            ctx.message.text === "لغو"
        ) {

            delete ctx.session.addPodcast;

            delete ctx.session.addPodcastStep;

            delete ctx.session.podcastCoverFileId;

            delete ctx.session.podcastAudioFileId;

            delete ctx.session.podcastCaption;

            delete ctx.session.podcastDuration;

            delete ctx.session.podcastFileSize;


            return ctx.reply(
                "❌ عملیات افزودن پادکست لغو شد."
            );

        }



        // =====================================
        // مرحله دریافت کاور
        // =====================================

        if (
            ctx.session.addPodcastStep === "cover"
        ) {


            // بررسی تصویر
            if (
                !ctx.message.photo
            ) {

                return ctx.reply(

`⚠️ کاور باید به صورت تصویر ارسال شود.

🖼️ لطفاً تصویر کاور پادکست را ارسال کنید.`

                );

            }


            // دریافت بهترین کیفیت تصویر
            const photos =
                ctx.message.photo;


            const bestPhoto =
                photos[photos.length - 1];


            // ذخیره File ID کاور
            ctx.session.podcastCoverFileId =
                bestPhoto.file_id;


            console.log(
                "PODCAST COVER SAVED:"
            );


            console.log(
                "USER:",
                ctx.from.id
            );


            console.log(
                "COVER FILE ID:",
                ctx.session.podcastCoverFileId
            );


            // رفتن به مرحله صوت
            ctx.session.addPodcastStep =
                "audio";


            return ctx.reply(

`✅ کاور پادکست دریافت شد.

🎧 مرحله 2

حالا لطفاً فایل صوتی پادکست را ارسال کنید.

📝 خط اول کپشن فایل صوتی به عنوان نام پادکست ذخیره می‌شود.

📌 باقی متن کپشن به عنوان توضیحات پادکست ذخیره خواهد شد.

❌ برای لغو، عبارت «لغو» را ارسال کنید.`

            );

        }



        // =====================================
        // مرحله دریافت فایل صوتی
        // =====================================

        if (
            ctx.session.addPodcastStep === "audio"
        ) {


            // بررسی Audio
            if (
                !ctx.message.audio
            ) {

                return ctx.reply(

`⚠️ لطفاً فایل صوتی پادکست را ارسال کنید.

🎧 فایل صوتی باید به صورت Audio ارسال شود.`

                );

            }


            // اطلاعات فایل صوتی
            const audio =
                ctx.message.audio;


            // File ID صوت
            const audioFileId =
                audio.file_id;


            // Caption
            const caption =
                ctx.message.caption || "";


            // استخراج عنوان واقعی پادکست
            const podcastTitle =
                extractPodcastTitle(
                    caption
                );


            // ذخیره اطلاعات در Session
            ctx.session.podcastAudioFileId =
                audioFileId;


            ctx.session.podcastCaption =
                caption;


            ctx.session.podcastDuration =
                audio.duration || 0;


            ctx.session.podcastFileSize =
                audio.file_size || 0;



            // =====================================
            // لاگ اطلاعات
            // =====================================

            console.log(
                "PODCAST AUDIO SAVED:"
            );


            console.log(
                "USER:",
                ctx.from.id
            );


            console.log(
                "PODCAST TITLE:",
                podcastTitle
            );


            console.log(
                "COVER FILE ID:",
                ctx.session.podcastCoverFileId
            );


            console.log(
                "AUDIO FILE ID:",
                ctx.session.podcastAudioFileId
            );


            console.log(
                "CAPTION:",
                ctx.session.podcastCaption
            );


            console.log(
                "DURATION:",
                ctx.session.podcastDuration
            );


            console.log(
                "FILE SIZE:",
                ctx.session.podcastFileSize
            );



            // =====================================
            // ذخیره نهایی در دیتابیس
            // =====================================

            try {


               
                const result = addPodcast({

                    title: extractPodcastTitle(
                        ctx.session.podcastCaption
                    ),
                
                    description:
                        ctx.session.podcastCaption,


                        // کاور
                        coverFileId:
                            ctx.session.podcastCoverFileId,


                        // فایل صوتی
                        audioFileId:
                            ctx.session.podcastAudioFileId,


                        // مدت زمان
                        duration:
                            ctx.session.podcastDuration,


                        // حجم فایل
                        fileSize:
                            ctx.session.podcastFileSize,


                        // ثبت کننده
                        createdBy:
                            ctx.from.id

                    });



                // =====================================
                // لاگ ذخیره موفق
                // =====================================

                console.log(
                    "PODCAST SAVED TO DATABASE:"
                );


                console.log(
                    "PODCAST ID:",
                    result.lastInsertRowid
                );


                console.log(
                    "PODCAST TITLE:",
                    podcastTitle
                );



                // =====================================
                // پاک کردن Session
                // =====================================

                delete ctx.session.addPodcast;

                delete ctx.session.addPodcastStep;

                delete ctx.session.podcastCoverFileId;

                delete ctx.session.podcastAudioFileId;

                delete ctx.session.podcastCaption;

                delete ctx.session.podcastDuration;

                delete ctx.session.podcastFileSize;



                // =====================================
                // پیام موفقیت
                // =====================================

                await ctx.reply(

`✅ پادکست با موفقیت ذخیره شد.

🎙️ عنوان:
${podcastTitle}

🖼️ کاور: ذخیره شد

🎧 فایل صوتی: ذخیره شد

📝 توضیحات:
${caption ? "ذخیره شد" : "بدون توضیحات"}

🆔 شناسه پادکست:
${result.lastInsertRowid}`

                );


            } catch (err) {


                // =====================================
                // خطای ذخیره
                // =====================================

                console.error(
                    "PODCAST SAVE ERROR:"
                );


                console.error(
                    err
                );


                await ctx.reply(

`❌ خطا در ذخیره پادکست.

لطفاً دوباره تلاش کنید.`

                );

            }


            return;

        }

    });

};