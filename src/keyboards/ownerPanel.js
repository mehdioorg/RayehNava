const { Markup } = require("telegraf");

module.exports = () =>

    Markup.inlineKeyboard([

        [
            Markup.button.callback("👥 مدیریت کاربران", "owner_users"),
            Markup.button.callback(
                "🛡 مدیریت ادمین‌ها",
                "owner_admins"
            )
        ],

        [
            Markup.button.callback(
                "📚 مدیریت کل محتوا",
                "open_content_panel"
            )
        ],

        [
            Markup.button.callback(
                "📊 آمار کلی ربات",
                "owner_statistics"
            )
        ],

        [
            Markup.button.callback(
                "📢 پیام همگانی",
                "publish_notification"
               )
        ],

    //  [
    //     Markup.button.callback(
    //            "📜 گزارش فعالیت‌ها",
    //           "owner_logs"
    //       )
    //  ],

        [
            Markup.button.callback("⚙ تنظیمات", "owner_settings"),
            Markup.button.callback("📂 بکاپ", "owner_backup")
        ],

        [
            Markup.button.callback("❌ بستن", "owner_close")
        ]

    ]);