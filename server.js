import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import productRoutes from "./routes/product.routes.js";
import authRoutes from "./routes/auth.routes.js";
import bannerRoutes from "./routes/banner.route.js";
import chatRoutes from "./routes/chat.routes.js"; // ✅ THÊM
import orderRoutes from "./routes/order.routes.js";
import adminOrderRoutes from "./routes/admin.order.routes.js";

dotenv.config();

const app = express();

/* ===================== CONFIG ===================== */
const PORT = process.env.PORT || 3000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

/* ===================== MIDDLEWARE ===================== */
app.use(express.json());
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

/* ===================== ROUTES ===================== */
app.get("/", (req, res) => {
  res.json({ message: "🚀 ShopPhone API running" });
});

app.use("/api/banners", bannerRoutes);
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes); // ✅ CHAT API
app.use("/api/orders", orderRoutes);
app.use("/api/admin/orders", adminOrderRoutes);

/* ===================== ERROR HANDLER ===================== */
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.message);
  res.status(500).json({ message: "Server error" });
});

/* ===================== DATABASE ===================== */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB error:", err.message);
    process.exit(1);
  });

/* ===================== START SERVER ===================== */
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
