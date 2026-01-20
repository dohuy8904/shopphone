export interface Product {
  _id: string;
  name: string;
  brand: string;
  price: number;
  stock: number;
  images: string[];
  specs: {
    chip: string;
    ram: number;
    storage: number;
    battery: number;
    screen: string;
  };
}
