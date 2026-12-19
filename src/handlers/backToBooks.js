const { getBooks } = require("../database/bookRepository");
const bookMenu = require("../keyboards/bookMenu");

module.exports = (bot) => {

    bot.action("back_to_books", async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const books = getBooks();

            if (books.length === 0) {
                return ctx.editMessageText(
                    "❌ هنوز کتابی ثبت نشده است."
                );
            }

            // پیام فعلی را حذف می‌کنیم
            try {
                await ctx.deleteMessage();
            } catch (err) {
                console.log("Delete message skipped");
            }

            // نمایش دوباره کتاب‌ها
            for (const book of books) {

                await ctx.reply(

`📚 ${book.title}

✍️ نویسنده: ${book.author}
🎙️ گوینده: ${book.narrator}

📂 دسته‌بندی: ${book.category}

━━━━━━━━━━━━━━
📖 ${book.description}`,

                    bookMenu(book.book_id)

                );

            }

        } catch (err) {

            console.error("BACK TO BOOKS ERROR:", err);

            await ctx.reply(
                "❌ خطا در بازگشت به فهرست کتاب‌ها."
            );

        }

    });

};