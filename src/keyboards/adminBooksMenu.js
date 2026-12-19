const { Markup } = require("telegraf");

module.exports = () => {

    return Markup.inlineKeyboard([

        [
            Markup.button.callback(
                "➕ افزودن کتاب",
                "add_book"
            )
        ],

        [
            Markup.button.callback(
                "📖 لیست کتاب‌ها",
                "list_books"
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