const { Markup } = require("telegraf");

module.exports = () =>

    Markup.inlineKeyboard([

        [
            Markup.button.callback(
                "✅ ذخیره کتاب",
                "save_book"
            )
        ],

        [
            Markup.button.callback(
                "❌ لغو",
                "cancel_add_book"
            )
        ]

    ]);