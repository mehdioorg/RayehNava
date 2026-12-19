const db = require("./db");

require("./migrations/001_users")(db);

console.log("✅ All migrations completed");