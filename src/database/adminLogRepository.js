const db = require("./db");

function addLog(adminId, action, targetId = null){

    db.prepare(`
        INSERT INTO admin_logs(
            admin_id,
            action,
            target_id,
            created_at
        )
        VALUES(?,?,?,?)
    `).run(

        adminId,
        action,
        targetId,
        new Date().toISOString()

    );

}

function getLogs(limit = 30){

    return db.prepare(`
        SELECT *
        FROM admin_logs
        ORDER BY id DESC
        LIMIT ?
    `).all(limit);

}

module.exports = {
    addLog,
    getLogs
};