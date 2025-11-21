const express = require("express");
const router = express.Router();
const db = require("../db/data");
const validarBusca = require("../validators/busca");

// GET /produtos
router.get("/", (req, res) => {
  const { q } = req.query;

  // Validação simples da busca
  if (q && !validarBusca(q)) {
    return res.status(400).json({ erro: "A busca deve ter pelo menos 2 caracteres." });
  }

  let produtos = db.produtos;

  // Filtrar se houver termo de busca
  if (q) {
    produtos = produtos.filter(p =>
      p.nome.toLowerCase().includes(q.toLowerCase())
    );
  }

  res.json(produtos);
});

module.exports = router;
