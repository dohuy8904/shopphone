import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  LogOut,
  Phone,
  ShieldCheck,
  MapPin,
} from "lucide-react";

import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { formatPrice } from "../lib/utils";
import SearchBar from "./SearchBar";

/* ================= HEADER ================= */
const Header: React.FC = () => {
  const { user, isAdmin, logout } = useAuth();
  const { cart, total } = useCart();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-red-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        {/* ===== TOP BAR ===== */}
        <div className="hidden md:flex justify-between items-center h-8 text-xs border-b border-red-500">
          <div className="flex gap-4">
            <span className="flex items-center gap-1">
              <Phone size={12} /> Hotline: 1800.2097
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={12} /> Tìm cửa hàng
            </span>
          </div>
          <span className="flex items-center gap-1">
            <ShieldCheck size={12} /> Tra cứu bảo hành
          </span>
        </div>

        {/* ===== MAIN NAV ===== */}
        <div className="flex items-center h-[72px] gap-6">
          {/* LOGO */}
          <Link
            to="/"
            className="text-2xl font-extrabold italic tracking-tight whitespace-nowrap"
          >
            ShopPhone
          </Link>

          {/* SEARCH */}
          <div className="flex-1 max-w-[600px] relative z-50">
            <SearchBar />
          </div>

          {/* RIGHT */}
          <nav className="flex items-center gap-6 whitespace-nowrap">
            {isAdmin && (
              <Link
                to="/admin"
                className="text-sm font-semibold hover:text-gray-200"
              >
                Quản trị
              </Link>
            )}

            {/* CART */}
            <Link to="/cart" className="relative flex items-center gap-2">
              <ShoppingCart size={22} />
              <div className="hidden lg:block text-xs leading-tight">
                <p>Giỏ hàng</p>
                <p className="font-bold">{formatPrice(total)}</p>
              </div>

              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </Link>

            {/* AUTH */}
            {user ? (
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => navigate("/profile")}
                >
                  <img
                    src={user.avatar}
                    alt="avatar"
                    className="w-8 h-8 rounded-full bg-white p-0.5"
                  />
                  <span className="hidden lg:inline text-sm font-semibold">
                    {user.fullName.split(" ")[0]}
                  </span>
                </div>
                <button onClick={logout} className="hover:text-gray-200">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 border border-white px-4 py-2 rounded-lg hover:bg-white hover:text-red-600 transition"
              >
                <User size={18} />
                <span className="hidden lg:inline font-bold text-sm">
                  Đăng nhập
                </span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

/* ================= FOOTER ================= */
const Footer: React.FC = () => (
  <footer className="bg-white border-t mt-12">
    <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-600">
      <div>
        <h3 className="font-bold text-lg mb-3">Tổng đài hỗ trợ</h3>
        <p>Gọi mua: 1800.2097</p>
        <p>Khiếu nại: 1800.2063</p>
        <p>Bảo hành: 1800.2064</p>
      </div>
      <div>
        <h3 className="font-bold text-lg mb-3">Thông tin</h3>
        <p>Mua hàng online</p>
        <p>Trả góp</p>
        <p>Bảo hành</p>
      </div>
      <div>
        <h3 className="font-bold text-lg mb-3">Dịch vụ</h3>
        <p>Doanh nghiệp</p>
        <p>Ưu đãi</p>
      </div>
      <div>
        <h3 className="font-bold text-lg mb-3">ShopPhone</h3>
        <p>Bán lẻ điện thoại chính hãng</p>
        <p>© 2024 ShopPhone</p>
      </div>
    </div>
  </footer>
);

/* ================= LAYOUT ================= */
export const Layout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-gray-50">{children}</main>
      <Footer />
    </div>
  );
};
