const express = require("express");
const router = express.Router();
const db = require("../db");

/**
 * ADD PRODUCT (ADMIN)
 */
router.post("/add-product", async (req, res) => {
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

    if (!name || !price || !stock) {
      return res.status(400).json({
        message: "Name, price and stock are required",
      });
    }

    const sql = `
      INSERT INTO products 
      (name, category_id, price, stock, description, image, product_type)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    await db.execute(sql, [
      name,
      category_id,
      price,
      stock,
      description,
      image,
      product_type,
    ]);

    res.json({ message: "Product added successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
