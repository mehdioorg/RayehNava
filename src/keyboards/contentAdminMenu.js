const { Markup } = require("telegraf");

module.exports = () => {

    return Markup.inlineKeyboard([

        [
            Markup.button.callback(
                "📚 کتاب‌های صوتی",
                "admin_books"
            )
        ],

        [
            Markup.button.callback(
                "🎙 پادکست‌ها",
                "admin_podcasts"
            )
        ],

        [
            Markup.button.callback(
                "📊 آمار محتوا",
                "content_statistics"
            )
        ],

        [
            Markup.button.callback(
                "🔙 بازگشت به پنل مدیریت",
                "open_owner_panel"
            )
        ]

    ]);

};