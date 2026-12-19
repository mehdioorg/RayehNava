const books = require('../data/books');

module.exports = (bot) => {

    bot.action(/^info_(.+)$/, async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const id = Number(ctx.match[1]);

            const book = books.find(
                b => b.id === id
            );

            if (!book) {
                return ctx.reply("❌ کتاب پیدا نشد.");
            }

            await ctx.reply(
`📖 اطلاعات کتاب

🎧 ${book.title}

✍️ نویسنده:
${book.author}

🎙️ گوینده:
${book.narrator}

📂 دسته‌بندی:
${book.category}

${book.description || ""}`
            );

        } catch (err) {

            console.error("BOOK ACTION ERROR:", err);

            await ctx.reply(
                "❌ خطا در نمایش اطلاعات کتاب."
            );

        }

    });

};