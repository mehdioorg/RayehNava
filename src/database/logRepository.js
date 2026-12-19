const db = require("./db");


// ثبت لاگ جدید
function addLog(
    telegramId,
    action,
    details = ""
) {

    db.prepare(`
        INSERT INTO activity_logs(
            telegram_id,
            action,
            details
        )
        VALUES(?,?,?)
    `).run(
        telegramId,
        action,
        details
    );

}


// دریافت آخرین لاگ‌ها
function getLogs(limit = 20) {

    return db.prepare(`
        SELECT *
        FROM activity_logs
        ORDER BY id DESC
        LIMIT ?
    `).all(limit);

}


module.exports = {
    addLog,
    getLogs
};