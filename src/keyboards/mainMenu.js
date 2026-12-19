const { Markup } = require('telegraf');

function mainMenu() {
    return Markup.keyboard([
        ['📚 کتاب‌های صوتی'],
        ['🎙 پادکست‌ها'],
        ['🔍 جستجو'],
        ['👤 پروفایل', 'ℹ️ درباره رایحه نوا']
    ])
    .resize();
}

module.exports = mainMenu;