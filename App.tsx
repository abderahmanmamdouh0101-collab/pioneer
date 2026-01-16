
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { SalesRep, MarketingCampaign, Financials, ViewType } from './types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell
} from 'recharts';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewType>('OVERVIEW');
  const [sales, setSales] = useState<SalesRep[]>([]);
  const [marketing, setMarketing] = useState<MarketingCampaign[]>([]);
  const [finance, setFinance] = useState<Financials | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('./data.json')
      .then(response => response.json())
      .then(data => {
        setSales(data.sales);
        setMarketing(data.marketing);
        setFinance(data.finance);
        setLoading(false);
      })
      .catch(err => {
        console.error("خطأ في قراءة ملف البيانات:", err);
        setLoading(false);
      });
  }, []);

  if (loading || !finance) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <p className="text-xl font-bold animate-pulse">جاري تحميل بيانات Pioneer...</p>
      </div>
    );
  }

  const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  const totalExternal = finance.externalCollections.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  const totalLiquidity = finance.cashInHand + totalExternal;
  const totalExpenses = finance.expenses.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  const totalPayroll = sales.reduce((acc, s) => acc + (s.baseSalary + s.earnedCommission), 0);

  const renderOverview = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <section className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative border border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-500 rounded-full animate-ping"></span>
              نبض العمل اليومي
            </h3>
            <p className="text-slate-400 text-xs mt-1">بيانات مستخرجة من ملف الإكسيل</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'مكالمات اليوم', value: sales.reduce((a,c)=>a+c.calls,0), icon: '📞', color: 'text-blue-400', bg: 'bg-blue-400/10' },
            { label: 'ريكوستات اليوم', value: sales.reduce((a,c)=>a+c.requests,0), icon: '📥', color: 'text-purple-400', bg: 'bg-purple-400/10' },
            { label: 'إجمالي الليدز', value: marketing.reduce((a,c)=>a+c.todayLeads,0), icon: '🚀', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
            { label: 'ميتنج اليوم', value: sales.reduce((a,c)=>a+c.meetings,0), icon: '🤝', color: 'text-orange-400', bg: 'bg-orange-400/10' },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-6 rounded-3xl bg-slate-800/30 border border-slate-700/50">
              <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center text-2xl mb-4`}>{stat.icon}</div>
              <p className="text-slate-400 text-[10px] font-bold uppercase mb-1">{stat.label}</p>
              <h4 className="text-3xl font-black">{stat.value}</h4>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'إجمالي المبيعات', value: `${(sales.reduce((a,c)=>a+c.revenue,0)/1000000).toFixed(1)}M`, icon: '💰', color: 'bg-green-100 text-green-700' },
          { label: 'السيولة الكلية', value: `${(totalLiquidity/1000000).toFixed(1)}M`, icon: '🏦', color: 'bg-blue-100 text-blue-700' },
          { label: 'المصاريف التشغيلية', value: `${(totalExpenses/1000).toFixed(1)}K`, icon: '📉', color: 'bg-rose-100 text-rose-700' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-7 rounded-[2rem] shadow-sm flex items-center justify-between border border-slate-100">
            <div><p className="text-slate-400 text-[10px] font-black mb-1 uppercase tracking-wider">{stat.label}</p><h3 className="text-3xl font-black text-slate-900">{stat.value}</h3></div>
            <div className={`${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner`}>{stat.icon}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 h-80">
          <h3 className="text-lg font-bold text-slate-800 mb-6 italic">تحليل نشاط السيلز</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sales}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{fontSize: 11}} />
              <YAxis tick={{fontSize: 11}} />
              <Tooltip cursor={{fill: '#f8fafc'}} />
              <Bar dataKey="calls" fill="#0ea5e9" name="المكالمات" radius={[4, 4, 0, 0]} />
              <Bar dataKey="requests" fill="#8b5cf6" name="الريكوستات" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 h-80">
          <h3 className="text-lg font-bold text-slate-800 mb-6 italic">هيكل المصاريف</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={finance.expenses} dataKey="amount" nameKey="category" cx="50%" cy="50%" outerRadius={85} innerRadius={60} paddingAngle={5}>
                {finance.expenses.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderSales = () => (
    <div className="bg-white rounded-[2rem] shadow-sm overflow-hidden border border-slate-100 animate-in slide-in-from-bottom-4">
      <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-800">الأداء اليومي لفريق المبيعات</h3>
        <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-xl">💼</div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-slate-50/80 text-slate-500 text-[10px] font-black uppercase tracking-widest">
              <th className="p-6">الاسم</th><th className="p-6">الحضور</th><th className="p-6 text-center">المكالمات</th><th className="p-6 text-center">الريكوستات</th><th className="p-6">المشروب</th><th className="p-6">الإيراد</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sales.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-6 font-bold text-slate-800">{s.name}</td>
                <td className="p-6"><span className="px-3 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-bold">{s.checkInTime}</span></td>
                <td className="p-6 text-center font-bold text-slate-700">{s.calls}</td>
                <td className="p-6 text-center font-black text-blue-600">{s.requests}</td>
                <td className="p-6 text-slate-500 italic text-xs">{s.dailyDrink}</td>
                <td className="p-6 font-black text-slate-900">{s.revenue.toLocaleString()} ج.م</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderUpdate = () => (
    <div className="bg-white p-12 rounded-[2.5rem] border border-slate-100 shadow-sm text-center space-y-6">
      <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center text-4xl mx-auto">📊</div>
      <h3 className="text-2xl font-black text-slate-800">تحديث البيانات عبر الإكسيل</h3>
      <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
        لتعديل البيانات، يرجى فتح ملف <span className="font-bold text-slate-900">pioneer_data.xlsx</span> المرفق في مجلد البرنامج، قم بتعديل الأرقام وحفظ الملف، ثم قم بتشغيل أداة التحديث المرفقة.
      </p>
      <div className="pt-6">
        <button onClick={() => window.location.reload()} className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-xl">تنشيط البيانات الجديدة 🔄</button>
      </div>
    </div>
  );

  const getContent = () => {
    switch (currentView) {
      case 'SALES': return renderSales();
      case 'MARKETING': return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4">
          <div className="flex justify-between items-center px-4">
             <h3 className="text-2xl font-black text-slate-800">تحليل الحملات الإعلانية</h3>
             <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-2xl text-xs font-black">إجمالي الليدز: {marketing.reduce((a,c) => a + c.totalLeads, 0)}</div>
          </div>
          {marketing.map(cam => {
            const cpl = (cam.totalSpend / (cam.totalLeads || 1)).toFixed(0);
            const qCpl = (cam.totalSpend / (cam.totalQualifiedLeads || 1)).toFixed(0);
            return (
              <div key={cam.id} className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-8 bg-slate-900 text-white flex justify-between items-center">
                  <div>
                    <span className="px-2 py-1 rounded bg-blue-600 text-[10px] font-black uppercase mb-2 inline-block">{cam.platform}</span>
                    <h4 className="text-2xl font-black">{cam.name}</h4>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-center bg-white/5 p-4 rounded-3xl border border-white/10">
                      <p className="text-yellow-500 text-3xl font-black">{cam.totalSpend.toLocaleString()}</p>
                      <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">إجمالي الصرف</p>
                    </div>
                    <div className="hidden md:block text-center bg-emerald-500/10 p-4 rounded-3xl border border-emerald-500/20">
                      <p className="text-emerald-400 text-3xl font-black">{cam.totalQualifiedLeads}</p>
                      <p className="text-[10px] text-emerald-400/70 uppercase font-black tracking-widest">عميل مهتم كلي</p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-6 divide-x divide-x-reverse divide-slate-100">
                  <div className="p-6 text-center bg-red-50/40">
                    <p className="text-slate-400 text-[10px] font-black mb-1 uppercase">صرف اليوم</p>
                    <p className="text-xl font-black text-red-600">{cam.todaySpend.toLocaleString()}</p>
                  </div>
                  <div className="p-6 text-center bg-blue-50/40">
                    <p className="text-slate-400 text-[10px] font-black mb-1 uppercase">ليدز اليوم</p>
                    <p className="text-xl font-black text-blue-600">{cam.todayLeads}</p>
                  </div>
                  <div className="p-6 text-center">
                    <p className="text-slate-400 text-[10px] font-black mb-1 uppercase">إجمالي الليدز</p>
                    <p className="text-xl font-black text-slate-800">{cam.totalLeads}</p>
                  </div>
                  <div className="p-6 text-center bg-slate-50/50">
                    <p className="text-slate-400 text-[10px] font-black mb-1 uppercase">سعر الليد (CPL)</p>
                    <p className="text-xl font-black text-slate-700">{cpl} ج.م</p>
                  </div>
                  <div className="p-6 text-center bg-emerald-50/50">
                    <p className="text-emerald-600 text-[10px] font-black mb-1 uppercase tracking-tighter">سعر المهتم (Q-CPL)</p>
                    <p className="text-xl font-black text-emerald-700">{qCpl} ج.م</p>
                  </div>
                  <div className="p-6 text-center">
                    <p className="text-slate-400 text-[10px] font-black mb-1 uppercase tracking-tighter">المبيعات / حجز</p>
                    <p className="text-xl font-black text-purple-600">{cam.salesCount} / {cam.reservations}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      );
      case 'FINANCE': return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 pb-10">
          {/* Main Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
               <div className="relative z-10">
                  <p className="text-slate-400 text-xs font-black uppercase mb-3 tracking-widest">الكاش المتاح حالياً</p>
                  <h2 className="text-5xl font-black text-emerald-400 leading-tight">{finance.cashInHand.toLocaleString()} <span className="text-xl">ج.م</span></h2>
               </div>
               <div className="absolute top-0 right-0 p-8 text-white/5 text-8xl font-black">CASH</div>
            </div>
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
               <div className="relative z-10">
                  <p className="text-slate-400 text-xs font-black uppercase mb-3 tracking-widest">إجمالي العمولات الخارجية</p>
                  <h2 className="text-5xl font-black text-blue-600 leading-tight">{totalExternal.toLocaleString()} <span className="text-xl">ج.م</span></h2>
               </div>
               <div className="absolute top-0 right-0 p-8 text-slate-100 text-8xl font-black">COLLECT</div>
            </div>
            <div className="bg-yellow-500 text-slate-900 p-10 rounded-[2.5rem] shadow-xl relative overflow-hidden">
               <div className="relative z-10">
                  <p className="text-slate-900/60 text-xs font-black uppercase mb-3 tracking-widest">إجمالي السيولة (Cash + Collect)</p>
                  <h2 className="text-5xl font-black leading-tight">{totalLiquidity.toLocaleString()} <span className="text-xl">ج.م</span></h2>
               </div>
               <div className="absolute top-0 right-0 p-8 text-black/5 text-8xl font-black">TOTAL</div>
            </div>
          </div>

          {/* Quick Summary Grid (Requested Details) */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-slate-400 text-[10px] font-black uppercase mb-1">إجمالي مستحقات المطورين</p>
                <h4 className="text-2xl font-black text-blue-600">{totalExternal.toLocaleString()}</h4>
             </div>
             <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-slate-400 text-[10px] font-black uppercase mb-1">إجمالي مستحقات الموظفين</p>
                <h4 className="text-2xl font-black text-emerald-600">{totalPayroll.toLocaleString()}</h4>
             </div>
             <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-slate-400 text-[10px] font-black uppercase mb-1">إجمالي المصاريف التشغيلية</p>
                <h4 className="text-2xl font-black text-rose-600">{totalExpenses.toLocaleString()}</h4>
             </div>
             <div className="bg-slate-900 p-6 rounded-3xl shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[10px] font-black uppercase mb-1">صافي المركز المالي</p>
                  <h4 className="text-2xl font-black text-yellow-500">{(totalLiquidity - totalExpenses - totalPayroll).toLocaleString()}</h4>
                </div>
                <div className="text-2xl">📈</div>
             </div>
          </div>

          {/* External Collections Table */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black text-slate-800 italic">مستحقات Pioneer لدى المطورين</h3>
                <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-tighter">التحصيلات الخارجية والعمولات</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-xl">🏢</div>
            </div>
            <div className="overflow-x-auto text-right">
              <table className="w-full">
                <thead className="bg-slate-50/80 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  <tr>
                    <th className="p-6 text-right">اسم الشركة / المطور</th>
                    <th className="p-6 text-right">قيمة المبلغ</th>
                    <th className="p-6 text-right">تاريخ الاستحقاق</th>
                    <th className="p-6 text-center">الحالة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {finance.externalCollections.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="p-6 font-black text-slate-800">{item.developerName}</td>
                      <td className="p-6 font-black text-blue-600">{item.amount.toLocaleString()} ج.م</td>
                      <td className="p-6 text-slate-500 font-bold">{item.collectionDate}</td>
                      <td className="p-6 text-center">
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-[10px] font-black uppercase">قيد الانتظار</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payroll Section */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 bg-slate-900 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black italic">كشف مستحقات الموظفين</h3>
                <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-tighter">المرتبات والعمولات الداخلية</p>
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-xl">👥</div>
            </div>
            <div className="overflow-x-auto text-right">
              <table className="w-full">
                <thead className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  <tr>
                    <th className="p-6 text-right">الاسم</th>
                    <th className="p-6 text-right">الراتب الأساسي</th>
                    <th className="p-6 text-right">العمولات المستحقة</th>
                    <th className="p-6 text-right font-black text-slate-900">إجمالي المستحق</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sales.map(s => (
                    <tr key={s.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="p-6 font-black text-slate-800">{s.name}</td>
                      <td className="p-6 font-bold text-slate-500">{s.baseSalary.toLocaleString()} ج.م</td>
                      <td className="p-6 font-bold text-emerald-600">{s.earnedCommission.toLocaleString()} ج.م</td>
                      <td className="p-6 font-black text-slate-900 text-lg">{(s.baseSalary + s.earnedCommission).toLocaleString()} ج.م</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detailed Expenses Table */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
             <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-black text-slate-800 italic">تفاصيل المصروفات التشغيلية</h3>
                  <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-tighter">تحليل النفقات والبنود</p>
                </div>
                <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center text-xl">💸</div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
                {finance.expenses.map(exp => (
                  <div key={exp.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 group hover:border-rose-200 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-3 py-1 bg-white text-slate-400 text-[9px] font-black rounded-full uppercase border border-slate-100">{exp.category}</span>
                      <p className="text-xl font-black text-rose-600">{exp.amount.toLocaleString()} ج.م</p>
                    </div>
                    <p className="text-slate-800 font-bold text-sm mb-2">{exp.details}</p>
                    <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                       <div className="bg-rose-500 h-full transition-all duration-1000" style={{ width: `${(exp.amount / totalExpenses * 100)}%` }}></div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      );
      case 'UPDATE': return renderUpdate();
      default: return renderOverview();
    }
  };

  return <Layout currentView={currentView} setView={setView}>{getContent()}</Layout>;
};

export default App;
