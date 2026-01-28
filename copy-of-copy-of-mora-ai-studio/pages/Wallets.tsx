
import React, { useState } from 'react';
import { useStore } from '../services/store';
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, ShieldCheck, Landmark, CheckCircle2 } from 'lucide-react';

export const Wallets: React.FC = () => {
  const { state, addTransaction } = useStore();
  const [amount, setAmount] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleDeposit = () => {
    const numAmount = parseFloat(amount);
    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      alert("يرجى إدخال مبلغ صحيح");
      return;
    }
    
    const tx = {
      id: Math.random().toString(36).slice(2, 11).toUpperCase(),
      user_id: state.currentUser?.id || '',
      amount: numAmount,
      type: 'deposit' as const,
      status: 'approved' as const,
      method: 'instapay' as const,
      created_at: new Date().toISOString()
    };
    
    addTransaction(tx);
    if (state.currentUser) {
      state.currentUser.wallet_balance += tx.amount;
    }
    
    setAmount('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 text-right pb-10">
      <div className="flex flex-row-reverse items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">المحفظة المالية</h2>
          <p className="text-slate-500 dark:text-slate-400">إدارة رصيدك والعمليات المالية بكل أمان.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg transition-all hover:scale-105 active:scale-95">
          <Landmark size={18} /> سحب الأرباح
        </button>
      </div>

      {showSuccess && (
        <div className="bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 p-4 rounded-2xl flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400 font-bold">
            <CheckCircle2 size={24} />
            <span>تمت إضافة المبلغ إلى محفظتك بنجاح!</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-slate-900 dark:bg-indigo-950 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl border border-white/5">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-12 opacity-80 flex-row-reverse">
              <ShieldCheck size={16} className="text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-widest">نظام حماية Escrow مفعل</span>
            </div>
            <p className="text-indigo-300 font-medium mb-2">الرصيد الكلي المتاح</p>
            <h3 className="text-6xl font-black mb-12 tabular-nums">
              <span className="text-3xl font-normal ml-1">$</span>
              {state.currentUser?.wallet_balance?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </h3>
            
            <div className="flex gap-4">
              <div className="flex-1 p-4 bg-white/10 backdrop-blur rounded-2xl">
                <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 mb-1">المصروفات</p>
                <p className="text-xl font-bold">$1,240.00</p>
              </div>
              <div className="flex-1 p-4 bg-white/10 backdrop-blur rounded-2xl">
                <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 mb-1">العائدات</p>
                <p className="text-xl font-bold">$0.00</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-500 rounded-full blur-[120px] opacity-30"></div>
          <div className="absolute top-10 left-10 opacity-5">
            <Wallet size={160} />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-xl">
          <h4 className="font-bold text-slate-800 dark:text-white mb-6 flex flex-row-reverse items-center gap-2">
            <Plus size={20} className="text-indigo-600 dark:text-indigo-400" /> شحن الرصيد
          </h4>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">أدخل المبلغ (USD)</label>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00" 
                className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold text-2xl text-center dark:text-white transition-all"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[25, 50, 100, 500].map(val => (
                <button 
                  key={val} 
                  onClick={() => setAmount(val.toString())}
                  className="py-3 bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-200 transition-all"
                >
                  +${val}
                </button>
              ))}
            </div>
            <button 
              onClick={handleDeposit}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
            >
              شحن المحفظة الآن
            </button>
            <p className="text-[9px] text-center text-slate-400 leading-relaxed">
              يدعم فودافون كاش، إنستا باي، وجميع المحافظ البنكية في مصر والخليج.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-row-reverse items-center justify-between">
          <h4 className="font-bold text-slate-800 dark:text-white">سجل العمليات المالية</h4>
          <button className="text-xs font-bold text-indigo-500 hover:underline">تحميل الكشف</button>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {state.transactions.length > 0 ? (
            state.transactions.slice().reverse().map(tx => (
              <div key={tx.id} className="p-5 px-6 flex flex-row-reverse items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="flex flex-row-reverse items-center gap-4">
                  <div className={`p-3 rounded-xl ${tx.type === 'deposit' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600' : 'bg-red-50 dark:bg-red-900/30 text-red-600'}`}>
                    {tx.type === 'deposit' ? <Plus size={20} /> : <ArrowUpRight size={20} />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">إيداع رصيد خارجي</p>
                    <p className="text-[10px] text-slate-500 font-medium">الرقم المرجعي: #{tx.id} • {new Date(tx.created_at).toLocaleString('ar-EG')}</p>
                  </div>
                </div>
                <div className="text-left">
                  <p className={`text-lg font-black ${tx.type === 'deposit' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </p>
                  <p className="text-[9px] font-black text-emerald-500 uppercase tracking-tighter">مكتمل ومؤكد</p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-16 text-center">
              <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet className="text-slate-300" size={40} />
              </div>
              <p className="text-slate-400 font-medium">لا توجد حركات مالية مسجلة حالياً</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
