const { addLog } = require("../database/logRepository");

module.exports = (bot) => {

    bot.action("save_book", async (ctx) => {

        console.log("🔥 save_book clicked");

        await ctx.answerCbQuery();

        await ctx.reply("save handler works");

    });

};

const crypto = require("crypto");

const {
    createBook
} = require("../database/bookRepository");

module.exports = (bot) => {

    bot.action("save_book", async (ctx) => {

        console.log("===== SAVE BOOK CLICKED =====");

        try {

            await ctx.answerCbQuery();

            console.log("Session:", ctx.session);

            const book = ctx.session.newBook;

            if (!book) {

                console.log("Book is NULL");

                return ctx.reply("❌ اطلاعات کتاب پیدا نشد.");

            }

            console.log(book);

            const now = new Date().toISOString();

            const bookId = crypto.randomBytes(5).toString("hex");

            createBook({

                book_id: bookId,

                title: book.title,

                original_title: book.original_title,

                author: book.author,

                narrator: book.narrator,

                translator: book.translator,

                category: book.category,

                publisher: book.publisher,

                description: book.description,

                cover_file_id: book.cover_file_id,

                total_episodes: book.total_episodes,

                status: "draft",

                is_featured: 0,

                is_latest: 0,

                created_by: ctx.from.id,

                created_at: now,

                updated_at: now

            });

            console.log("BOOK SAVED");

            delete ctx.session.newBook;

            console.log("ADDING BOOK LOG...");

            
            addLog(
                ctx.from.id,
                "add_book",
                `کتاب جدید اضافه شد: ${book.title}`
            );
            
            
            await ctx.editMessageText(
            
            `✅ کتاب با موفقیت ذخیره شد.
            
            📚 ${book.title}`
            
            );

        } catch (err) {

            console.error(err);

            await ctx.reply(
                "❌ خطا در ذخیره کتاب"
            );

        }

    });

};
