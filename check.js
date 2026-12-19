const db = require("./src/database/db");

const rows = db.prepare("PRAGMA table_info(episodes)").all();

console.table(rows);