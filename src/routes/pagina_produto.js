const express = require("express");
const router = express.Router();
const db = require("../db/data");

// GET /produto/:id
router.get("/:id", (req, res) => {
  const produto = db.produtos.find(p => p.id == req.params.id);

  if (!produto) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  }

  res.json(produto);
});

module.exports = router;
