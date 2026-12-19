const { getRole } = require("../database/userRepository");
const { getLogs } = require("../database/adminLogRepository");

module.exports = (bot) => {

    bot.action("admin_logs", async (ctx) => {

        await ctx.answerCbQuery();

        if (getRole(ctx.from.id) !== "owner") {
            return;
        }

        const logs = getLogs(20);

        if (logs.length === 0) {

            return ctx.editMessageText(
                "📭 هنوز هیچ فعالیتی ثبت نشده است."
            );

        }

        let text = "📜 تاریخچه تغییرات مدیران\n\n";

        logs.forEach((log) => {

            let action = "";

            switch (log.action) {

                case "ADD_ADMIN":
                    action = "➕ افزودن ادمین";
                    break;

                case "REMOVE_ADMIN":
                    action = "❌ حذف ادمین";
                    break;

                default:
                    action = log.action;

            }

            text +=
`🕒 ${log.created_at.split("T")[0]}

👤 مدیر: ${log.admin_id}

📌 عملیات: ${action}

🎯 روی کاربر: ${log.target_id}

──────────────

`;

        });

        await ctx.editMessageText(text, {

            reply_markup: {

                inline_keyboard: [

                    [

                        {

                            text: "🔙 بازگشت",

                            callback_data: "owner_admins"

                        }

                    ]

                ]

            }

        });

    });

};