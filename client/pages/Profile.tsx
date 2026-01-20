import { useState } from "react";
import OrderHistory from "./OrderHistory";
import { useAuth } from "../contexts/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [tab, setTab] = useState<"profile" | "orders">("profile");

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">👤 Tài khoản của tôi</h1>

      {/* TABS */}
      <div className="flex gap-6 border-b mb-6">
        <button
          onClick={() => setTab("profile")}
          className={`pb-2 ${
            tab === "profile"
              ? "border-b-2 border-red-500 font-semibold"
              : "text-gray-500"
          }`}
        >
          Thông tin cá nhân
        </button>

        <button
          onClick={() => setTab("orders")}
          className={`pb-2 ${
            tab === "orders"
              ? "border-b-2 border-red-500 font-semibold"
              : "text-gray-500"
          }`}
        >
          Lịch sử đơn hàng
        </button>
      </div>

      {/* CONTENT */}
      {tab === "profile" && (
        <div className="bg-white rounded-lg p-6 shadow">
          <p>
            <b>Họ tên:</b> {user.fullName}
          </p>
          <p>
            <b>Email:</b> {user.email}
          </p>
        </div>
      )}

      {tab === "orders" && <OrderHistory />}
    </div>
  );
}
