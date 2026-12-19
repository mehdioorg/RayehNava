const { Markup } = require("telegraf");
const db = require("../database/db");


module.exports = (bot) => {


    bot.action("content_statistics", async (ctx) => {

        try {

            await ctx.answerCbQuery()
                .catch(() => {});


            const books = db.prepare(`
                SELECT COUNT(*) AS count
                FROM books
            `).get().count;


            const podcasts = db.prepare(`
                SELECT COUNT(*) AS count
                FROM podcasts
            `).get().count;


            const episodes = db.prepare(`
                SELECT COUNT(*) AS count
                FROM episodes
            `).get().count;



            await ctx.editMessageText(

`📊 آمار محتوای رایحه نوا

━━━━━━━━━━━━━━

📚 تعداد کتاب‌ها:
${books}

🎙 تعداد پادکست‌ها:
${podcasts}


━━━━━━━━━━━━━━`,

Markup.inlineKeyboard([

[
Markup.button.callback(
"🔙 بازگشت به مدیریت محتوا",
"open_content_panel"
)
],

[
Markup.button.callback(
"🏠 پنل Owner",
"open_owner_panel"
)
]

])

            );


        } catch(err) {

            console.error(
                "CONTENT STATISTICS ERROR:",
                err
            );


            await ctx.reply(
                "❌ خطا در دریافت آمار محتوا"
            );

        }


    });


};