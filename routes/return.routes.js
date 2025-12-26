
const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.post('/request', (req, res) => {
  const { order_id, user_id, reason } = req.body;

  db.query(
    "INSERT INTO tbl_returns (order_id, user_id, reason, status) VALUES (?, ?, ?, 'REQUESTED')",
    [order_id, user_id, reason]
  );

  res.json({ success: true });
});

module.exports = router;
