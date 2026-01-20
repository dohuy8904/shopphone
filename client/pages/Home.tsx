import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../axios";
import { CATEGORIES } from "../constants";
import { formatPrice } from "../lib/utils";
import { useCart } from "../contexts/CartContext";
import BannerSection from "../components/BannerSection";

import { Zap, Smartphone, Cpu, Battery } from "lucide-react";

/* ===== TYPE PRODUCT ===== */
type Product = {
  _id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category?: string;
  specs?: {
    chip?: string;
    screen?: string;
    ram?: number;
    storage?: number;
    battery?: number;
  };
};

/* ===== PRODUCT CARD ===== */
const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md p-4 flex flex-col border group">
      <Link to={`/product/${product._id}`} className="block mb-4">
        <div className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center p-4">
          <img
            src={product.images?.[0] || "/no-image.png"}
            alt={product.name}
            className="object-contain max-h-full group-hover:scale-110 transition"
          />
        </div>

        <h3 className="font-bold text-sm md:text-base mt-3 line-clamp-2 min-h-[3rem]">
          {product.name}
        </h3>

        <div className="text-red-600 font-bold">
          {formatPrice(product.price)}
        </div>

        <div className="bg-gray-50 mt-2 rounded-lg p-2 text-[10px] grid grid-cols-2 gap-1 text-gray-500">
          <span className="flex gap-1"><Cpu size={10}/> {product.specs?.chip || "—"}</span>
          <span className="flex gap-1"><Smartphone size={10}/> {product.specs?.screen || "—"}</span>
          <span className="flex gap-1"><Zap size={10}/> {product.specs?.ram || "?"}GB</span>
          <span className="flex gap-1"><Battery size={10}/> {product.specs?.battery || "?"}mAh</span>
        </div>
      </Link>

      <button
        onClick={() => addToCart(product)}
        className="mt-auto bg-red-600 text-white py-2 rounded-lg text-xs font-bold hover:bg-red-700"
      >
        Mua ngay
      </button>
    </div>
  );
};

/* ===== HOME ===== */
export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [loading, setLoading] = useState(false);

  /* ===== FETCH PRODUCT ===== */
  useEffect(() => {
    setLoading(true);

    const fetch = async () => {
      try {
        const res = keyword.trim()
          ? await api.get("/api/products/search", {
              params: { q: keyword },
            })
          : await api.get("/api/products");

        setProducts(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [keyword]);

  const filteredProducts =
    selectedCategory === "Tất cả"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <>
      <BannerSection />

      

      <div className="container mx-auto px-4 py-8">
        {/* CATEGORY */}
        <div className="flex gap-4 mb-10 overflow-x-auto">
          {["Tất cả", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold ${
                selectedCategory === cat
                  ? "bg-red-600 text-white"
                  : "bg-white border text-gray-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PRODUCT LIST */}
        {loading ? (
          <div className="text-center py-20 font-bold">Đang tải...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            Không tìm thấy sản phẩm
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredProducts.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
