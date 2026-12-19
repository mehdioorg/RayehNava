const db = require("../database/db");
const { updateEpisodeTitle } = require("../database/episodesRepository");

module.exports = (bot) => {

    bot.action(/^edit_episode_title_(\d+)$/, async (ctx) => {

        console.log("EDIT TITLE CLICKED");


        await ctx.answerCbQuery();

        const episodeId = Number(ctx.match[1]);

        ctx.session.editEpisodeTitle = episodeId;

        const episode = db.prepare(`
            SELECT *
            FROM episodes
            WHERE id=?
        `).get(episodeId);

        if (!episode)
            return ctx.reply("❌ اپیزود پیدا نشد.");

        await ctx.reply(

`✏️ عنوان جدید قسمت ${episode.episode_number} را ارسال کنید.`

        );

    });

    bot.on("text", async (ctx, next) => {

        if (!ctx.session.editEpisodeTitle)
            return next();

        const episodeId = ctx.session.editEpisodeTitle;

        updateEpisodeTitle(

            episodeId,
            ctx.message.text

        );

        delete ctx.session.editEpisodeTitle;

const episode = db.prepare(`
    SELECT *
    FROM episodes
    WHERE id=?
`).get(episodeId);

await ctx.reply("✅ عنوان اپیزود ویرایش شد.");

await ctx.reply(

`🎵 قسمت ${episode.episode_number}

📝 ${episode.title}

ویرایش انجام شد.`,

{
    reply_markup: {
        inline_keyboard: [

            [
                {
                    text: "▶️ تست پخش",
                    callback_data: `preview_episode_${episode.id}`
                }
            ],

            [
                {
                    text: "✏️ ویرایش عنوان",
                    callback_data: `edit_episode_title_${episode.id}`
                }
            ],

            [
                {
                    text: "🎧 تعویض فایل صوتی",
                    callback_data: `replace_episode_audio_${episode.id}`
                }
            ],

            [
                {
                    text: "🗑 حذف اپیزود",
                    callback_data: `delete_episode_${episode.id}`
                }
            ],

            [
                {
                    text: "⬅️ بازگشت",
                    callback_data: `episodes_list_${episode.book_id}`
                }
            ]

        ]
    }
});
    });

};