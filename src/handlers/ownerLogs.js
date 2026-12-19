const { Markup } = require("telegraf");
const { getRole } = require("../database/userRepository");
const { getLogs } = require("../database/logRepository");


module.exports = (bot) => {


    bot.action("owner_logs", async (ctx) => {


        try {


            await ctx.answerCbQuery();


            // فقط Owner

            if (getRole(ctx.from.id) !== "owner") {

                return ctx.reply(
                    "⛔ فقط Owner دسترسی دارد."
                );

            }



            const logs = getLogs(20);



            if (!logs.length) {


                return ctx.editMessageText(

`📜 گزارش فعالیت‌ها

────────────────

هنوز هیچ فعالیتی ثبت نشده است.`,

                    Markup.inlineKeyboard([
                        [
                            Markup.button.callback(
                                "🔙 پنل Owner",
                                "open_owner_panel"
                            )
                        ]
                    ])

                );

            }



            let text = `📜 آخرین فعالیت‌های رایحه نوا

────────────────
`;



            logs.forEach((log, index) => {


                text += `

${index + 1}.

👤 کاربر:
${log.telegram_id}

⚙️ عملیات:
${log.action}

📝 توضیحات:
${log.details}

📅 تاریخ:
${log.created_at}

────────────────
`;

            });



            await ctx.editMessageText(

                text,

                Markup.inlineKeyboard([
                    [
                        Markup.button.callback(
                            "🔙 پنل Owner",
                            "open_owner_panel"
                        )
                    ]
                ])

            );



        } catch(err) {


            console.error(
                "OWNER LOGS ERROR:",
                err
            );


            await ctx.reply(
                "❌ خطا در نمایش لاگ‌ها."
            );


        }


    });


};