import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { formatPrice } from "../lib/utils";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  LogIn,
} from "lucide-react";

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) navigate("/login");
    else navigate("/checkout");
  };

  /* ================= EMPTY CART ================= */
  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="mb-6 flex justify-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-300">
            <ShoppingBag size={48} />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-2">
          Giỏ hàng của bạn đang trống
        </h2>
        <p className="text-gray-500 mb-8">
          Hãy chọn một chiếc điện thoại thật xịn nhé!
        </p>

        <button
          onClick={() => navigate("/")}
          className="bg-red-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-red-700 transition"
        >
          Quay lại trang chủ
        </button>
      </div>
    );
  }

  /* ================= CART ================= */
  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      <Link
        to="/"
        className="flex items-center gap-2 text-gray-600 hover:text-red-600 mb-8"
      >
        <ArrowLeft size={16} />
        Mua thêm sản phẩm khác
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ================= ITEMS ================= */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl border p-4 flex gap-4"
            >
              {/* IMAGE */}
              <div className="w-24 h-24 bg-gray-50 rounded-lg p-2 border">
                <img
                  src={item.images?.[0] || "/no-image.png"}
                  alt={item.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* INFO */}
              <div className="flex-1">
                <Link
                  to={`/product/${item._id}`}
                  className="font-bold text-gray-800 hover:text-red-600 line-clamp-1"
                >
                  {item.name}
                </Link>

                <p className="text-red-600 font-bold mt-1">
                  {formatPrice(item.price)}
                </p>

                <div className="flex items-center justify-between mt-4">
                  {/* QUANTITY */}
                  <div className="flex items-center border rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item._id, -1)}
                      disabled={item.quantity <= 1}
                      className="p-2 hover:bg-gray-100 disabled:opacity-40"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="px-4 font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateQuantity(item._id, 1)}
                      className="p-2 hover:bg-gray-100"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* REMOVE */}
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-gray-400 hover:text-red-600"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= SUMMARY ================= */}
        <div className="lg:col-span-1">
          <div className="bg-white border rounded-2xl p-6 sticky top-28">
            <h3 className="font-bold text-xl mb-6">
              Thông tin đơn hàng
            </h3>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Tạm tính</span>
                <span>{formatPrice(total)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Vận chuyển</span>
                <span className="text-green-600">Miễn phí</span>
              </div>

              <div className="border-t pt-4 flex justify-between font-bold">
                <span>Tổng tiền</span>
                <span className="text-red-600 text-lg">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            {!user && (
              <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2 text-amber-700 text-xs">
                <LogIn size={16} />
                Vui lòng đăng nhập để đặt hàng
              </div>
            )}

            <button
              onClick={handleCheckout}
              className="w-full bg-red-600 text-white font-bold py-4 rounded-xl hover:bg-red-700 transition flex items-center justify-center gap-2"
            >
              {!user && <LogIn size={18} />}
              {user ? "TIẾN HÀNH ĐẶT HÀNG" : "ĐĂNG NHẬP ĐỂ MUA"}
            </button>

            <p className="text-center text-[10px] text-gray-400 mt-2">
              Thanh toán sau khi xác nhận đơn hàng
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
