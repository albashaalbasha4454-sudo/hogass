import { useState } from 'react';
import { 
  Moon, 
  Sun, 
  TrendingUp, 
  Calendar,
  Star,
  Info,
  Tag as TagIcon
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { TagInput } from '../../components/TagInput';

export function SleepManager() {
  const [quality, setQuality] = useState(4);
  const [tags, setTags] = useState<string[]>(['استرخاء']);

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">سجل المنام</h2>
          <p className="text-slate-500">تواصل مع طاقتك الحيوية وراقب جودة راحتك.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-8 rounded-3xl bg-slate-900 shadow-2xl shadow-indigo-900/20 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Moon className="w-48 h-48" />
            </div>
            
            <div className="relative z-10 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 border border-indigo-500/30">
                  <Moon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">تسجيل ليلة البارحة</h3>
                  <p className="text-white/50 text-sm">الأحد، 24 مايو 2024</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-sm font-medium text-white/70 block">ساعات النوم</label>
                  <div className="flex items-end gap-2">
                    <input 
                      type="number" 
                      defaultValue="7.5"
                      step="0.5"
                      className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-2xl font-bold w-24 outline-none focus:ring-2 focus:ring-indigo-500 text-center"
                    />
                    <span className="text-white/50 pb-2">ساعات</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-medium text-white/70 block">جودة النوم</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(i => (
                      <button 
                        key={i}
                        onClick={() => setQuality(i)}
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center border transition-all",
                          quality >= i 
                            ? "bg-amber-400 border-amber-400 text-amber-900" 
                            : "bg-white/5 border-white/10 text-white/30 hover:border-white/30"
                        )}
                      >
                        <Star className={cn("w-5 h-5", quality >= i ? "fill-current" : "")} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-white/70 block">الوسوم الذكية</label>
                <TagInput 
                  tags={tags} 
                  onTagsChange={setTags} 
                  className="bg-white/5 border-white/10 rounded-2xl" 
                  placeholder="أضف وسماً (مثل: حلم عميق، قلق...)"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-white/70 block">ملاحظات الأحلام أو الاستيقاظ</label>
                <textarea 
                  placeholder="كيف كان شعورك عند الاستيقاظ؟ هل تذكر حلماً مميزاً؟"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm min-h-[100px] outline-none focus:ring-2 focus:ring-indigo-500 placeholder:text-white/20"
                />
              </div>

              <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-600/20">
                حفظ السجل
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              متوسط الأسبوع
            </h3>
            <div className="text-center py-6 border-b border-slate-50">
              <p className="text-4xl font-bold text-slate-900">7.2 <span className="text-sm text-slate-400">ساعة</span></p>
              <p className="text-xs text-emerald-500 font-bold mt-1 tracking-wider uppercase">تحسن بنسبة 12%</p>
            </div>
            <div className="pt-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">أطول ليلة</span>
                <span className="font-bold text-slate-800">8.5 س</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">أقصر ليلة</span>
                <span className="font-bold text-slate-800">5.0 س</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-indigo-50 border border-indigo-100">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-indigo-600 shrink-0" />
              <p className="text-xs text-indigo-900 leading-relaxed">
                <strong>نصيحة إبداعية:</strong> تشير البيانات إلى أن قريحتك الشعرية تزداد بنسبة 30% عندما تحصل على أكثر من 7 ساعات نوم متواصلة.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
