const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { orderId } = req.body;

  db.query(
    "UPDATE orders SET status='REFUNDED' WHERE id=?",
    [orderId],
    () => res.json({ success: true })
  );
});

module.exports = router;
