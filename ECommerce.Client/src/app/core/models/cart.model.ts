export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productImageUrl?: string;
  unitPrice: number;
  quantity: number;
  subTotal: number;
}

export interface Cart {
  id: number;
  userId: string;
  items: CartItem[];
  total: number;
  totalItems: number;
}