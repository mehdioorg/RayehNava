const { getBookByBookId } = require("../database/bookRepository");
const { isFavorite } = require("../database/favoritesRepository");
const bookDetailsMenu = require("../keyboards/bookDetailsMenu");

console.log("✅ NEW bookDetails.js loaded");

module.exports = (bot) => {

    bot.action(/^book_(.+)$/, async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const bookId = ctx.match[1];

            const book = getBookByBookId(bookId);

            if (!book) {
                return ctx.reply("❌ کتاب پیدا نشد.");
            }

            // شناسه کاربر تلگرام
            const userId = ctx.from.id;

            // بررسی اینکه کتاب قبلاً به علاقه‌مندی اضافه شده یا نه
            const favorite = isFavorite(
                userId,
                book.book_id
            );

            console.log("BOOK ID:", book.book_id);
            console.log("USER ID:", userId);
            console.log("IS FAVORITE:", favorite);

            await ctx.replyWithPhoto(

                book.cover_file_id,

                {
                    caption:
`🎧 تعداد قسمت‌ها: ${book.total_episodes}`,


                    // منوی کتاب با وضعیت واقعی علاقه‌مندی
                    ...bookDetailsMenu(
                        book.book_id,
                        favorite
                    )

                }

            );

        } catch (err) {

            console.error(
                "BOOK DETAILS ERROR:",
                err
            );

            await ctx.reply(
                "❌ خطا در نمایش اطلاعات کتاب."
            );

        }

    });

};