module.exports = (bot) => {

    bot.action(/^add_episode_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const bookId = ctx.match[1];

        ctx.session.addEpisodeBookId = bookId;

        await ctx.reply(

`🎙 افزودن اپیزود

فایل صوتی را ارسال کنید.

✅ شماره قسمت به صورت خودکار ثبت می‌شود.`

        );

    });

};