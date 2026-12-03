const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("./config/movies.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS movies (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        director TEXT NOT NULL,
        year TEXT NOT NULL
    )
`);
module.exports = db;
