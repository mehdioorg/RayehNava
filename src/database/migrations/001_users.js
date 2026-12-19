module.exports = (db) => {

    // اگر جدول users هنوز وجود ندارد، هیچ کاری نکن
    const table = db.prepare(`
        SELECT name
        FROM sqlite_master
        WHERE type='table'
        AND name='users'
    `).get();

    if (!table) {
        console.log("⏭ users table not found, skip migration.");
        return;
    }

    const columns = db.prepare(
        "PRAGMA table_info(users)"
    ).all();

    const names = columns.map(c => c.name);

    if (!names.includes("last_name")) {

        db.prepare(
            "ALTER TABLE users ADD COLUMN last_name TEXT"
        ).run();

        console.log("✅ users.last_name added");

    }

    if (!names.includes("role")) {

        db.prepare(
            "ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'"
        ).run();

        console.log("✅ users.role added");

    }

};