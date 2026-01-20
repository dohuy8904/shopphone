import Product from "../models/Product.js";

export const chatHandler = async (req, res) => {
  try {
    const { message } = req.body;

    let minPrice = 0;
    let maxPrice = 100_000_000;
    let brand = null;

    const text = message.toLowerCase();

    /* ======================
       1️⃣ XỬ LÝ GIÁ TIỀN
    ====================== */

    // vd: "15 triệu"
    const priceMatch = text.match(/(\d+)\s*triệu/);
    if (priceMatch) {
      const price = Number(priceMatch[1]) * 1_000_000;
      minPrice = price - 2_000_000;
      maxPrice = price;
    }

    // vd: "dưới 10 triệu"
    const underMatch = text.match(/dưới\s*(\d+)\s*triệu/);
    if (underMatch) {
      maxPrice = Number(underMatch[1]) * 1_000_000;
    }

    // vd: "từ 10 đến 15 triệu"
    const rangeMatch = text.match(/(\d+)\s*đến\s*(\d+)\s*triệu/);
    if (rangeMatch) {
      minPrice = Number(rangeMatch[1]) * 1_000_000;
      maxPrice = Number(rangeMatch[2]) * 1_000_000;
    }

    /* ======================
       2️⃣ XỬ LÝ HÃNG
    ====================== */

    if (text.includes("iphone") || text.includes("ios")) {
      brand = "Apple";
    }
    if (text.includes("samsung")) {
      brand = "Samsung";
    }
    if (text.includes("xiaomi")) {
      brand = "Xiaomi";
    }
    if (text.includes("oppo")) {
      brand = "Oppo";
    }

    /* ======================
       3️⃣ QUERY DATABASE
    ====================== */

    const query = {
      price: { $gte: minPrice, $lte: maxPrice },
    };

    if (brand) {
      query.brand = brand;
    }

    const products = await Product.find(query)
      .sort({ price: -1 })
      .limit(5);

    /* ======================
       4️⃣ TRẢ KẾT QUẢ
    ====================== */

    if (products.length === 0) {
      return res.json({
        answer: "😢 Không tìm thấy sản phẩm phù hợp.",
        products: [],
      });
    }

    res.json({
      answer: "🤖 ShopPhone gợi ý cho bạn:",
      products,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ answer: "Lỗi server" });
  }
};
