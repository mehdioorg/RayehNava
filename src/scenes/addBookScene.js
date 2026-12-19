const { Scenes } = require("telegraf");
const crypto = require("crypto");

const { createBook } = require("../database/bookRepository");
const bookPreviewMenu = require("../keyboards/bookPreviewMenu");

const addBookScene = new Scenes.WizardScene(

    "add-book",

    // =========================
    // مرحله ۱
    // =========================

    async (ctx) => {

        ctx.wizard.state.book = {};

        await ctx.reply(

            "📚 افزودن کتاب\n\n🖼 لطفاً کاور کتاب را ارسال کنید."

        );

        return ctx.wizard.next();

    },

    // =========================
    // مرحله ۲
    // =========================

    async (ctx) => {

        if (!ctx.message?.photo) {

            return ctx.reply(
                "❌ لطفاً فقط تصویر ارسال کنید."
            );

        }

        const photo = ctx.message.photo.pop();

        ctx.wizard.state.book.cover_file_id = photo.file_id;

        await ctx.reply(

            "✅ کاور ذخیره شد.\n\n📖 نام فارسی کتاب را ارسال کنید."

        );

        return ctx.wizard.next();

    },

    // =========================
    // مرحله ۳
    // =========================

    async (ctx) => {

        if (!ctx.message?.text) {

            return ctx.reply(
                "❌ لطفاً نام کتاب را ارسال کنید."
            );

        }

        ctx.wizard.state.book.title = ctx.message.text.trim();

        await ctx.reply(

            "🌍 حالا نام اصلی کتاب را ارسال کنید."

        );

        return ctx.wizard.next();

    },

    // =========================
    // مرحله ۴
    // =========================

    async (ctx) => {

        if (!ctx.message?.text) {

            return ctx.reply(
                "❌ لطفاً نام اصلی کتاب را ارسال کنید."
            );

        }

        ctx.wizard.state.book.original_title =
            ctx.message.text.trim();

        await ctx.reply(

            "✍️ نام نویسنده را ارسال کنید."

        );

        return ctx.wizard.next();

    },

    // =========================
    // مرحله ۵
    // =========================

    async (ctx) => {

        if (!ctx.message?.text) {

            return ctx.reply(
                "❌ لطفاً نام نویسنده را ارسال کنید."
            );

        }

        ctx.wizard.state.book.author =
            ctx.message.text.trim();

        await ctx.reply(

`🌐 نام مترجم را ارسال کنید.

اگر مترجم ندارد بنویس:

ندارد`

        );

        return ctx.wizard.next();

    },

    // =========================
    // مرحله ۶
    // =========================

async (ctx) => {

    if (!ctx.message?.text) {
        return ctx.reply("❌ لطفاً متن ارسال کنید.");
    }

    const translator = ctx.message.text.trim();

    ctx.wizard.state.book.translator =
        translator === "ندارد" ? null : translator;

    await ctx.reply(
`🎙 نام گوینده را ارسال کنید.`
    );

    return ctx.wizard.next();

},

// =========================
// مرحله ۷
// =========================

async (ctx) => {

    if (!ctx.message?.text) {
        return ctx.reply("❌ لطفاً نام گوینده را ارسال کنید.");
    }

    ctx.wizard.state.book.narrator =
        ctx.message.text.trim();

    await ctx.reply(

`📂 دسته‌بندی کتاب را ارسال کنید.

مثال:

رمان
داستان
روانشناسی
موفقیت
توسعه فردی`

    );

    return ctx.wizard.next();

},

// =========================
// مرحله ۸
// =========================

async (ctx) => {

    if (!ctx.message?.text) {
        return ctx.reply("❌ لطفاً دسته‌بندی را ارسال کنید.");
    }

    ctx.wizard.state.book.category =
        ctx.message.text.trim();

    await ctx.reply(

`🏢 نام ناشر را ارسال کنید.

اگر ناشر ندارد بنویس:

ندارد`

    );

    return ctx.wizard.next();

},

// =========================
// مرحله ۹
// =========================

async (ctx) => {

    if (!ctx.message?.text) {
        return ctx.reply("❌ لطفاً متن ارسال کنید.");
    }

    const publisher = ctx.message.text.trim();

    ctx.wizard.state.book.publisher =
        publisher === "ندارد"
            ? null
            : publisher;

    await ctx.reply(

`📝 توضیح کوتاهی درباره کتاب را ارسال کنید.

اگر توضیحی ندارد بنویس:

ندارد`

    );

    return ctx.wizard.next();

},

// =========================
// مرحله ۱۰
// =========================

async (ctx) => {

    if (!ctx.message?.text) {
        return ctx.reply("❌ لطفاً متن ارسال کنید.");
    }

    const description = ctx.message.text.trim();

    ctx.wizard.state.book.description =
        description === "ندارد"
            ? ""
            : description;

    await ctx.reply(

`🎧 تعداد اپیزود کتاب را وارد کنید.

مثال:

20`

    );

    return ctx.wizard.next();

},

// =========================
// مرحله ۱۱
// =========================

async (ctx) => {

    const total = Number(ctx.message?.text);

    if (!Number.isInteger(total) || total <= 0) {
        return ctx.reply("❌ لطفاً فقط یک عدد صحیح وارد کنید.");
    }

    ctx.wizard.state.book.total_episodes = total;

    const book = ctx.wizard.state.book;

    ctx.session.newBook = {
        ...book
    };

    await ctx.reply(

`📚 پیش نمایش کتاب

📖 ${book.title}

🌍 ${book.original_title}

✍️ ${book.author}

🌐 مترجم: ${book.translator || "ندارد"}

🎙 گوینده: ${book.narrator}

📂 دسته‌بندی: ${book.category}

🏢 ناشر: ${book.publisher || "ندارد"}

🎧 تعداد اپیزود: ${book.total_episodes}

📝 توضیحات:

${book.description || "-"}`

    );

    await ctx.reply(
        "همه اطلاعات بالا صحیح است؟",
        bookPreviewMenu()
    );

    return ctx.wizard.next();

},

// =========================
// مرحله ۱۲
// =========================

async (ctx) => {

    if (!ctx.callbackQuery) {
        return;
    }

    await ctx.answerCbQuery();

    const action = ctx.callbackQuery.data;

    if (action === "cancel_add_book") {

        delete ctx.session.newBook;

        await ctx.editMessageText(
            "❌ افزودن کتاب لغو شد."
        );

        return ctx.scene.leave();

    }

    if (action !== "save_book") {
        return;
    }

    const book = ctx.session.newBook;

    if (!book) {

        await ctx.editMessageText(
            "❌ اطلاعات کتاب پیدا نشد."
        );

        return ctx.scene.leave();

    }

    createBook({

        book_id: crypto.randomBytes(8).toString("hex"),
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

        created_at: new Date().toISOString(),

        updated_at: new Date().toISOString()

    });

    delete ctx.session.newBook;

    await ctx.editMessageText(

`✅ کتاب با موفقیت ذخیره شد.

📚 ${book.title}

🎧 تعداد اپیزود:
${book.total_episodes}`

    );

    return ctx.scene.leave();

}

);

module.exports = addBookScene;