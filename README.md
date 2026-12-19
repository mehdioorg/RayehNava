
# 🎧 RayehNava | رایحه نوا

<p align="center">
  <img src="/rayehnava-poster.png" width="850" alt="RayehNava Project Poster">
</p>

<p align="center">
  <b>A Telegram platform for managing and publishing audiobooks and podcasts.</b>
  <br>
  پلتفرمی تلگرامی برای مدیریت، سازمان‌دهی و انتشار کتاب‌های صوتی و پادکست‌ها.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Telegraf-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegraf">
  <img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-In%20Development-8A2BE2?style=flat-square" alt="Project Status">
  <img src="https://img.shields.io/badge/Language-Persian-blue?style=flat-square" alt="Language">
  <img src="https://img.shields.io/badge/Platform-Telegram-26A5E4?style=flat-square" alt="Platform">
</p>

---

## 📖 About | درباره پروژه

**RayehNava (رایحه نوا)** is a Telegram bot platform designed to manage and publish audiobooks and podcasts.

رایحه نوا یک پروژه تلگرامی برای ارائه و مدیریت محتوای صوتی است که با هدف ایجاد تجربه‌ای ساده و منظم برای شنوندگان، راویان و مدیران محتوا توسعه داده می‌شود.

این پروژه علاوه بر بخش کاربران، دارای ابزارهای مدیریتی برای کنترل محتوا، کاربران، مدیران و تنظیمات ربات است.

---

## ✨ Features | امکانات

### 👤 User Features | امکانات کاربران

- 📚 Audiobook library and book information
- 🎙 Podcast listing and information
- ▶️ Audio episode selection and playback
- ❤️ Save and manage favorite books
- 👤 User profiles
- 📖 Book details, authors and narrators
- 🔢 Episode navigation and pagination

### 🛠 Admin Panel | پنل مدیریت

- ➕ Add and manage audiobooks
- ✏️ Edit book information
- 🗑 Delete books and episodes
- 🎧 Manage podcast content
- 🖼 Manage book covers and descriptions
- 📢 Publish announcements
- 📚 Manage audiobook episodes

### 👑 Owner Panel | پنل مالک

- 👥 Admin management
- 🚫 Block and manage users
- 📊 Bot statistics
- 🗄 Database backup tools
- ⚙️ Bot settings management
- 🔧 Maintenance mode
- 📝 Admin activity logs

### 🔐 Security | امنیت

- User registration and identification
- Admin and Owner access control
- Middleware-based permission checks
- Blocked-user protection
- Environment variable configuration

---

## 🧰 Tech Stack | فناوری‌ها

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| JavaScript | Main programming language |
| Telegraf | Telegram Bot framework |
| SQLite | Database |
| better-sqlite3 | SQLite database interface |
| dotenv | Environment configuration |
| Git & GitHub | Version control |

---

## 🗂 Project Structure | ساختار پروژه

```text
RayehNava/
│
├── assets/
│   └── images/
│       ├── library-cover.png
│       ├── podcast-cover.png
│       └── rayehnava-poster.png
│
├── src/
│   ├── data/
│   ├── database/
│   │   ├── migrations/
│   │   ├── db.js
│   │   ├── init.js
│   │   ├── bookRepository.js
│   │   ├── podcastRepository.js
│   │   ├── userRepository.js
│   │   ├── favoritesRepository.js
│   │   └── settingsRepository.js
│   │
│   ├── handlers/
│   ├── keyboards/
│   ├── middlewares/
│   ├── scenes/
│   ├── services/
│   ├── utils/
│   │
│   ├── index.js
│   └── messageManager.js
│
├── .env.example
├── .gitignore
├── check.js
├── checkEpisodes.js
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation | نصب و راه‌اندازی

### 1. Clone the repository

```bash
git clone https://github.com/mehdioorg/RayehNava.git
```

### 2. Enter the project directory

```bash
cd RayehNava
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN
```

You can use `.env.example` as a reference.

**Important:** Never upload your real `.env` file or Telegram bot token to GitHub.

### 5. Start the bot

```bash
npm start
```

---

## 🗄 Database | پایگاه داده

RayehNava uses SQLite for storing application data.

Database modules are responsible for managing:

- Audiobooks
- Podcasts
- Episodes
- Users
- Favorites
- Admin settings
- Activity logs

Do not upload production database files or private user information to the public repository.

---

## 🚧 Development Status | وضعیت توسعه

**Current Status: In Development**

RayehNava is actively being developed. Some administrative workflows and management tools still require further testing and refinement.

### Planned Improvements

- [ ] Complete global message management
- [ ] Improve admin activity logging
- [ ] Test database backup and restore
- [ ] Complete access-control testing
- [ ] Improve audiobook and podcast search
- [ ] Improve audio player experience
- [ ] Final testing of management panels

---

## 👨‍💻 Developer | توسعه‌دهنده

**Mahdi Mohammadi**

GitHub: [@mehdioorg](https://github.com/mehdioorg)

Repository: [RayehNava](https://github.com/mehdioorg/RayehNava)

---

<p align="center">
  <b>RayehNava | رایحه نوا</b>
  <br>
  کتاب، صدا، آرامش...
  <br><br>
  Made with ❤️ and 🎧
</p>
