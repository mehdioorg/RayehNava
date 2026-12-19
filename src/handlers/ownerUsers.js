const ownerUsersMenu = require("../keyboards/ownerUsersMenu");
const db = require("../database/db");
const { getRole } = require("../database/userRepository");

module.exports = (bot) => {

    // =========================
    // 👥 مدیریت کاربران
    // =========================

    bot.action("owner_users", async (ctx) => {

        try {

            await ctx.answerCbQuery();

            if (getRole(ctx.from.id) !== "owner") {

                return ctx.reply(
                    "⛔ شما دسترسی به این بخش را ندارید."
                );

            }

            const users = db.prepare(`
                SELECT *
                FROM users
                ORDER BY id DESC
                LIMIT 20
            `).all();

            const totalUsers = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
            `).get().count;

            const bannedUsers = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
                WHERE is_banned = 1
            `).get().count;

            const adminUsers = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
                WHERE role != 'user'
            `).get().count;

            let text = `
👥 مدیریت کاربران رایحه نوا

━━━━━━━━━━━━━━

👤 کل کاربران: ${totalUsers}
🛡 مدیران: ${adminUsers}
🚫 مسدود شده: ${bannedUsers}

━━━━━━━━━━━━━━

📋 آخرین کاربران ثبت‌شده:
`;

            if (!users.length) {

                text += `
❌ هنوز کاربری ثبت نشده است.
`;

            } else {

                users.forEach((user, index) => {

                    const status =
                        user.is_banned == 1
                            ? "🚫 مسدود"
                            : "🟢 فعال";

                    text += `
${index + 1}. ${user.first_name || "-"}
🆔 ${user.telegram_id}
🎖 نقش: ${user.role}
📌 وضعیت: ${status}
`;

                });

            }

            await ctx.editMessageText(

                text,

                ownerUsersMenu()

            );

        } catch (err) {

            console.error(
                "OWNER USERS ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در نمایش مدیریت کاربران."
            );

        }

    });


    // =========================
    // 📊 آمار کاربران
    // =========================

    bot.action("owner_user_stats", async (ctx) => {

        try {

            await ctx.answerCbQuery();

            if (getRole(ctx.from.id) !== "owner") {

                return ctx.reply(
                    "⛔ شما دسترسی به این بخش را ندارید."
                );

            }

            const total = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
            `).get().count;

            const normalUsers = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
                WHERE role = 'user'
            `).get().count;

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

            const banned = db.prepare(`
                SELECT COUNT(*) AS count
                FROM users
                WHERE is_banned = 1
            `).get().count;

            await ctx.editMessageText(

`📊 آمار کاربران رایحه نوا

━━━━━━━━━━━━━━

👥 کل کاربران:
${total}

👤 کاربران عادی:
${normalUsers}

🛡 مدیران:
${admins}

📝 مدیران محتوا:
${contentAdmins}

👑 Owner:
${owners}

🚫 کاربران مسدود:
${banned}

━━━━━━━━━━━━━━

📌 وضعیت کلی کاربران`,

                require("telegraf").Markup.inlineKeyboard([

                    [
                        require("telegraf").Markup.button.callback(
                            "🔙 بازگشت",
                            "owner_users"
                        )
                    ],

                    [
                        require("telegraf").Markup.button.callback(
                            "🏠 پنل Owner",
                            "open_owner_panel"
                        )
                    ]

                ])

            );

        } catch (err) {

            console.error(
                "OWNER USER STATS ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در دریافت آمار کاربران."
            );

        }

    });


// =========================
// 📋 همه کاربران - صفحه‌بندی
// =========================

const USERS_PER_PAGE = 10;

async function showAllUsers(ctx, page = 1) {

    try {

        const totalUsers = db.prepare(`
            SELECT COUNT(*) AS count
            FROM users
        `).get().count;

        if (totalUsers === 0) {

            return ctx.editMessageText(
                "❌ هیچ کاربری ثبت نشده است.",
                require("telegraf").Markup.inlineKeyboard([
                    [
                        require("telegraf").Markup.button.callback(
                            "🔙 بازگشت",
                            "owner_users"
                        )
                    ]
                ])
            );

        }

        const totalPages = Math.ceil(
            totalUsers / USERS_PER_PAGE
        );

        // جلوگیری از صفحه اشتباه
        if (page < 1) {
            page = 1;
        }

        if (page > totalPages) {
            page = totalPages;
        }

        const offset =
            (page - 1) * USERS_PER_PAGE;

        const users = db.prepare(`
            SELECT *
            FROM users
            ORDER BY id DESC
            LIMIT ? OFFSET ?
        `).all(
            USERS_PER_PAGE,
            offset
        );

        const buttons = [];

        users.forEach(user => {

            const status =
                user.is_banned == 1
                    ? "🚫"
                    : "🟢";

            const name =
                user.first_name ||
                "بدون نام";

            const username =
                user.username
                    ? `@${user.username}`
                    : "";

            buttons.push([

                require("telegraf").Markup.button.callback(

                    `${status} ${name} ${username}`,

                    `owner_user_${user.telegram_id}`

                )

            ]);

        });


        // =========================
        // دکمه‌های صفحه‌بندی
        // =========================

        const pagination = [];

        if (page > 1) {

            pagination.push(

                require("telegraf").Markup.button.callback(
                    "⬅️ قبلی",
                    `owner_users_page_${page - 1}`
                )

            );

        }

        pagination.push(

            require("telegraf").Markup.button.callback(
                `📄 ${page} / ${totalPages}`,
                "nothing"
            )

        );

        if (page < totalPages) {

            pagination.push(

                require("telegraf").Markup.button.callback(
                    "بعدی ➡️",
                    `owner_users_page_${page + 1}`
                )

            );

        }

        buttons.push(pagination);


        // =========================
        // دکمه‌های پایین
        // =========================

        buttons.push([

            require("telegraf").Markup.button.callback(
                "🔙 مدیریت کاربران",
                "owner_users"
            ),

            require("telegraf").Markup.button.callback(
                "🏠 پنل Owner",
                "open_owner_panel"
            )

        ]);


        await ctx.editMessageText(

`📋 فهرست کاربران رایحه نوا

━━━━━━━━━━━━━━

👥 تعداد کل کاربران: ${totalUsers}

📄 صفحه ${page} از ${totalPages}

👤 برای مشاهده اطلاعات هر کاربر، روی نام او کلیک کنید.

🟢 فعال
🚫 مسدود شده

━━━━━━━━━━━━━━`,

            require("telegraf").Markup.inlineKeyboard(
                buttons
            )

        );

    } catch (err) {

        console.error(
            "SHOW ALL USERS ERROR:",
            err
        );

        await ctx.reply(
            "❌ خطا در نمایش فهرست کاربران."
        );

    }

}


// =========================
// 📋 باز کردن همه کاربران
// =========================

bot.action("owner_all_users", async (ctx) => {

    try {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner") {

            return ctx.reply(
                "⛔ شما دسترسی به این بخش را ندارید."
            );

        }

        await showAllUsers(
            ctx,
            1
        );

    } catch (err) {

        console.error(
            "OWNER ALL USERS ERROR:",
            err
        );

        await ctx.reply(
            "❌ خطا در نمایش کاربران."
        );

    }

});


// =========================
// 📄 تغییر صفحه کاربران
// =========================

bot.action(
    /^owner_users_page_(\d+)$/,
    async (ctx) => {

        try {

            await ctx.answerCbQuery();

            if (getRole(ctx.from.id) !== "owner") {

                return ctx.reply(
                    "⛔ شما دسترسی به این بخش را ندارید."
                );

            }

            const page = Number(
                ctx.match[1]
            );

            await showAllUsers(
                ctx,
                page
            );

        } catch (err) {

            console.error(
                "OWNER USERS PAGE ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در تغییر صفحه."
            );

        }

    }
);


  // =========================
// 👤 اطلاعات کاربر
// =========================

bot.action(/^owner_user_(\d+)$/, async (ctx) => {

    try {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner") {

            return ctx.reply(
                "⛔ شما دسترسی به این بخش را ندارید."
            );

        }

        const telegramId = Number(
            ctx.match[1]
        );

        const user = db.prepare(`
            SELECT *
            FROM users
            WHERE telegram_id = ?
        `).get(telegramId);

        if (!user) {

            return ctx.reply(
                "❌ کاربر پیدا نشد."
            );

        }

        const status =
            user.is_banned == 1
                ? "🚫 مسدود"
                : "🟢 فعال";

        await ctx.editMessageText(

`👤 اطلاعات کاربر

━━━━━━━━━━━━━━

👤 نام:
${user.first_name || "-"}

📛 نام کاربری:
${user.username ? "@" + user.username : "-"}

🆔 شناسه تلگرام:
${user.telegram_id}

🎖 نقش:
${user.role}

📌 وضعیت:
${status}

📅 تاریخ عضویت:
${
    user.joined_at
        ? user.joined_at.split("T")[0]
        : "-"
}

━━━━━━━━━━━━━━`,

            require("telegraf").Markup.inlineKeyboard([

                [
                    require("telegraf").Markup.button.callback(
                        user.is_banned == 1
                            ? "✅ رفع مسدودی"
                            : "🚫 مسدود کردن",
                        `owner_toggle_ban_${user.telegram_id}`
                    )
                ],

                [
                    require("telegraf").Markup.button.callback(
                        "🔙 بازگشت به کاربران",
                        "owner_all_users"
                    )
                ],

                [
                    require("telegraf").Markup.button.callback(
                        "🏠 پنل Owner",
                        "open_owner_panel"
                    )
                ]

            ])

        );

    } catch (err) {

        console.error(
            "OWNER USER INFO ERROR:",
            err
        );

        await ctx.reply(
            "❌ خطا در نمایش اطلاعات کاربر."
        );

    }

});

};