
const express = require("express");
const pool = require("../db");
const { auth, admin } = require("../middleware/auth");
const router = express.Router();

router.post("/", auth, async (req, res) => {
  const { items, total_price } = req.body;
  const [order] = await pool.query(
    "INSERT INTO orders (user_id,total_price,status,created_at) VALUES (?,?, 'Pending', NOW())",
    [req.user.id, total_price]
  );
  for (const i of items) {
    await pool.query(
      "INSERT INTO order_items (order_id,product_id,quantity,price) VALUES (?,?,?,?)",
      [order.insertId, i.product_id, i.quantity, i.price]
    );
  }
  res.json({ orderId: order.insertId });
});

router.get("/", auth, async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM orders WHERE user_id=?", [req.user.id]);
  res.json(rows);
});

router.get("/all", auth, admin, async (_, res) => {
  const [rows] = await pool.query("SELECT * FROM orders");
  res.json(rows);
});

router.put("/:id/status", auth, admin, async (req, res) => {
  await pool.query("UPDATE orders SET status=? WHERE id=?", [req.body.status, req.params.id]);
  res.json({ success: true });
});

module.exports = router;
