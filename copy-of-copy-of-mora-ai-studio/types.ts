
export enum UserRole {
  BUYER = 'buyer',
  SELLER = 'seller',
  ADMIN = 'admin'
}

export interface UserProfile {
  id: string;
  full_name: string;
  avatar_url: string;
  role: UserRole;
  wallet_balance: number;
  email: string;
}

export interface Service {
  id: string;
  seller_id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  rating: number;
  sales_count: number;
}

export interface Order {
  id: string;
  buyer_id: string;
  seller_id: string;
  service_id: string;
  status: 'pending' | 'in_progress' | 'delivered' | 'completed' | 'cancelled';
  total_price: number;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  type: 'deposit' | 'withdrawal' | 'payment' | 'earning';
  status: 'pending' | 'approved' | 'rejected';
  method: 'vodafone_cash' | 'instapay' | 'wallet';
  created_at: string;
}

export interface AIRequest {
  id: string;
  user_id: string;
  type: 'image' | 'video' | 'text' | 'logo' | 'tts' | 'enhancement';
  prompt: string;
  result_url?: string;
  status: 'processing' | 'completed' | 'failed';
}

export type AppState = {
  currentUser: UserProfile | null;
  services: Service[];
  orders: Order[];
  transactions: Transaction[];
  notifications: any[];
};
