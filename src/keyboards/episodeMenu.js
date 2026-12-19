const { Markup } = require("telegraf");

module.exports = (episode) => {

    return Markup.inlineKeyboard([

        [
            Markup.button.callback(
                "▶️ تست پخش",
                `preview_episode_${episode.id}`
            )
        ],

        [
            Markup.button.callback(
                "✏️ ویرایش عنوان",
                `edit_episode_title_${episode.id}`
            )
        ],

        [
            Markup.button.callback(
                "🗑 حذف اپیزود",
                `delete_episode_${episode.id}`
            )
        ],

        [
            Markup.button.callback(
                "⬅️ بازگشت",
                `episodes_list_${episode.book_id}`
            )
        ]

    ]);

};