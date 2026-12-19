
# RayehNava | رایحه نوا
<p align="center">
  <img src="assets/images/rayehnava-poster.png" width="700" alt="RayehNava Project Poster">
</p>
A Telegram bot platform for managing and publishing audiobooks and podcasts.

رایحه نوا یک پلتفرم تلگرامی برای مدیریت و انتشار کتاب‌های صوتی و پادکست‌هاست.

## Features | امکانات

- Audiobook library and book details
- Podcast listing and audio playback
- User profiles and favorites
- Episode selection and playback controls
- Admin tools for managing books, podcasts, and episodes
- Owner tools for user and admin management
- SQLite database and access-control middleware

## Tech Stack | فناوری‌ها

- Node.js
- JavaScript
- Telegraf
- SQLite with better-sqlite3

## Setup | راه‌اندازی

1. Install Node.js (LTS).
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and add your Telegram bot token:

   ```env
   BOT_TOKEN=your_telegram_bot_token_here
   ```

   You can use `.env.example` as a reference. Never commit your real `.env` file or bot token.

4. Start the bot:

   ```bash
   npm start
   ```

The SQLite database is created/initialized by the application's database modules. Do not upload a live database or user data to the public repository.

## Project Status | وضعیت پروژه

In development. Some administrative and maintenance workflows may still require further testing.
