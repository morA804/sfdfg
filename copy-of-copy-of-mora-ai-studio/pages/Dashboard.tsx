
import React from 'react';
import { useStore } from '../services/store';
import { Clock, CheckCircle2, Package, MoreHorizontal, ArrowUpLeft } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { state } = useStore();

  const stats = [
    { label: 'طلبات نشطة', value: state.orders.filter(o => o.status !== 'completed').length, icon: <Package className="text-indigo-600" />, color: 'bg-indigo-50 dark:bg-indigo-900/30' },
    { label: 'طلبات مكتملة', value: state.orders.filter(o => o.status === 'completed').length, icon: <CheckCircle2 className="text-emerald-600" />, color: 'bg-emerald-50 dark:bg-emerald-900/30' },
    { label: 'في انتظار الدفع', value: 0, icon: <Clock className="text-amber-600" />, color: 'bg-amber-50 dark:bg-amber-900/30' },
  ];

  return (
    <div className="space-y-8 text-right">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">لوحة تحكم المشتري</h2>
        <p className="text-slate-500 dark:text-slate-400">أهلاً بك مجدداً، أحمد! إليك ملخص لنشاطاتك الأخيرة.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-row-reverse items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</h3>
            </div>
            <div className={`p-4 rounded-2xl ${stat.color}`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-row-reverse items-center justify-between">
          <h4 className="font-bold text-slate-800 dark:text-white">الطلبات الأخيرة</h4>
          <button className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">عرض الكل</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <th className="px-6 py-4">الخدمة</th>
                <th className="px-6 py-4 text-center">الحالة</th>
                <th className="px-6 py-4">السعر</th>
                <th className="px-6 py-4">التاريخ</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {state.orders.length > 0 ? (
                state.orders.map((order) => {
                  const service = state.services.find(s => s.id === order.service_id);
                  return (
                    <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3 flex-row-reverse">
                          <img src={service?.image_url} className="w-10 h-10 rounded-lg object-cover" alt="" />
                          <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white line-clamp-1">{service?.title}</p>
                            <p className="text-xs text-slate-500">رقم الطلب: #{order.id.slice(0, 8)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide
                          ${order.status === 'completed' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 
                            order.status === 'pending' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'}
                        `}>
                          {order.status === 'completed' ? 'مكتمل' : order.status === 'pending' ? 'قيد الانتظار' : 'قيد التنفيذ'}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-800 dark:text-white">${order.total_price}</td>
                      <td className="px-6 py-4 text-xs text-slate-400">{new Date(order.created_at).toLocaleDateString('ar-EG')}</td>
                      <td className="px-6 py-4 text-left">
                        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                          <MoreHorizontal size={18} className="text-slate-400" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="max-w-xs mx-auto space-y-4">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-300">
                        <Package size={32} />
                      </div>
                      <p className="font-bold text-slate-800 dark:text-white">لا يوجد طلبات حالياً</p>
                      <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-colors">ابدأ استكشاف الخدمات</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Seller Promotion Card */}
      <div className="bg-gradient-to-l from-indigo-600 to-violet-700 rounded-3xl p-8 text-white relative overflow-hidden group">
        <div className="relative z-10">
          <h4 className="text-2xl font-bold mb-2">كن بائعاً محترفاً</h4>
          <p className="text-indigo-100 max-w-md mb-6">ابدأ في بيع مهاراتك في الذكاء الاصطناعي على Mora AI Studio. انضم إلى آلاف المبدعين واربح المزيد.</p>
          <button className="flex items-center gap-2 bg-white text-indigo-700 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
            سجل كبائع الآن <ArrowUpLeft size={18} />
          </button>
        </div>
        <div className="absolute top-0 left-0 w-1/3 h-full opacity-20 transform -translate-x-1/4 translate-y-1/4">
          <Package size={200} className="-rotate-12" />
        </div>
      </div>
    </div>
  );
};
