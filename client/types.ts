
export interface Product {
  _id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  stock: number;
  description: string;
  specs: {
    ram: string;
    rom: string;
    chip: string;
    camera: string;
    battery: string;
    screen: string;
  };
}

export interface User {
  _id: string;
  fullName: string;
  email: string;
  role: 'user' | 'admin';
  avatar?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum OrderStatus {
  PENDING = 'Chờ thanh toán',
  PAID = 'Đã thanh toán',
  SHIPPING = 'Đang giao hàng',
  CANCELLED = 'Đã hủy'
}

export interface Order {
  _id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: string;
  createdAt: string;
}

export interface DashboardStats {
  revenue: number;
  orderCount: number;
  productCount: number;
  userCount: number;
  recentSales: { date: string; amount: number }[];
}
