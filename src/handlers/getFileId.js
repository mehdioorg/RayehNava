module.exports = (bot) => {

    bot.on("audio", async (ctx) => {

        // اگر در حالت افزودن اپیزود هستیم،
        // این هندلر کاری نکند و اجازه بده uploadEpisode اجرا شود.
        if (ctx.session?.addEpisodeBookId) {
            return;
        }

        const audio = ctx.message.audio;

        console.log("\n========== AUDIO ==========");
        console.log("Title:", audio.title);
        console.log("Duration:", audio.duration);
        console.log("File ID:");
        console.log(audio.file_id);
        console.log("===========================\n");

        await ctx.reply(
`✅ Audio File ID

${audio.file_id}`
        );

    });

};