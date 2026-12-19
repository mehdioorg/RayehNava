const { Markup } = require("telegraf");

module.exports = () => {

    return Markup.inlineKeyboard([

        [
            Markup.button.callback(
                "➕ افزودن پادکست",
                "add_podcast"
            )
        ],

        [
            Markup.button.callback(
                "📋 فهرست پادکست‌ها",
                "list_podcasts"
            )
        ],

        [
            Markup.button.callback(
                "🔙 بازگشت",
                "open_content_panel"
            )
        ]

    ]);

};