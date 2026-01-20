import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        name: String,
        price: Number,
        quantity: Number,
        image: String,
      },
    ],

    totalPrice: {
      type: Number,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: ["COD", "QR_BANK"], // ✅ KHỚP BACKEND
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["PENDING", "PAID"], // ✅ KHỚP BACKEND
      default: "PENDING",
    },

    orderStatus: {
      type: String,
      enum: ["NEW", "CONFIRMED", "SHIPPING", "DONE", "CANCEL"],
      default: "NEW",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
