const { Markup } = require("telegraf");

module.exports = () => {

    return Markup.inlineKeyboard([

        [
            Markup.button.callback(
                "👥 همه کاربران",
                "owner_all_users"
            )
        ],

        [
            Markup.button.callback(
                "📊 آمار کاربران",
                "owner_user_stats"
            )
        ],

        [
            Markup.button.callback(
                "🔙 بازگشت",
                "open_owner_panel"
            )
        ]

    ]);

};