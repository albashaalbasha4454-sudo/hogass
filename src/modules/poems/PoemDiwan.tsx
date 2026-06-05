import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  FileText, 
  BookOpen,
  Printer,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

import { TagInput } from '../../components/TagInput';

export function PoemDiwan() {
  const [isEditing, setIsEditing] = useState(false);
  const [contentType, setContentType] = useState<'traditional' | 'free'>('traditional');
  const [tags, setTags] = useState<string[]>(['شعر', 'عربي']);

  return (
    <div className="h-full flex flex-col space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">الديوان</h2>
          <p className="text-slate-500">الأرشيف الكامل لقصائدك وخواطرك.</p>
        </div>
        <button 
          onClick={() => setIsEditing(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-indigo-900/10 hover:bg-indigo-700 transition-all"
        >
          <Plus className="w-5 h-5" />
          قصيدة جديدة
        </button>
      </header>

      {isEditing ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col"
        >
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-600">
                <ChevronRight className="w-5 h-5" />
              </button>
              <input 
                type="text" 
                placeholder="عنوان القصيدة..." 
                className="bg-transparent border-none focus:ring-0 text-lg font-bold text-slate-800 placeholder:text-slate-400"
              />
            </div>
            <div className="flex items-center gap-2">
              <TagInput tags={tags} onTagsChange={setTags} className="w-64" />
              <select 
                value={contentType}
                onChange={(e) => setContentType(e.target.value as any)}
                className="text-xs bg-white border border-slate-200 rounded-lg px-2 py-1 outline-none"
              >
                <option value="traditional">شعر عمودي (شطرين)</option>
                <option value="free">شعر حر / خواطر</option>
              </select>
              <button className="bg-emerald-600 text-white px-4 py-1 rounded-lg text-sm font-medium hover:bg-emerald-700">حفظ</button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8 font-amiri text-xl leading-relaxed text-right" dir="rtl">
            {contentType === 'traditional' ? (
              <div className="max-w-3xl mx-auto space-y-4">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="grid grid-cols-2 gap-8 items-center border-b border-slate-50 pb-2">
                    <input placeholder="الصدر..." className="w-full bg-transparent border-none focus:ring-0 text-center" />
                    <input placeholder="العجز..." className="w-full bg-transparent border-none focus:ring-0 text-center" />
                  </div>
                ))}
                <button className="w-full py-2 border-2 border-dashed border-slate-100 rounded-xl text-slate-300 text-sm font-sans hover:border-indigo-100 hover:text-indigo-300 transition-all">
                  إضافة بيت جديد
                </button>
              </div>
            ) : (
              <div className="quill-container h-full">
                <ReactQuill theme="snow" className="h-full border-none h-[500px]" placeholder="اكتب خاطرتك هنا..." />
              </div>
            )}
          </div>
        </motion.div>
      ) : (
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="col-span-full flex items-center gap-4 bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
            <div className="flex-1 flex items-center gap-2 px-3">
              <Search className="w-5 h-5 text-slate-400" />
              <input placeholder="البحث في الديوان..." className="w-full bg-transparent border-none focus:ring-0 text-sm" />
            </div>
            <button className="p-2 text-slate-400 hover:text-slate-600">
              <Filter className="w-5 h-5" />
            </button>
          </div>

          {[1, 2, 3, 4, 5, 6].map((n) => (
            <motion.div
              key={n}
              whileHover={{ y: -4 }}
              className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <BookOpen className="w-5 h-5" />
                </div>
                <button className="text-slate-300 hover:text-slate-500">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
              <h3 className="font-bold text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">قصيدة في حب العربية</h3>
              <p className="text-xs text-slate-500 mb-4 line-clamp-2 leading-relaxed font-amiri">
                لُغَةٌ إِذَا نَطَقَتْ تَفَجَّرَ حُسْنُهَا.. وَإِذَا صَمَتَنْ فَالصَّمْتُ فِيْهَا أَنْطَقُ
              </p>
              <div className="flex items-center justify-between text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                <span>24 مايو 2024</span>
                <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-500">عمودي</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
