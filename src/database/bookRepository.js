const db = require("./db");

// ساخت کتاب جدید
function createBook(data) {

    return db.prepare(`
        INSERT INTO books(

            book_id,
            title,
            original_title,
            author,
            narrator,
            translator,
            category,
            publisher,
            description,
            cover_file_id,
            total_episodes,
            status,
            is_featured,
            is_latest,
            created_by,
            created_at,
            updated_at

        )
        VALUES(
            ?,?,?,?,?,?,?,?,?,?,
            ?,?,?,?,?,?,?
        )
    `).run(

        data.book_id,
        data.title,
        data.original_title,
        data.author,
        data.narrator,
        data.translator,
        data.category,
        data.publisher,
        data.description,
        data.cover_file_id,
        data.total_episodes,
        data.status,
        data.is_featured,
        data.is_latest,
        data.created_by,
        data.created_at,
        data.updated_at

    );

}

// دریافت کتاب با شناسه
function getBook(bookId) {

    return db.prepare(

        "SELECT * FROM books WHERE id=?"

    ).get(bookId);

}

// دریافت همه کتاب‌ها
function getBooks() {

    return db.prepare(

        "SELECT * FROM books ORDER BY id DESC"

    ).all();

}

// حذف کتاب
function deleteBook(bookId) {

    return db.prepare(

        "DELETE FROM books WHERE book_id=?"

    ).run(bookId);

}

// جستجو
function searchBooks(keyword) {

    return db.prepare(

        `SELECT *
         FROM books
         WHERE title LIKE ?
         ORDER BY title`

    ).all(`%${keyword}%`);

}
// دریافت کتاب با book_id
function getBookByBookId(bookId) {

    return db.prepare(

        "SELECT * FROM books WHERE book_id = ?"

    ).get(bookId);

}

function updateBookTitle(bookId, title) {

    return db.prepare(`
        UPDATE books
        SET title=?,
            updated_at=?
        WHERE book_id=?
    `).run(

        title,
        new Date().toISOString(),
        bookId

    );

}

function updateBookAuthor(bookId, author) {

    return db.prepare(`
        UPDATE books
        SET author=?,
            updated_at=?
        WHERE book_id=?
    `).run(

        author,
        new Date().toISOString(),
        bookId

    );

}

function updateBookNarrator(bookId, narrator) {

    return db.prepare(`
        UPDATE books
        SET narrator=?,
            updated_at=?
        WHERE book_id=?
    `).run(
        narrator,
        new Date().toISOString(),
        bookId
    );

}

function updateBookTranslator(bookId, translator) {

    return db.prepare(`
        UPDATE books
        SET translator=?,
            updated_at=?
        WHERE book_id=?
    `).run(
        translator,
        new Date().toISOString(),
        bookId
    );

}

function updateBookPublisher(bookId, publisher) {

    return db.prepare(`
        UPDATE books
        SET publisher=?,
            updated_at=?
        WHERE book_id=?
    `).run(
        publisher,
        new Date().toISOString(),
        bookId
    );

}

function updateBookCategory(bookId, category) {

    return db.prepare(`
        UPDATE books
        SET category=?,
            updated_at=?
        WHERE book_id=?
    `).run(
        category,
        new Date().toISOString(),
        bookId
    );

}

function updateBookDescription(bookId, description) {

    return db.prepare(`
        UPDATE books
        SET description=?,
            updated_at=?
        WHERE book_id=?
    `).run(
        description,
        new Date().toISOString(),
        bookId
    );

}

function updateBookCover(bookId, fileId) {

    return db.prepare(`
        UPDATE books
        SET cover_file_id=?,
            updated_at=?
        WHERE book_id=?
    `).run(

        fileId,
        new Date().toISOString(),
        bookId

    );

}

function toggleFeatured(bookId) {

    return db.prepare(`
        UPDATE books
        SET
            is_featured =
                CASE
                    WHEN is_featured=1 THEN 0
                    ELSE 1
                END,
            updated_at=?
        WHERE book_id=?
    `).run(

        new Date().toISOString(),
        bookId

    );

}

function toggleLatest(bookId) {

    return db.prepare(`
        UPDATE books
        SET
            is_latest =
                CASE
                    WHEN is_latest=1 THEN 0
                    ELSE 1
                END,
            updated_at=?
        WHERE book_id=?
    `).run(

        new Date().toISOString(),
        bookId

    );

}





module.exports = {

    createBook,
    getBook,
    getBookByBookId,
    getBooks,
    getAllBooks: getBooks,
    deleteBook,
    searchBooks,
    updateBookTitle,
    updateBookAuthor,
    updateBookNarrator,
    updateBookTranslator,
    updateBookPublisher,
    updateBookCategory,
    updateBookDescription,
    updateBookCover,
    toggleFeatured,
    toggleLatest
    

};