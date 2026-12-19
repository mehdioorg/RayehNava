const db = require("./db");


// ❤️ اضافه کردن کتاب به علاقه‌مندی
function addFavorite(userId, bookId) {

    return db.prepare(`
        INSERT OR IGNORE INTO favorites (
            user_id,
            book_id,
            created_at
        )
        VALUES (?, ?, ?)
    `).run(
        userId,
        bookId,
        new Date().toISOString()
    );

}


// 💔 حذف کتاب از علاقه‌مندی
function removeFavorite(userId, bookId) {

    return db.prepare(`
        DELETE FROM favorites
        WHERE user_id = ?
        AND book_id = ?
    `).run(
        userId,
        bookId
    );

}


// 🔍 بررسی علاقه‌مندی کاربر به یک کتاب
function isFavorite(userId, bookId) {

    const favorite = db.prepare(`
        SELECT *
        FROM favorites
        WHERE user_id = ?
        AND book_id = ?
    `).get(
        userId,
        bookId
    );

    return !!favorite;

}


// 📚 دریافت لیست علاقه‌مندی‌های یک کاربر
function getUserFavorites(userId) {

    return db.prepare(`
        SELECT
            favorites.id AS favorite_id,
            favorites.created_at AS favorite_created_at,

            books.*

        FROM favorites

        INNER JOIN books
            ON favorites.book_id = books.book_id

        WHERE favorites.user_id = ?

        ORDER BY favorites.id DESC
    `).all(userId);

}


// ❤️ تعداد علاقه‌مندی‌های کاربر
function getFavoritesCount(userId) {

    const result = db.prepare(`
        SELECT COUNT(*) AS count
        FROM favorites
        WHERE user_id = ?
    `).get(userId);

    return result.count;

}


module.exports = {

    addFavorite,

    removeFavorite,

    isFavorite,

    getUserFavorites,

    getFavoritesCount

};