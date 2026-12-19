const { Scenes } = require("telegraf");

const addBookScene = new Scenes.WizardScene(

    "ADD_BOOK",

    async (ctx) => {

        await ctx.reply(

            "📚 افزودن کتاب\n\nنام کتاب را ارسال کنید."

        );

        return ctx.wizard.next();

    },

    async (ctx) => {

        ctx.wizard.state.book = {};

        ctx.wizard.state.book.title = ctx.message.text;

        await ctx.reply(

            "✍ نام نویسنده را وارد کنید."

        );

        return ctx.wizard.next();

    }

);

module.exports = addBookScene;