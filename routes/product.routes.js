import express from "express";
import mongoose from "mongoose";
import Product from "../models/Product.js";

const router = express.Router();

/**
 * 🔍 GET /api/products/search?q=iphone
 * Search toàn bộ sản phẩm
 */
router.get("/search", async (req, res) => {
  try {
    let { q } = req.query;

    if (!q || !q.trim()) {
      return res.json([]);
    }

    q = q.trim();

    const products = await Product.find({
      $or: [
        { name: { $regex: q, $options: "i" } },
        { brand: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
        { "specs.chip": { $regex: q, $options: "i" } },
        { "specs.screen": { $regex: q, $options: "i" } },
      ],
    })
      .limit(30)
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Search error" });
  }
});

/**
 * GET /api/products
 * Lấy danh sách sản phẩm
 */
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * POST /api/products
 */
router.post("/", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * POST /api/products/seed
 */
router.post("/seed", async (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({
        message: "Body phải là mảng sản phẩm",
      });
    }

    const products = await Product.insertMany(req.body);
    res.json({
      message: "Seed thành công 🚀",
      count: products.length,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/products/:id
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
