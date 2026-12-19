const {
    addFavorite,
    removeFavorite,
    isFavorite
} = require("../database/favoritesRepository");

const {
    getBookByBookId
} = require("../database/bookRepository");

const bookDetailsMenu = require("../keyboards/bookDetailsMenu");

module.exports = (bot) => {

    bot.action(/^toggle_favorite_(.+)$/, async (ctx) => {

        try {

            await ctx.answerCbQuery();

            const bookId = ctx.match[1];

            const userId = ctx.from.id;

            const book = getBookByBookId(bookId);

            if (!book) {
                return ctx.reply("❌ کتاب پیدا نشد.");
            }

            // بررسی وضعیت فعلی
            const favorite = isFavorite(
                userId,
                book.book_id
            );


            // اگر قبلاً در علاقه‌مندی بوده
            if (favorite) {

                removeFavorite(
                    userId,
                    book.book_id
                );

                await ctx.answerCbQuery(
                    "💔 کتاب از علاقه‌مندی‌ها حذف شد."
                );

            }

            // اگر در علاقه‌مندی نبوده
            else {

                addFavorite(
                    userId,
                    book.book_id
                );

                await ctx.answerCbQuery(
                    "❤️ کتاب به علاقه‌مندی‌ها اضافه شد."
                );

            }


            // وضعیت جدید
            const newFavorite = isFavorite(
                userId,
                book.book_id
            );


            // به‌روزرسانی دکمه‌های صفحه کتاب
            await ctx.editMessageReplyMarkup(

                bookDetailsMenu(
                    book.book_id,
                    newFavorite
                ).reply_markup

            );


        } catch (err) {

            console.error(
                "FAVORITE ERROR:",
                err
            );

            try {

                await ctx.answerCbQuery(
                    "❌ خطایی رخ داد."
                );

            } catch (e) {}

        }

    });

};