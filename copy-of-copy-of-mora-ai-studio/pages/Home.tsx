
import React from 'react';
import { useStore } from '../services/store';
import { CATEGORIES } from '../constants';
import { Star, TrendingUp, CheckCircle2, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
  const { state } = useStore();
  const navigate = useNavigate();

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-indigo-600 rounded-[2rem] p-8 md:p-16 text-white shadow-2xl shadow-indigo-500/20">
        <div className="relative z-10 max-w-2xl text-right">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <TrendingUp size={16} className="text-indigo-300" />
            <span>أكثر من 10,000 مشروع تم إنجازه بالذكاء الاصطناعي</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            وظّف أفضل الخبراء <br /> المدعومين بـ <span className="text-indigo-300">الذكاء الاصطناعي</span>
          </h2>
          <p className="text-indigo-100 text-lg md:text-xl mb-10 max-w-lg">
            Mora AI Studio يربطك بمبدعين رقميين عالميين وأدوات ذكاء اصطناعي جاهزة للإنتاج لمشروعك القادم.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg">
              تصفح الخدمات
            </button>
            <button 
              onClick={() => navigate('/ai-studio')}
              className="px-8 py-4 bg-indigo-500 text-white font-bold rounded-xl hover:bg-indigo-400 transition-colors border border-indigo-400"
            >
              جرب أدوات الذكاء الاصطناعي
            </button>
          </div>
        </div>

        {/* Abstract Shapes */}
        <div className="absolute top-0 left-0 w-1/2 h-full hidden lg:block">
           <div className="absolute top-1/2 left-10 -translate-y-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
           <div className="absolute top-1/4 left-32 w-64 h-64 bg-indigo-400/20 rounded-full blur-2xl"></div>
           <img 
              src="https://picsum.photos/seed/ai-hero/800/800" 
              className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-auto opacity-40 mix-blend-overlay"
              alt="Hero graphic"
           />
        </div>
      </section>

      {/* Featured Categories */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">التصنيفات الشائعة</h3>
          <button className="text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-1 hover:underline">
            عرض الكل <ChevronLeft size={18} />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.slice(0, 5).map((cat, i) => (
            <div key={cat} className="group cursor-pointer bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-500 hover:shadow-xl transition-all">
              <div className="bg-slate-50 dark:bg-slate-800 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xl">{i + 1}</span>
              </div>
              <h4 className="font-bold text-slate-800 dark:text-white mb-1">{cat}</h4>
              <p className="text-xs text-slate-400">أكثر من 1.2 ألف خدمة</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section>
        <div className="flex items-center justify-between mb-8 text-right">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">أفضل الخدمات تقييماً</h3>
            <p className="text-slate-500 dark:text-slate-400">مختارة بعناية لضمان الجودة والسرعة.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {state.services.map((service) => (
            <div key={service.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-2xl transition-all group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={service.image_url} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur shadow-sm px-2 py-1 rounded-lg flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-white">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  {service.rating}
                </div>
              </div>
              <div className="p-5 text-right">
                <div className="flex items-center gap-2 mb-3 flex-row-reverse">
                  <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">بائع محترف • {service.category}</span>
                </div>
                <h4 className="font-bold text-slate-800 dark:text-white line-clamp-2 mb-4 h-12 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h4>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-xl font-bold text-indigo-600 dark:text-indigo-400">${service.price}</div>
                  <div className="text-xs text-slate-400">يبدأ من</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Badge Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 bg-slate-100 dark:bg-slate-900 rounded-3xl">
        <div className="flex items-start gap-4 text-right">
          <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm"><CheckCircle2 className="text-emerald-500" /></div>
          <div>
            <h5 className="font-bold text-slate-800 dark:text-white">مدفوعات آمنة</h5>
            <p className="text-sm text-slate-500 dark:text-slate-400">يتم الاحتفاظ بأموالك في ضمان حتى توافق على العمل.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 text-right">
          <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm"><CheckCircle2 className="text-emerald-500" /></div>
          <div>
            <h5 className="font-bold text-slate-800 dark:text-white">بائعون موثوقون</h5>
            <p className="text-sm text-slate-500 dark:text-slate-400">نقوم بفحص جميع البائعين المحترفين يدوياً لضمان الجودة.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 text-right">
          <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm"><CheckCircle2 className="text-emerald-500" /></div>
          <div>
            <h5 className="font-bold text-slate-800 dark:text-white">دعم 24/7</h5>
            <p className="text-sm text-slate-500 dark:text-slate-400">مساعدة مخصصة لأي نزاع أو مساعدة فنية.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
