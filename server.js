// server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import { router as alunosRouter } from "./src/routes/alunos.js";
import { router as cursosRouter } from "./src/routes/cursos.js";
import { router as matrRouter } from "./src/routes/matriculas-turma.js";

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));

app.use("/alunos", alunosRouter);
app.use("/cursos", cursosRouter);
app.use("/", matrRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erro: "Erro interno" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API em http://localhost:${PORT}`));
