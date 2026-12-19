const { Markup } = require("telegraf");

module.exports = () => {

    return Markup.inlineKeyboard([

        [
            Markup.button.callback(
                "➕ افزودن مدیر محتوا",
                "add_admin"
            )
        ],

        [
            Markup.button.callback(
                "👥 مدیران محتوا",
                "list_admins"
            )
        ],

        [
            Markup.button.callback(
                "📜 تاریخچه تغییرات",
                "admin_logs"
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