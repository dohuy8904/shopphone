import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../axios";
import { formatPrice } from "../lib/utils";
import { useCart } from "../contexts/CartContext";
import {
  Shield,
  Truck,
  RefreshCcw,
  Star,
  ShoppingCart,
  Heart,
} from "lucide-react";

/* ===== TYPE ===== */
type Product = {
  _id: string;
  name: string;
  brand: string;
  category?: string;
  price: number;
  originalPrice?: number;
  images: string[];
  specs?: Record<string, any>;
};

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  /* ===== FETCH PRODUCT ===== */
  useEffect(() => {
    if (!id) return;

    api
      .get(`/api/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="p-12 text-center font-bold">Đang tải sản phẩm...</div>;
  }

  if (!product) {
    return <div className="p-12 text-center">Product not found.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex gap-2">
        <span
          className="cursor-pointer hover:text-red-600"
          onClick={() => navigate("/")}
        >
          Trang chủ
        </span>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span className="text-gray-800 font-medium">{product.name}</span>
      </nav>

      <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* IMAGES */}
          <div>
            <div className="aspect-square rounded-2xl bg-gray-50 flex items-center justify-center p-8 border mb-6">
              <img
                src={product.images?.[0]}
                alt={product.name}
                className="max-h-full max-w-full object-contain hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {product.images?.map((img, i) => (
                <div
                  key={i}
                  className="aspect-square border rounded-lg bg-gray-50 p-2"
                >
                  <img
                    src={img}
                    alt="gallery"
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* DETAILS */}
          <div>
            <div className="flex justify-between items-start mb-2">
              <h1 className="text-3xl font-bold text-gray-800">
                {product.name}
              </h1>
              <button className="text-gray-400 hover:text-red-600">
                <Heart size={24} />
              </button>
            </div>

            <div className="flex text-yellow-400 mb-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={16} fill="currentColor" />
              ))}
            </div>

            <div className="bg-red-50 p-6 rounded-2xl border border-red-100 mb-8">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-4xl font-extrabold text-red-600">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <button
                onClick={() => {
                  addToCart(product);
                  navigate("/cart");
                }}
                className="w-full bg-red-600 text-white font-bold py-4 rounded-xl hover:bg-red-700"
              >
                MUA NGAY
              </button>

              <button
                onClick={() => addToCart(product)}
                className="mt-3 w-full border-2 border-red-600 text-red-600 font-bold py-3 rounded-xl flex justify-center gap-2"
              >
                <ShoppingCart size={20} /> THÊM GIỎ HÀNG
              </button>
            </div>

            <div className="space-y-3">
              <Info icon={<Shield />} text="Bảo hành chính hãng 12 tháng" />
              <Info icon={<RefreshCcw />} text="1 đổi 1 trong 30 ngày" />
              <Info icon={<Truck />} text="Giao hàng miễn phí toàn quốc" />
            </div>
          </div>
        </div>

        {/* SPECS */}
        {product.specs && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Thông số kỹ thuật</h2>
            <div className="overflow-hidden rounded-xl border">
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(product.specs).map(([k, v], i) => (
                    <tr key={k} className={i % 2 ? "bg-gray-50" : ""}>
                      <td className="px-6 py-4 font-bold uppercase text-gray-500 w-1/3">
                        {k}
                      </td>
                      <td className="px-6 py-4">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Info = ({ icon, text }: any) => (
  <div className="flex items-center gap-4 p-4 border rounded-xl">
    <div className="text-red-600">{icon}</div>
    <p className="font-bold text-sm">{text}</p>
  </div>
);

export default ProductDetail;
