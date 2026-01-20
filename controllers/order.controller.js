import express from "express";
import Order from "../models/order.model.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

/* ================= CREATE ORDER ================= */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { items, totalPrice, paymentMethod } = req.body;

    console.log("BODY:", req.body);
    console.log("PAYMENT METHOD FROM FE:", paymentMethod);

    /* ================= FIX LOGIC PAYMENT (KHÔNG BAO GIỜ NGƯỢC) ================= */
    let finalPaymentMethod = "COD";
    let finalPaymentStatus = "PENDING";

    if (paymentMethod === "banking" || paymentMethod === "qr") {
      finalPaymentMethod = "QR_BANK";
      finalPaymentStatus = "PAID";
    }

    /* ================= CREATE ORDER ================= */
    const order = await Order.create({
      user: req.user._id,

      items: items.map((item) => ({
        product: item.product, // ObjectId product
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),

      totalPrice,
      paymentMethod: finalPaymentMethod,
      paymentStatus: finalPaymentStatus,
    });

    res.status(201).json({
      message: "Đặt hàng thành công",
      order,
    });
  } catch (err) {
    console.error("CREATE ORDER ERROR:", err);
    res.status(500).json({ message: "Không tạo được đơn hàng" });
  }
});

/* ================= GET MY ORDERS ================= */
router.get("/my-orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Không lấy được đơn hàng" });
  }
});

export default router;
