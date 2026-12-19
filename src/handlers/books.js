const { getBooks, getBookByBookId } = require("../database/bookRepository");
const { Markup } = require("telegraf");

module.exports = (bot) => {

    // 📚 کتاب‌های صوتی
    bot.hears("📚 کتاب‌های صوتی", async (ctx) => {

        try {

            const books = getBooks();

            if (books.length === 0) {
                return ctx.reply("❌ هنوز کتابی ثبت نشده است.");
            }

            const keyboard = Markup.inlineKeyboard(
                books.map(book => [
                    Markup.button.callback(
                        `📖 ${book.title}`,
                        `select_book_${book.book_id}`
                    )
                ])
            );
            
            
            await ctx.replyWithPhoto(
                "AgACAgQAAxkBAAIIJmp2N01kbJZHjxPdaYwRXf24alsHAAIhDWsbyje4UwuBjvYmxXjtAQADAgADeQADPQQ",
                {
                    reply_markup: keyboard.reply_markup
                }
            );

        } catch (err) {

            console.error("BOOK LIST ERROR:", err);

            await ctx.reply(
                "❌ خطا در دریافت کتاب‌ها."
            );

        }

    });


    // 📖 انتخاب کتاب از کتابخانه
    bot.action(/^select_book_(.+)$/, async (ctx) => {

        try {
    
            await ctx.answerCbQuery()
                .catch(() => {});
    
    
            const bookId = ctx.match[1];
    
            const book = getBookByBookId(bookId);
    
    
            if (!book) {
                return ctx.reply("❌ کتاب پیدا نشد.");
            }
    
    
            await ctx.deleteMessage()
                .catch(() => {});
    
    
            await ctx.reply(
    
    `📚 ${book.title}
    
    ✍️ نویسنده: ${book.author}
    🎙️ گوینده: ${book.narrator}
    
    📂 دسته‌بندی: ${book.category}
    
    ━━━━━━━━━━━━━━
    📖 ${book.description}`,
    
    
                Markup.inlineKeyboard([
    
                    [
                        Markup.button.callback(
                            "👁 مشاهده کتاب",
                            `book_${book.book_id}`
                        )
                    ],
    
                    [
                        Markup.button.callback(
                            "📚 بازگشت به کتابخانه",
                            "audio_books_library"
                        )
                    ]
    
                ])
    
            );
    
    
        } catch (err) {
    
    
            console.error(
                "SELECT BOOK ERROR:",
                err
            );
    
    
            await ctx.reply(
                "❌ خطا در نمایش اطلاعات کتاب."
            );
    
    
        }
    
    });


    // 📚 بازگشت به لیست کتاب‌ها
    bot.action("audio_books_library", async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const books = getBooks();

            if (books.length === 0) {
                return ctx.editMessageText(
                    "❌ هنوز کتابی ثبت نشده است."
                );
            }

            await ctx.editMessageText(

                "🎧 کتابخانه صوتی رایحه نوا",
                
                Markup.inlineKeyboard(
                    books.map(book => [
                        Markup.button.callback(
                            `📖 ${book.title}`,
                            `select_book_${book.book_id}`
                        )
                    ])
                )
                
                );

        } catch (err) {

            console.error("LIBRARY ERROR:", err);

            await ctx.reply(
                "❌ خطا در نمایش کتابخانه."
            );

        }

    });

};