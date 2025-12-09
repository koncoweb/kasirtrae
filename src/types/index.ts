export interface Product {
  id: string;
  name: string;
  price: number;
  stock?: number;
  category?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Transaction {
  id: string;
  date: string; // ISO string
  items: CartItem[];
  total: number;
}
