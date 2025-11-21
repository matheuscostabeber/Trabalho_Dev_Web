const express = require("express");
const router = express.Router();
const db = require("../db/data");
const validarCarrinhoVazio = require("../validators/carrinho_vazio");
const validarCheckout = require("../validators/checkout_dados_usuario");

// POST /checkout
router.post("/", (req, res) => {
  const dados = req.body;

  if (!validarCarrinhoVazio(db.carrinho)) {
    return res.status(400).json({ erro: "O carrinho está vazio" });
  }

  if (!validarCheckout(dados)) {
    return res.status(400).json({ erro: "Preencha todos os dados do checkout" });
  }

  // Limpa carrinho após a compra
  db.carrinho.length = 0;

  res.json({ mensagem: "Compra finalizada com sucesso!" });
});

module.exports = router;
