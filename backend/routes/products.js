
const express = require("express");
const pool = require("../db");
const { auth, admin } = require("../middleware/auth");
const router = express.Router();

router.get("/", async (_, res) => {
  const [rows] = await pool.query("SELECT * FROM products");
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const [[row]] = await pool.query("SELECT * FROM products WHERE id=?", [req.params.id]);
  res.json(row);
});

router.post("/", auth, admin, async (req, res) => {
  await pool.query("INSERT INTO products SET ?", [req.body]);
  res.json({ success: true });
});

router.put("/:id", auth, admin, async (req, res) => {
  await pool.query("UPDATE products SET ? WHERE id=?", [req.body, req.params.id]);
  res.json({ success: true });
});

router.delete("/:id", auth, admin, async (req, res) => {
  await pool.query("DELETE FROM products WHERE id=?", [req.params.id]);
  res.json({ success: true });
});

module.exports = router;
