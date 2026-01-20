import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Mail, Lock, Eye, EyeOff, Smartphone } from "lucide-react";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login, user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // ✅ GỌI AUTH CONTEXT (KHÔNG GỌI API Ở ĐÂY)
      await login(email, password);

      // ✅ điều hướng sau khi login thành công
      if (user?.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error: any) {
      console.error("LOGIN ERROR:", error);
      alert(error.response?.data?.message || "Sai email hoặc mật khẩu");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 text-red-600 rounded-2xl mb-4">
              <Smartphone size={32} />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Chào mừng trở lại!
            </h1>
            <p className="text-gray-500 mt-2">
              Đăng nhập để nhận ưu đãi từ ShopPhone
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">
                Email của bạn
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border rounded-xl py-3 pl-10 pr-4 bg-gray-50 focus:ring-1 focus:ring-red-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">
                Mật khẩu
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border rounded-xl py-3 pl-10 pr-10 bg-gray-50 focus:ring-1 focus:ring-red-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white font-bold py-4 rounded-2xl hover:bg-red-700"
            >
              ĐĂNG NHẬP NGAY
            </button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-gray-500">Bạn chưa có tài khoản?</span>{" "}
            <Link to="/register" className="text-red-600 font-bold">
              Tạo tài khoản mới
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
