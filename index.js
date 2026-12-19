require('dotenv').config();

const { Telegraf, Markup } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
    ctx.reply(
        '🎧 به ربات رسمی رایحه نوا خوش آمدید.\n\nلطفاً یکی از گزینه‌های زیر را انتخاب کنید.',
        Markup.keyboard([
            ['📚 کتاب‌های صوتی', '🎙 پادکست‌ها'],
            ['🆕 جدیدترین آثار', '🔍 جستجو'],
            ['👤 پروفایل', 'ℹ️ درباره ما']
        ]).resize()
    );
});

bot.launch();

console.log('✅ RayehNava Bot Started');