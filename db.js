const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./revista.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS projetos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      descricao TEXT,
      categoria TEXT,
      icone TEXT
    )
  `);
});

module.exports = db;