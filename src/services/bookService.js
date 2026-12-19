const crypto = require("crypto");
const bookRepository = require("../database/bookRepository");

function createBook(data, adminId) {

    if (!data.title || data.title.trim() === "") {
        throw new Error("نام کتاب الزامی است.");
    }

    const now = new Date().toISOString();

    return bookRepository.createBook({

        book_id: crypto.randomUUID(),

        title: data.title,

        original_title: data.original_title || "",

        author: data.author || "",

        narrator: data.narrator || "",

        translator: data.translator || "",

        category: data.category || "",

        publisher: data.publisher || "",

        description: data.description || "",

        cover_file_id: data.cover_file_id || "",

        total_episodes: 0,

        status: "draft",

        is_featured: 0,

        is_latest: 0,

        created_by: adminId,

        created_at: now,

        updated_at: now

    });

}

module.exports = {

    createBook

};