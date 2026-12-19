const db = require("./db");

function addColumn(name, sql) {

    try {

        db.prepare(`ALTER TABLE users ADD COLUMN ${name} ${sql}`).run();

        console.log(`✅ ${name} added`);

    } catch (err) {

        if (err.message.includes("duplicate column")) {

            console.log(`✔ ${name} already exists`);

        } else {

            console.log(err.message);

        }

    }

}

addColumn("last_name", "TEXT");
addColumn("role", "TEXT DEFAULT 'user'");

console.log("✅ Users migration finished");