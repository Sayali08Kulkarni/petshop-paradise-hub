const express = require("express");
const router = express.Router();
const pool = require("../db");

/**
 * POST /api/cart/checkout
 */
router.post("/checkout", async (req, res) => {
  try {
    const {
      user_id,
      items,
      amount,
      customer_name,
      customer_email,
      customer_phone,
      shipping_address,
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // 1️⃣ Create order
    const [orderResult] = await pool.query(
      `INSERT INTO orders 
      (user_id, total_price, status, created_at)
      VALUES (?, ?, 'PENDING', NOW())`,
      [user_id, amount]
    );

    const orderId = orderResult.insertId;

    // 2️⃣ Insert order items
    for (const item of items) {
      await pool.query(
        `INSERT INTO order_items 
        (order_id, product_id, quantity, price)
        VALUES (?, ?, ?, ?)`,
        [orderId, item.id, item.quantity, item.price]
      );
    }

    // 3️⃣ Save payment placeholder
    await pool.query(
      `INSERT INTO payments 
      (order_id, user_id, payment_method, amount, status, created_at)
      VALUES (?, ?, 'COD', ?, 'PENDING', NOW())`,
      [orderId, user_id, amount]
    );

    res.json({
      success: true,
      message: "Order placed successfully",
      orderId,
    });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({
      success: false,
      message: "Checkout failed",
    });
  }
});

module.exports = router;
