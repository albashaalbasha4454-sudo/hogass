import { 
  PenTool, 
  CheckCircle2, 
  Files, 
  TrendingUp, 
  Clock,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';

const stats = [
  { label: 'إجمالي القصائد', value: '12', icon: PenTool, color: 'text-amber-500', bg: 'bg-amber-50' },
  { label: 'مهام اليوم', value: '8/5', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { label: 'الملفات المرفوعة', value: '45', icon: Files, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { label: 'متوسط النوم', value: '7.5h', icon: Clock, color: 'text-purple-500', bg: 'bg-purple-50' },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">مرحباً بك مجدداً</h2>
        <p className="text-slate-500">نظرة عامة على نشاطك اليومي وإنجازاتك.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm min-h-[300px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              أحدث القصائد
            </h3>
            <button className="text-sm text-indigo-600 font-medium">عرض الكل</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600">
                  <PenTool className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-slate-800">عنوان القصيدة رقم {n}</h4>
                  <p className="text-xs text-slate-500">تم التحديث منذ يومين • عمودي</p>
                </div>
                <Star className="w-4 h-4 text-slate-300 hover:text-amber-400" />
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-xl shadow-indigo-900/20">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            مهام اليوم
          </h3>
          <div className="space-y-4">
            {[1, 2, 4].map((n) => (
              <div key={n} className="flex items-start gap-3">
                <div className="mt-1 w-4 h-4 rounded border border-white/30 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">مراجعة المسودة النهائية للقصيدة</p>
                  <p className="text-xs text-white/50">09:00 ص - أولوية عالية</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
            إضافة مهمة جديدة
          </button>
        </div>
      </div>
    </div>
  );
}
