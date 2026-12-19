const db = require("./src/database/db");

const rows = db.prepare(`
SELECT * FROM episodes
`).all();

console.table(rows);