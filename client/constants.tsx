
import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    _id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    price: 31990000,
    originalPrice: 34990000,
    image: 'https://picsum.photos/seed/iphone15/400/400',
    category: 'Apple',
    stock: 15,
    description: 'The ultimate iPhone with titanium design and A17 Pro chip.',
    specs: {
      ram: '8GB',
      rom: '256GB',
      chip: 'A17 Pro',
      camera: '48MP Main | 12MP Ultra Wide | 12MP Telephoto',
      battery: '4,422 mAh',
      screen: '6.7 inch OLED'
    }
  },
  {
    _id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    price: 28990000,
    originalPrice: 33990000,
    image: 'https://picsum.photos/seed/s24/400/400',
    category: 'Samsung',
    stock: 20,
    description: 'AI-powered flagship with Snapdragon 8 Gen 3.',
    specs: {
      ram: '12GB',
      rom: '256GB',
      chip: 'Snapdragon 8 Gen 3',
      camera: '200MP Main | 12MP Ultra Wide | 50MP Telephoto',
      battery: '5,000 mAh',
      screen: '6.8 inch AMOLED'
    }
  },
  {
    _id: '3',
    name: 'Xiaomi 14 Ultra',
    price: 25990000,
    image: 'https://picsum.photos/seed/xiaomi14/400/400',
    category: 'Xiaomi',
    stock: 10,
    description: 'Leica co-engineered optical system for professional photography.',
    specs: {
      ram: '16GB',
      rom: '512GB',
      chip: 'Snapdragon 8 Gen 3',
      camera: '50MP Quad Camera Setup',
      battery: '5,000 mAh',
      screen: '6.73 inch AMOLED'
    }
  },
  {
    _id: '4',
    name: 'Google Pixel 8 Pro',
    price: 21500000,
    image: 'https://picsum.photos/seed/pixel8/400/400',
    category: 'Google',
    stock: 8,
    description: 'The best Android experience with Google AI.',
    specs: {
      ram: '12GB',
      rom: '128GB',
      chip: 'Google Tensor G3',
      camera: '50MP Main | 48MP Ultra Wide | 48MP Telephoto',
      battery: '5,050 mAh',
      screen: '6.7 inch LTPO OLED'
    }
  }
];

export const CATEGORIES = ['Tất cả', 'Apple', 'Samsung', 'Xiaomi', 'Google', 'Oppo', 'Vivo'];
