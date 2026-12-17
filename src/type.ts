export interface Product {
  id: number;
  sku: string;
  name: string;
  price: number;
  quantity?: number;
  description: string;
  category: string;
  brand: string;
  stockQuantity: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
}

export interface PaymentInfoData {
  address: string;
  cardNumber: number;
  expirationDate: number;
  cvv: number;
  nameOnCard: string;
}
