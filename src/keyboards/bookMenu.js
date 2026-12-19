const { Markup } = require('telegraf');

function bookMenu(id) {

    return Markup.inlineKeyboard([
        [
            Markup.button.callback(
                "📖 مشاهده کتاب",
                `book_${id}`
                )
        ],
  ]);

}

module.exports = bookMenu;