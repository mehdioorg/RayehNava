const { Markup } = require("telegraf");
const db = require("../database/db");
const { getRole } = require("../database/userRepository");

module.exports = (bot) => {

    // =========================
    // 📊 آمار کلی ربات
    // =========================

    bot.action("owner_statistics", async (ctx) => {

        try {

            await ctx.answerCbQuery();

            // فقط Owner
            if (getRole(ctx.from.id) !== "owner") {

                return ctx.reply(
                    "⛔ شما دسترسی به این بخش را ندارید."
                );

            }

            // =========================
            // 👥 آمار کاربران
            // =========================

            const totalUsers = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
            `).get().count;

            const normalUsers = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
                WHERE role = 'user'
            `).get().count;

            const bannedUsers = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
                WHERE is_banned = 1
            `).get().count;


            // =========================
            // 🛡 آمار مدیران
            // =========================

            const admins = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
                WHERE role = 'admin'
            `).get().count;

            const contentAdmins = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
                WHERE role = 'content_admin'
            `).get().count;

            const owners = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
                WHERE role = 'owner'
            `).get().count;


            // =========================
            // 📚 آمار کتاب‌های صوتی
            // =========================

            const totalBooks = db.prepare(`
                SELECT COUNT(*) AS count
                FROM books
            `).get().count;


            // =========================
            // 🎙 آمار پادکست‌ها
            // =========================

            const totalPodcasts = db.prepare(`
                SELECT COUNT(*) AS count
                FROM podcasts
            `).get().count;


            // =========================
            // 📊 مجموع محتوا
            // =========================

            const totalContents =
                totalBooks + totalPodcasts;


            // =========================
            // 📝 متن آمار
            // =========================

            const text = `
📊 آمار کلی ربات رایحه نوا

━━━━━━━━━━━━━━

👥 کاربران

👤 کل کاربران: ${totalUsers}
🟢 کاربران عادی: ${normalUsers}
🚫 کاربران مسدود: ${bannedUsers}

━━━━━━━━━━━━━━

🛡 مدیران

👨‍💼 مدیران: ${admins}
🎙 مدیران محتوا: ${contentAdmins}
👑 Owner: ${owners}

━━━━━━━━━━━━━━

📚 محتوا

📖 کتاب‌های صوتی: ${totalBooks}
🎧 پادکست‌ها: ${totalPodcasts}
📦 مجموع محتوا: ${totalContents}

━━━━━━━━━━━━━━

📅 وضعیت فعلی سیستم
`;

            // =========================
            // نمایش آمار
            // =========================

            await ctx.editMessageText(

                text,

                Markup.inlineKeyboard([

                    [
                        Markup.button.callback(
                            "🔄 بروزرسانی آمار",
                            "owner_statistics"
                        )
                    ],

                    [
                        Markup.button.callback(
                            "🔙 بازگشت به پنل Owner",
                            "open_owner_panel"
                        )
                    ]

                ])

            );

        } catch (err) {

            console.error(
                "OWNER STATISTICS ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در دریافت آمار کلی ربات."
            );

        }

    });

};