const db = require("./db");

function getUser(telegramId) {

    return db.prepare(
        "SELECT * FROM users WHERE telegram_id=?"
    ).get(telegramId);

}

function createUser(user) {

    db.prepare(`
        INSERT OR IGNORE INTO users(
            telegram_id,
            first_name,
            last_name,
            username,
            joined_at
        )
        VALUES(?,?,?,?,?)
    `).run(
        user.telegram_id,
        user.first_name,
        user.last_name,
        user.username,
        user.joined_at
    );

}

function getRole(telegramId) {

    const user = getUser(telegramId);

    return user ? user.role : "user";

}

function setRole(telegramId, role) {

    db.prepare(
        "UPDATE users SET role=? WHERE telegram_id=?"
    ).run(role, telegramId);

}

function getAllUsers() {

    return db.prepare(
        "SELECT telegram_id FROM users WHERE is_banned = 0"
    ).all();

}

module.exports = {
    getUser,
    createUser,
    getRole,
    setRole,
    getAllUsers
};