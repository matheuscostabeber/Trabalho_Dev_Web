const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

const paginaInicial = require("./src/routes/pagina_inicial");
const paginaProduto = require("./src/routes/pagina_produto");
const carrinho = require("./src/routes/carrinho");
const checkout = require("./src/routes/checkout");
const rodape = require("./src/routes/rodape_sobre_nos");
const usuario = require("./src/routes/usuario");
const newsletter = require("./src/routes/newsletter");

app.use("/produtos", paginaInicial);
app.use("/produto", paginaProduto);
app.use("/carrinho", carrinho);
app.use("/checkout", checkout);
app.use("/sobre", rodape);
app.use("/usuario", usuario);
app.use("/newsletter", newsletter);

app.get("/health", (req, res) => {
  res.json({ status: "Servidor funcionando 🚀" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Servidor iniciado em http://localhost:" + PORT);
});
