
const express = require('express');
const router = express.Router();
const razorpay = require('../config/razorpay');
const db = require('../config/db');

router.post('/process', async (req, res) => {
  const { payment_id, amount, order_id } = req.body;

  const refund = await razorpay.payments.refund(payment_id, { amount: amount * 100 });

  db.query(
    "INSERT INTO tbl_refunds (order_id, payment_id, refund_id, amount, status) VALUES (?, ?, ?, ?, 'INITIATED')",
    [order_id, payment_id, refund.id, amount]
  );

  res.json({ success: true, refund });
});

router.get('/:orderId', (req, res) => {
  db.query(
    "SELECT * FROM tbl_refunds WHERE order_id=?",
    [req.params.orderId],
    (err, rows) => res.json(rows)
  );
});

module.exports = router;
