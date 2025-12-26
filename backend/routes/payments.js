
const express = require("express");
const Stripe = require("stripe");
const pool = require("../db");
const { auth } = require("../middleware/auth");
const router = express.Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

router.post("/intent", auth, async (req, res) => {
  const intent = await stripe.paymentIntents.create({
    amount: Math.round(req.body.amount * 100),
    currency: "inr",
  });
  res.json(intent);
});

router.post("/confirm", auth, async (req, res) => {
  const { order_id, transaction_id, amount } = req.body;
  await pool.query(
    "INSERT INTO payments (order_id,user_id,payment_method,amount,status,transaction_id,created_at) VALUES (?,?, 'stripe', ?, 'PAID', ?, NOW())",
    [order_id, req.user.id, amount, transaction_id]
  );
  res.json({ success: true });
});

module.exports = router;
