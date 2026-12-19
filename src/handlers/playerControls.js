module.exports = (bot) => {

    bot.action("exit_player", async (ctx) => {

        await ctx.answerCbQuery("پلیر بسته شد");

        try {

            await ctx.deleteMessage();

        } catch (err) {

            try {

                await ctx.editMessageReplyMarkup({
                    inline_keyboard: []
                });

            } catch (e) {}

        }

    });

};