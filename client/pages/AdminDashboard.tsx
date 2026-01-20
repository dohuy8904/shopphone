
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, Package, ShoppingBag, DollarSign, ArrowUpRight, Plus, Search, MoreHorizontal } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { formatPrice } from '../lib/utils';

const DATA = [
  { name: 'T2', sales: 4000, profit: 2400 },
  { name: 'T3', sales: 3000, profit: 1398 },
  { name: 'T4', sales: 2000, profit: 9800 },
  { name: 'T5', sales: 2780, profit: 3908 },
  { name: 'T6', sales: 1890, profit: 4800 },
  { name: 'T7', sales: 2390, profit: 3800 },
  { name: 'CN', sales: 3490, profit: 4300 },
];

const StatCard: React.FC<{ title: string; value: string; trend: string; icon: React.ReactNode; color: string }> = ({ title, value, trend, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl border shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
        {icon}
      </div>
      <div className="flex items-center gap-1 text-green-500 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">
        <ArrowUpRight size={14} /> {trend}
      </div>
    </div>
    <p className="text-sm font-medium text-gray-500">{title}</p>
    <p className="text-2xl font-bold text-gray-800">{value}</p>
  </div>
);

const AdminDashboard: React.FC = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  if (!isAdmin) {
    return <div className="p-12 text-center text-red-600 font-bold">Access Denied. Admins Only.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Bảng điều khiển</h1>
          <p className="text-gray-500">Thống kê hoạt động kinh doanh của hệ thống ShopPhone.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 border px-4 py-2 rounded-xl hover:bg-gray-50 text-sm font-bold">Xuất báo cáo</button>
          <button className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700 text-sm font-bold">
            <Plus size={18} /> Thêm sản phẩm
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Tổng doanh thu" value="456.9M" trend="+12.5%" icon={<DollarSign/>} color="bg-blue-500" />
        <StatCard title="Đơn hàng" value="1,234" trend="+8.2%" icon={<ShoppingBag/>} color="bg-red-500" />
        <StatCard title="Người dùng mới" value="48" trend="+15.1%" icon={<Users/>} color="bg-purple-500" />
        <StatCard title="Sản phẩm" value="156" trend="+2.4%" icon={<Package/>} color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border shadow-sm">
          <h3 className="font-bold text-lg mb-6">Biểu đồ doanh thu tuần</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="sales" fill="#dc2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <h3 className="font-bold text-lg mb-6">Lợi nhuận gộp</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="profit" stroke="#2563eb" strokeWidth={3} dot={{r: 4, fill: '#2563eb'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <h3 className="font-bold text-lg">Quản lý sản phẩm</h3>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input type="text" placeholder="Tìm kiếm sản phẩm..." className="pl-9 pr-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-red-500 w-64" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold tracking-wider">
                <th className="px-6 py-4">Tên sản phẩm</th>
                <th className="px-6 py-4">Danh mục</th>
                <th className="px-6 py-4">Giá bán</th>
                <th className="px-6 py-4">Tồn kho</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {MOCK_PRODUCTS.map(product => (
                <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img src={product.image} className="w-10 h-10 object-contain bg-gray-50 p-1 rounded border" />
                    <span className="font-bold text-gray-800">{product.name}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{product.category}</td>
                  <td className="px-6 py-4 font-bold">{formatPrice(product.price)}</td>
                  <td className="px-6 py-4">{product.stock} máy</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {product.stock > 0 ? 'CÒN HÀNG' : 'HẾT HÀNG'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={20}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-gray-50 border-t flex justify-center">
           <button className="text-sm font-bold text-red-600 hover:underline">Xem tất cả sản phẩm</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
