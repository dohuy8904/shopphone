import { useEffect, useState } from "react";

export default function OrderHistory() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("shopphone_token");

        if (!token) {
          throw new Error("No token found");
        }

        const res = await fetch(
          "http://localhost:3000/api/orders/my-orders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error("Unauthorized");
        }

        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error("FETCH ORDER ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <p>Đang tải đơn hàng...</p>;

  if (orders.length === 0) {
    return <p>Bạn chưa có đơn hàng nào</p>;
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order._id} className="border rounded-lg p-4">
          <p className="font-bold">
            Tổng tiền: {order.totalPrice.toLocaleString()}đ
          </p>
          <p>Thanh toán: {order.paymentMethod}</p>
          <p>Trạng thái: {order.orderStatus}</p>
          <p className="text-sm text-gray-500">
            Ngày mua: {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
