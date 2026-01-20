import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    brand: String,
    price: Number,
    originalPrice: Number,
    stock: Number,

    images: [String], // 👈 URL ảnh

    category: String,

    specs: {
      chip: String,
      ram: Number,
      storage: Number,
      battery: Number,
      screen: String,
      os: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
