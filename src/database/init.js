const db = require("./db");

db.exec(`
    CREATE TABLE IF NOT EXISTS activity_logs (
    
        id INTEGER PRIMARY KEY AUTOINCREMENT,
    
        telegram_id INTEGER,
    
        action TEXT,
    
        details TEXT,
    
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    
    );
    `);


db.prepare(`
    CREATE TABLE IF NOT EXISTS users(
    
        id INTEGER PRIMARY KEY AUTOINCREMENT,
    
        telegram_id INTEGER UNIQUE,
    
        first_name TEXT,
    
        last_name TEXT,
    
        username TEXT,
    
        role TEXT DEFAULT 'user',
    
        joined_at TEXT
    
    )
    `).run();

db.prepare(`
CREATE TABLE IF NOT EXISTS books(

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    book_id TEXT UNIQUE,

    title TEXT NOT NULL,

    original_title TEXT,

    author TEXT,

    narrator TEXT,

    translator TEXT,

    category TEXT,

    publisher TEXT,

    description TEXT,

    cover_file_id TEXT,

    total_episodes INTEGER DEFAULT 0,

    status TEXT DEFAULT 'draft',

    is_featured INTEGER DEFAULT 0,

    is_latest INTEGER DEFAULT 0,

    created_by INTEGER,

    created_at TEXT,

    updated_at TEXT

)
`).run();

db.prepare(`
CREATE TABLE IF NOT EXISTS episodes(

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    book_id TEXT,

    episode_number INTEGER,

    title TEXT,

    description TEXT,

    duration TEXT,

    audio_file_id TEXT,

    file_size TEXT,

    created_at TEXT

)
`).run();

db.prepare(`
    CREATE TABLE IF NOT EXISTS podcasts(
    
        id INTEGER PRIMARY KEY AUTOINCREMENT,
    
        title TEXT,
    
        description TEXT,
    
        cover_file_id TEXT,
    
        audio_file_id TEXT,
    
        created_at TEXT
    
    )
    `).run();

db.prepare(`
    CREATE TABLE IF NOT EXISTS settings(
    
        id INTEGER PRIMARY KEY AUTOINCREMENT,
    
        key TEXT UNIQUE,
    
        value TEXT
    
    )
    `).run();
    db.prepare(`
        CREATE TABLE IF NOT EXISTS admin_logs(
        
            id INTEGER PRIMARY KEY AUTOINCREMENT,
        
            admin_id INTEGER,
        
            action TEXT,
        
            target_id INTEGER,
        
            created_at TEXT
        
        )
        `).run();

        // ❤️ جدول علاقه‌مندی‌های کاربران
db.prepare(`
    CREATE TABLE IF NOT EXISTS favorites(
    
        id INTEGER PRIMARY KEY AUTOINCREMENT,
    
        user_id INTEGER NOT NULL,
    
        book_id TEXT NOT NULL,
    
        created_at TEXT NOT NULL,
    
        UNIQUE(user_id, book_id)
    
    )
    `).run();
    
    try {

        db.prepare(`
            ALTER TABLE users
            ADD COLUMN is_banned INTEGER DEFAULT 0
        `).run();
    
    } catch (err) {
    
        // ستون قبلاً وجود دارد
        if (!err.message.includes("duplicate column name")) {
            console.error("BAN COLUMN ERROR:", err);
        }
    
    }
    
    db.prepare(`
        CREATE TABLE IF NOT EXISTS podcasts (
    
            id INTEGER PRIMARY KEY AUTOINCREMENT,
    
            title TEXT,
    
            description TEXT,
    
            cover_file_id TEXT,
    
            audio_file_id TEXT,
    
            duration TEXT,
    
            file_size TEXT,
    
            status TEXT DEFAULT 'published',
    
            created_by INTEGER,
    
            created_at TEXT
    
        )
    `).run();

    // اضافه کردن ستون‌های جدید به جدول podcasts
const podcastColumns = db.prepare(`
    PRAGMA table_info(podcasts)
`).all();

const podcastColumnNames = podcastColumns.map(
    column => column.name
);


// duration
if (!podcastColumnNames.includes("duration")) {

    db.prepare(`
        ALTER TABLE podcasts
        ADD COLUMN duration TEXT
    `).run();

    console.log("✅ duration column added to podcasts");

}


// file_size
if (!podcastColumnNames.includes("file_size")) {

    db.prepare(`
        ALTER TABLE podcasts
        ADD COLUMN file_size TEXT
    `).run();

    console.log("✅ file_size column added to podcasts");

}


// status
if (!podcastColumnNames.includes("status")) {

    db.prepare(`
        ALTER TABLE podcasts
        ADD COLUMN status TEXT DEFAULT 'published'
    `).run();

    console.log("✅ status column added to podcasts");

}


// created_by
if (!podcastColumnNames.includes("created_by")) {

    db.prepare(`
        ALTER TABLE podcasts
        ADD COLUMN created_by INTEGER
    `).run();

    console.log("✅ created_by column added to podcasts");

}

    console.log("✅ Database.init Ready");