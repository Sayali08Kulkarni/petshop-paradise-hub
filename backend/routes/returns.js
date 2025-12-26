
const express = require("express");
const pool = require("../db");
const { auth, admin } = require("../middleware/auth");
const router = express.Router();

router.post("/", auth, async (req, res) => {
  const { order_id, reason } = req.body;
  await pool.query(
    "INSERT INTO returns (order_id,user_id,reason,status,created_at) VALUES (?,?,?, 'REQUESTED', NOW())",
    [order_id, req.user.id, reason]
  );
  res.json({ success: true });
});

router.get("/", auth, admin, async (_, res) => {
  const [rows] = await pool.query("SELECT * FROM returns");
  res.json(rows);
});

router.put("/:id/status", auth, admin, async (req, res) => {
  await pool.query("UPDATE returns SET status=? WHERE id=?", [req.body.status, req.params.id]);
  res.json({ success: true });
});

module.exports = router;
