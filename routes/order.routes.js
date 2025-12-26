
const express = require('express');
const router = express.Router();
const db = require('../config/db');
const mailer = require('../config/mail');

router.post('/confirm', (req, res) => {
  const { user_id, order_id, email } = req.body;

  db.query("INSERT INTO tbl_order_tracking (order_id, status) VALUES (?, 'PLACED')", [order_id]);
  db.query(
    "INSERT INTO tbl_notifications (user_id, order_id, message) VALUES (?, ?, ?)",
    [user_id, order_id, 'Your order has been placed successfully']
  );

  mailer.sendMail({
    to: email,
    subject: 'Order Confirmed',
    html: `<h3>Your order #${order_id} has been confirmed</h3>`
  });

  res.json({ success: true });
});

router.get('/:id/tracking', (req, res) => {
  db.query(
    "SELECT * FROM tbl_order_tracking WHERE order_id=? ORDER BY updated_at",
    [req.params.id],
    (err, rows) => res.json(rows)
  );
});

module.exports = router;
