const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
const port = 3000;
const segredoJWT = "11212008";

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./banco.db");

db.run(`
  CREATE TABLE IF NOT EXISTS patrimonios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    tipo TEXT NOT NULL,
    valor REAL,
    data_compra TEXT
  )
`);

app.post("/patrimonios", (req, res) => {
  const { nome, tipo, valor, data_compra } = req.body;

  db.run(
    `INSERT INTO patrimonios (nome, tipo, valor, data_compra)
     VALUES (?, ?, ?, ?)`,
    [nome, tipo, valor, data_compra],
    function (erro) {
      if (erro) {
        res.status(500).json({ erro: "Erro ao cadastrar patrimônio" });
      } else {
        res.json({
          mensagem: "Patrimônio cadastrado com sucesso",
          id: this.lastID
        });
      }
    }
  );
});

app.get("/patrimonios", (req, res) => {
  db.all("SELECT * FROM patrimonios", [], (erro, linhas) => {
    if (erro) {
      res.status(500).json({ erro: "Erro ao buscar patrimônios" });
    } else {
      res.json(linhas);
    }
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});