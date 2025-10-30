export const http = {
  ok: (res, body) => res.status(200).json(body),
  created: (res, body) => res.status(201).json(body),
  noContent: (res) => res.status(204).send(),
  badRequest: (res, msg) => res.status(400).json({ erro: msg }),
  notFound: (res, msg = "Não encontrado") => res.status(404).json({ erro: msg }),
  conflict: (res, msg) => res.status(409).json({ erro: msg }),
};
