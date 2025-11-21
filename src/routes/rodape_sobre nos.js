const express = require("express");
const router = express.Router();
const db = require("../db/data");

// GET /sobre
router.get("/", (req, res) => {
  res.json(db.dados_sobre);
});

module.exports = router;
