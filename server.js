const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// GET projetos
app.get("/api/projetos", (req, res) => {
  db.all("SELECT * FROM projetos", [], (err, rows) => {
    res.json(rows);
  });
});

// POST projeto
app.post("/api/projetos", (req, res) => {
  const { nome, descricao, categoria, icone } = req.body;

  db.run(
    "INSERT INTO projetos (nome, descricao, categoria, icone) VALUES (?, ?, ?, ?)",
    [nome, descricao, categoria, icone]
  );

  res.json({ message: "Projeto adicionado!" });
});

app.listen(3000, () => {
  console.log("API rodando na porta 3000");
});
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

  // evita duplicar sempre que reiniciar o servidor
  db.run(`DELETE FROM projetos`);

  db.run(`
    INSERT INTO projetos (nome, descricao, categoria, icone)
    VALUES
    ('Azulzinho_IA', 'IA assistente inteligente', 'IA', '🧠'),
    ('Gestão Emocional', 'IA emocional', 'Psicologia', '💬'),
    ('REAL ou IA', 'Jogo de adivinhação', 'Game', '🎮'),
    ('Ubuntu', 'Sistema operacional Linux', 'Infraestrutura', '🐧'),
    ('Zabbix', 'Monitoramento de servidores', 'DevOps', '📊'),
    ('Grafana', 'Dashboards de métricas', 'DevOps', '📈')
  `);
});