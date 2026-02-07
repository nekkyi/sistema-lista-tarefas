const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./backend/database.db');

db.serialize(() => {
  db.run(`DROP TABLE IF EXISTS tarefas`);

  db.run(`
    CREATE TABLE tarefas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT UNIQUE NOT NULL,
      custo REAL NOT NULL CHECK (custo >= 0),
      data_limite TEXT NOT NULL,
      ordem INTEGER NOT NULL
    )
  `);
});

module.exports = db;

