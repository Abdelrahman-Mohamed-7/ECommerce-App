export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  stockQuantity: number;
  isActive: boolean;
  categoryId: number;
  categoryName?: string;
}

export interface CreateProduct {
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  stockQuantity: number;
  categoryId: number;
}
export interface UpdateProduct extends CreateProduct {
  isActive: boolean;
}