const db = require("../db");

try {

    const columns = db.prepare(`
        PRAGMA table_info(users)
    `).all();

    const hasIsBanned = columns.some(
        column => column.name === "is_banned"
    );

    if (!hasIsBanned) {

        db.prepare(`
            ALTER TABLE users
            ADD COLUMN is_banned INTEGER DEFAULT 0
        `).run();

        console.log("✅ is_banned column added to users table");

    } else {

        console.log("ℹ️ is_banned column already exists");

    }

} catch (err) {

    console.error("❌ User ban migration error:");
    console.error(err);

}