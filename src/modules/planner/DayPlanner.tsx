import { useState } from 'react';
import { 
  Plus, 
  Calendar, 
  Clock, 
  MoreVertical, 
  CheckCircle2, 
  Circle,
  AlertCircle,
  Tag as TagIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { Priority } from '../../types';
import { TagInput } from '../../components/TagInput';

export function DayPlanner() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTags, setNewTags] = useState<string[]>(['مهم']);

  const priorities: Record<Priority, { label: string, color: string, bg: string }> = {
    high: { label: 'عالية', color: 'text-rose-600', bg: 'bg-rose-50' },
    medium: { label: 'متوسطة', color: 'text-amber-600', bg: 'bg-amber-50' },
    low: { label: 'منخفضة', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  };

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">المخطط اليومي</h2>
          <p className="text-slate-500">نظّم مهامك، وقتك، وأفكارك في مكان واحد.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="pr-10 pl-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            />
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-indigo-900/10 hover:bg-indigo-700 transition-all"
          >
            <Plus className="w-5 h-5" />
            إضافة مهمة
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 bg-white rounded-2xl border border-indigo-100 shadow-md space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input placeholder="عنوان المهمة..." className="w-full text-lg font-bold bg-transparent border-none focus:ring-0" />
              <div className="flex gap-2">
                <input type="time" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 outline-none text-sm" />
                <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 outline-none text-sm">
                  <option value="high">عالية</option>
                  <option value="medium">متوسطة</option>
                  <option value="low">منخفضة</option>
                </select>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-slate-400 uppercase">الوسوم:</span>
              <TagInput tags={newTags} onTagsChange={setNewTags} className="flex-1 max-w-md" />
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setIsAdding(false)} className="px-4 py-2 text-sm text-slate-500 hover:text-slate-700">إلغاء</button>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-900/20">إضافة</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          {[1, 2, 3].map((n) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center gap-4 group"
            >
              <button className="text-slate-300 hover:text-emerald-500 transition-colors">
                <Circle className="w-6 h-6" />
              </button>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800">مراجعة فصل الرواية الجديد</h4>
                <div className="flex items-center gap-4 mt-1">
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="w-3 h-3" />
                    09:30 ص
                  </span>
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider", priorities['high'].bg, priorities['high'].color)}>
                    {priorities['high'].label}
                  </span>
                  <div className="flex gap-1">
                    <span className="text-[10px] bg-indigo-50 text-indigo-500 px-1.5 py-0.5 rounded flex items-center gap-1">
                      <TagIcon className="w-2 h-2" />
                      كتابة
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 pr-2">
                <button className="p-2 text-slate-300 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-all">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}

          <div className="pt-8 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-400 mb-4 flex items-center gap-2 uppercase tracking-widest">
              <CheckCircle2 className="w-4 h-4" />
              المهام المنجزة
            </h3>
            {[1].map((n) => (
              <div key={n} className="p-4 rounded-2xl bg-slate-50/50 border border-slate-100 flex items-center gap-4 opacity-60 grayscale">
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                <div className="flex-1">
                  <h4 className="font-medium text-slate-500 line-through">تحديد قائمة الكتب المراد شراؤها</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-indigo-500" />
              إحصائيات اليوم
            </h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold uppercase text-slate-400">
                  <span>نسبة الإنجاز</span>
                  <span>65%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: '65%' }} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 text-center">
                  <p className="text-xl font-bold text-slate-800">5</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">متبقية</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 text-center">
                  <p className="text-xl font-bold text-slate-800">3</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">منجزة</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
