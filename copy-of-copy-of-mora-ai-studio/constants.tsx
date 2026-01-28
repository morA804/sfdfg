
import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Wand2, 
  Wallet, 
  UserCircle, 
  Settings, 
  Bell, 
  MessageSquare, 
  ShieldCheck,
  Zap,
  Image as ImageIcon,
  Video,
  Type,
  Mic,
  PlusCircle,
  TrendingUp,
  History
} from 'lucide-react';

export const CATEGORIES = [
  "تصميم جرافيك",
  "فن الذكاء الاصطناعي",
  "إنتاج الفيديو",
  "تسويق رقمي",
  "كتابة وترجمة",
  "صوتيات وموسيقى",
  "برمجة وتكنولوجيا",
  "أعمال",
  "بيانات"
];

export const NAV_ITEMS = [
  { label: 'سوق الخدمات', icon: <ShoppingBag size={20} />, path: '/' },
  { label: 'استوديو الذكاء الاصطناعي', icon: <Wand2 size={20} />, path: '/ai-studio' },
  { label: 'لوحة التحكم', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
  { label: 'المحفظة', icon: <Wallet size={20} />, path: '/wallet' },
];

export const SELLER_NAV_ITEMS = [
  { label: 'خدماتي', icon: <ShoppingBag size={20} />, path: '/seller/services' },
  { label: 'إدارة الطلبات', icon: <Zap size={20} />, path: '/seller/orders' },
  { label: 'الأرباح', icon: <TrendingUp size={20} />, path: '/seller/earnings' },
];

export const ADMIN_NAV_ITEMS = [
  { label: 'إدارة المستخدمين', icon: <UserCircle size={20} />, path: '/admin/users' },
  { label: 'كل الطلبات', icon: <History size={20} />, path: '/admin/orders' },
  { label: 'المالية', icon: <ShieldCheck size={20} />, path: '/admin/financials' },
];

export const AI_TOOLS = [
  { id: 'image', label: 'مولد الصور', icon: <ImageIcon />, description: 'مرئيات واقعية بالذكاء الاصطناعي', model: 'gemini-2.5-flash-image' },
  { id: 'video', label: 'مولد الفيديو', icon: <Video />, description: 'فيديوهات سينمائية قصيرة', model: 'veo-3.1-fast-generate-preview' },
  { id: 'text', label: 'كاتب المحتوى', icon: <Type />, description: 'توليد نصوص إبداعية واحترافية', model: 'gemini-3-flash-preview' },
  { id: 'tts', label: 'التعليق الصوتي', icon: <Mic />, description: 'تحويل النص إلى صوت واقعي', model: 'gemini-2.5-flash-preview-tts' },
];
