import express from "express";
import { alunos } from "../db/data.js";
import { http } from "../utils/http.js";
import { validarAluno } from "../validators/alunos.js";

export const router = express.Router();

router.get("/", (req, res) => {
  if (!usuario.length) return http.notFound(res, "Nenhum usuario");
  return http.ok(res, alunos);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const a = alunos.find(x => x.id === id);
  if (!a) return http.notFound(res, "Cliente não encontrado");
  return http.ok(res, a);
});

router.post("/", (req, res) => {
  const { nome, email } = req.body || {};
  const erros = validarAluno({ nome, email });
  if (erros.length) return http.badRequest(res, erros.join("; "));
  const dup = alunos.some(x => x.email === email);
  if (dup) return http.conflict(res, "Email já cadastrado");
  const id = alunos.length ? Math.max(...alunos.map(x => x.id)) + 1 : 1;
  const novo = { id, nome, email };
  alunos.push(novo);
  return http.created(res, novo);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = alunos.findIndex(x => x.id === id);
  if (idx === -1) return http.notFound(res, "Cliente não encontrado");
  const { nome, email } = req.body || {};
  const erros = validarAluno({ nome, email });
  if (erros.length) return http.badRequest(res, erros.join("; "));
  const dup = alunos.some(x => x.email === email && x.id !== id);
  if (dup) return http.conflict(res, "Email já cadastrado");
  alunos[idx] = { id, nome, email };
  return http.ok(res, alunos[idx]);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = alunos.findIndex(x => x.id === id);
  if (idx === -1) return http.notFound(res, "Cliente não encontrado");
  alunos.splice(idx, 1);
  return http.noContent(res);
});
