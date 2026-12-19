const { Markup } = require("telegraf");

module.exports = (bookId, favorite = false) => {

    return Markup.inlineKeyboard([

        [
            Markup.button.callback(
                favorite
                    ? "💔 حذف از علاقه‌مندی‌ها"
                    : "❤️ افزودن به علاقه‌مندی‌ها",
                `toggle_favorite_${bookId}`
            )
        ],

        [
            Markup.button.callback(
                "🎧 شروع شنیدن",
                `listen_${bookId}`
            )
        ],

        [
            Markup.button.callback(
                "📋 فهرست قسمت‌ها",
                `episodes_${bookId}`
            )
        ],

        [
            Markup.button.callback(
                "🔙 بازگشت",
                "back_to_books"
            )
        ]

    ]);

};