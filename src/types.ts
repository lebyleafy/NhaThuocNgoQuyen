// src/types.ts

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  inStock: boolean;
  discount?: number;
}

// Ensure this "export" is here!
export interface CartItem extends Product {
  quantity: number;
}