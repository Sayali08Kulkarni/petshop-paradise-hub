const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const PORT = 5001;

/* ---------- MIDDLEWARE ---------- */
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use(express.json());

/* ---------- DATABASE POOL ---------- */
const db = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "",
  database: "barfpet",
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
});

const dbPromise = db.promise();

db.getConnection((err, conn) => {
  if (err) {
    console.error("❌ MySQL Error:", err);
  } else {
    console.log("✅ MySQL Connected");
    conn.release();
  }
});

/* ---------- HEALTH ---------- */
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Backend is healthy" });
});

/* ======================================================
   CART / CHECKOUT
====================================================== */
app.post("/api/cart/checkout", async (req, res) => {
  try {
    const { items, amount } = req.body;

    if (!items || items.length === 0 || !amount) {
      return res.status(400).json({
        success: false,
        message: "Invalid order data",
      });
    }

    /* 1️⃣ CREATE ORDER */
    const [orderResult] = await dbPromise.query(
      "INSERT INTO orders (total_price, status, created_at) VALUES (?, ?, NOW())",
      [amount, "PLACED"]
    );

    const orderId = orderResult.insertId;

    /* 2️⃣ ORDER ITEMS */
    for (const item of items) {
      await dbPromise.query(
        `INSERT INTO order_items 
         (order_id, product_id, quantity, price)
         VALUES (?, ?, ?, ?)`,
        [orderId, item.product_id, item.quantity, item.price]
      );
    }

    /* 3️⃣ ORDER TRACKING */
    await dbPromise.query(
      `INSERT INTO order_tracking 
       (order_id, status, description, created_at)
       VALUES (?, ?, ?, NOW())`,
      [orderId, "PLACED", "Order placed successfully"]
    );

    res.json({
      success: true,
      orderId,
    });
  } catch (error) {
    console.error("❌ Checkout Error:", error);
    res.status(500).json({
      success: false,
      message: "Checkout failed",
    });
  }
});

/* ======================================================
   ADMIN – ORDERS
====================================================== */

/* GET ALL ORDERS */
app.get("/api/admin/orders", async (req, res) => {
  try {
    const [orders] = await dbPromise.query(`
      SELECT id, total_price, status, created_at
      FROM orders
      ORDER BY created_at DESC
    `);

    res.json({ success: true, orders });
  } catch (error) {
    console.error("❌ Admin Orders Error:", error);
    res.status(500).json({ success: false });
  }
});

/* UPDATE ORDER STATUS + TRACKING */
app.post("/api/admin/orders/:orderId/status", async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status required",
      });
    }

    /* Update main order */
    await dbPromise.query(
      "UPDATE orders SET status = ? WHERE id = ?",
      [status, orderId]
    );

    /* Insert tracking */
    await dbPromise.query(
      `INSERT INTO order_tracking 
       (order_id, status, description, created_at)
       VALUES (?, ?, ?, NOW())`,
      [orderId, status, `Order marked as ${status}`]
    );

    res.json({ success: true });
  } catch (error) {
    console.error("❌ Update Status Error:", error);
    res.status(500).json({ success: false });
  }
});

/* GET ORDER TRACKING (ADMIN) */
app.get("/api/admin/orders/:orderId/tracking", async (req, res) => {
  try {
    const { orderId } = req.params;

    const [tracking] = await dbPromise.query(
      `SELECT status, description, created_at
       FROM order_tracking
       WHERE order_id = ?
       ORDER BY created_at ASC`,
      [orderId]
    );

    res.json({ success: true, tracking });
  } catch (error) {
    console.error("❌ Admin Tracking Error:", error);
    res.status(500).json({ success: false });
  }
});

/* ======================================================
   ADMIN – PRODUCTS
====================================================== */

/* ADD PRODUCT */
app.post("/api/admin/add-product", async (req, res) => {
  try {
    const {
      name,
      category_id,
      price,
      stock,
      description,
      image,
      product_type,
    } = req.body;

    if (!name || !price || stock == null) {
      return res.status(400).json({
        success: false,
        message: "Name, price and stock are required",
      });
    }

    await dbPromise.query(
      `INSERT INTO products
       (name, category_id, price, stock, description, image, product_type)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        category_id,
        price,
        stock,
        description || "",
        image || "",
        product_type || "",
      ]
    );

    res.json({
      success: true,
      message: "Product added successfully",
    });
  } catch (error) {
    console.error("❌ Add Product Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to add product",
    });
  }
});

/* GET ALL PRODUCTS (ADMIN) */
app.get("/api/admin/products", async (req, res) => {
  try {
    const [products] = await dbPromise.query(
      "SELECT * FROM products ORDER BY id DESC"
    );
    res.json({ success: true, products });
  } catch (error) {
    console.error("❌ Products Error:", error);
    res.status(500).json({ success: false });
  }
});

/* ---------- 404 ---------- */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

/* ---------- START SERVER ---------- */
app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
