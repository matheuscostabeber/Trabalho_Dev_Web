const express = require("express");
const router = express.Router();
const db = require("../db/data");
const validarCorTamanho = require("../validators/carrinho_cor_tamanho");

// GET /carrinho
router.get("/", (req, res) => {
  res.json(db.carrinho);
});

// POST /carrinho
router.post("/", (req, res) => {
  const { produto_id, quantidade, cor, tamanho } = req.body;

  const produto = db.produtos.find(p => p.id == produto_id);

  if (!produto) {
    return res.status(400).json({ erro: "Produto inválido" });
  }

  // Caso no futuro você queira ativar cor/tamanho
  // if (!validarCorTamanho(cor, tamanho)) {
  //   return res.status(400).json({ erro: "Selecione cor e tamanho" });
  // }

  const item = {
    id: db.carrinho.length + 1,
    produto_id,
    quantidade: quantidade || 1,
    preco_total: produto.preco * (quantidade || 1)
  };

  db.carrinho.push(item);

  res.status(201).json(item);
});

// DELETE /carrinho/:id
router.delete("/:id", (req, res) => {
  const index = db.carrinho.findIndex(item => item.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ erro: "Item não encontrado no carrinho" });
  }

  db.carrinho.splice(index, 1);

  res.status(204).send();
});

module.exports = router;
