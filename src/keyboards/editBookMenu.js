const { Markup } = require("telegraf");

module.exports = (book) => {

    return Markup.inlineKeyboard([

        [
            Markup.button.callback("✏️ اسم کتاب", `edit_title_${book.book_id}`)
        ],

        [
            Markup.button.callback("👤 نویسنده", `edit_author_${book.book_id}`)
        ],

        [
            Markup.button.callback("🎙 گوینده", `edit_narrator_${book.book_id}`)
        ],

        [
            Markup.button.callback(
                "🎧 ویرایش تعداد اپیزودها",
                `edit_total_episodes_${book.book_id}`
            )
        ],

        [
            Markup.button.callback("📂 دسته‌بندی", `edit_category_${book.book_id}`)
        ],

        [
            Markup.button.callback("📝 توضیحات", `edit_description_${book.book_id}`)
        ],

        [
            Markup.button.callback("🖼 تغییر کاور", `edit_cover_${book.book_id}`)
        ],

        [
            Markup.button.callback(
                book.is_featured == 1
                    ? "⭐ حذف از کتاب‌های ویژه"
                    : "⭐ ویژه کردن کتاب",
                `toggle_featured_${book.book_id}`
            )
        ],

        [
            Markup.button.callback(
                book.is_latest == 1
                    ? "🆕 حذف از جدیدترین‌ها"
                    : "🆕 جدیدترین کتاب",
                `toggle_latest_${book.book_id}`
            )
        ],خب

        [
            Markup.button.callback(
                "⬅️ بازگشت",
                "list_books"
            )
        ]

    ]);

};