const db = require("../database/db");
const { getBookByBookId } = require("../database/bookRepository");

module.exports = (bot) => {

    // شروع ویرایش تعداد اپیزودها
    bot.action(/^edit_total_episodes_(.+)$/, async (ctx) => {

        await ctx.answerCbQuery();

        const bookId = ctx.match[1];

        const book = getBookByBookId(bookId);

        if (!book) {
            return ctx.reply("❌ کتاب پیدا نشد.");
        }

        // ذخیره شناسه کتاب برای دریافت عدد جدید
        ctx.session.editTotalEpisodesBookId = bookId;

        await ctx.reply(
`🎧 ویرایش تعداد اپیزودها

📚 کتاب: ${book.title}

🔢 تعداد فعلی اپیزودها: ${book.total_episodes}

لطفاً تعداد جدید اپیزودها را به صورت عدد ارسال کنید.

مثال:
36`
        );

    });


    // دریافت تعداد جدید
    bot.on("text", async (ctx, next) => {

        if (!ctx.session?.editTotalEpisodesBookId) {
            return next();
        }

        const bookId = ctx.session.editTotalEpisodesBookId;

        const newTotalEpisodes = Number(ctx.message.text.trim());

        // بررسی عدد وارد شده
        if (
            !Number.isInteger(newTotalEpisodes) ||
            newTotalEpisodes < 0
        ) {
            return ctx.reply(
                "❌ لطفاً فقط یک عدد صحیح و بزرگ‌تر یا مساوی صفر وارد کنید."
            );
        }

        try {

            const result = db.prepare(`
                UPDATE books
                SET total_episodes=?
                WHERE book_id=?
            `).run(
                newTotalEpisodes,
                bookId
            );

            if (result.changes === 0) {
                return ctx.reply("❌ تعداد اپیزودها تغییر نکرد.");
            }

            // پاک کردن session
            delete ctx.session.editTotalEpisodesBookId;

            await ctx.reply(
`✅ تعداد اپیزودها با موفقیت تغییر کرد.

🎧 تعداد جدید: ${newTotalEpisodes}`
            );

        } catch (err) {

            console.error("EDIT TOTAL EPISODES ERROR:", err);

            await ctx.reply(
                "❌ خطا در ویرایش تعداد اپیزودها."
            );

        }

    });

};