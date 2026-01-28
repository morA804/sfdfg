
import { AppState, UserRole, UserProfile, Service, Order, Transaction } from '../types';

const STORAGE_KEY = 'mora_ai_studio_db';

const INITIAL_SERVICES: Service[] = [
  { id: '1', seller_id: 's1', title: 'تصميم شعار احترافي باستخدام الذكاء الاصطناعي', description: 'سأقوم بإنشاء شعار فريد لعلامتك التجارية باستخدام أدوات التوليد المتقدمة.', price: 15, category: 'تصميم جرافيك', image_url: 'https://picsum.photos/seed/logo/400/300', rating: 4.8, sales_count: 124 },
  { id: '2', seller_id: 's2', title: 'فيديوهات تيك توك ترند بالذكاء الاصطناعي', description: 'فيديوهات عالية الجودة مدتها 8-10 ثوانٍ مصممة لزيادة التفاعل.', price: 50, category: 'إنتاج الفيديو', image_url: 'https://picsum.photos/seed/video/400/300', rating: 5.0, sales_count: 42 },
  { id: '3', seller_id: 's3', title: 'كتابة مقالات متوافقة مع SEO', description: 'سأكتب مقالات من 1000 كلمة تتصدر نتائج البحث في جوجل.', price: 25, category: 'كتابة وترجمة', image_url: 'https://picsum.photos/seed/writing/400/300', rating: 4.5, sales_count: 89 },
];

const INITIAL_USER: UserProfile = {
  id: 'u1',
  full_name: 'أحمد مصطفى',
  avatar_url: 'https://picsum.photos/seed/user/100/100',
  role: UserRole.BUYER,
  wallet_balance: 500,
  email: 'ahmed@mora.ai'
};

const getInitialData = (): AppState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  
  return {
    currentUser: INITIAL_USER,
    services: INITIAL_SERVICES,
    orders: [],
    transactions: [],
    notifications: []
  };
};

let state: AppState = getInitialData();

export const saveState = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const useStore = () => {
  return {
    state,
    setUser: (user: UserProfile | null) => { state.currentUser = user; saveState(); },
    addOrder: (order: Order) => { 
      state.orders.push(order); 
      if (state.currentUser) state.currentUser.wallet_balance -= order.total_price;
      saveState(); 
    },
    addService: (service: Service) => { state.services.push(service); saveState(); },
    addTransaction: (tx: Transaction) => { state.transactions.push(tx); saveState(); },
  };
};
