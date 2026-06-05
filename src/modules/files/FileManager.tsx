import { useState } from 'react';
import { 
  Folder, 
  File, 
  Upload, 
  MoreVertical, 
  Search, 
  ChevronRight,
  FolderPlus,
  Grid,
  List as ListIcon,
  Download,
  Trash2,
  Edit2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: string;
  date: string;
}

const mockFiles: FileItem[] = [
  { id: '1', name: 'مسودات الديوان', type: 'folder', date: '21/05/2024' },
  { id: '2', name: 'صور الملهمات', type: 'folder', date: '15/05/2024' },
  { id: '3', name: 'سجل القوافي.docx', type: 'file', size: '24 KB', date: '10/05/2024' },
  { id: '4', name: 'قصيدة_الأمل.pdf', type: 'file', size: '1.2 MB', date: '05/05/2024' },
];

export function FileManager() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="h-full flex flex-col space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">الملفات</h2>
          <p className="text-slate-500">نظّم أصولك الرقمية، صورك، ومستنداتك.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50">
            <FolderPlus className="w-5 h-5" />
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-indigo-900/10 hover:bg-indigo-700 transition-all">
            <Upload className="w-5 h-5" />
            رفع ملف
          </button>
        </div>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="hover:text-indigo-600 cursor-pointer">الرئيسية</span>
            <ChevronRight className="w-3 h-3" />
            <span className="font-bold text-slate-800">مسودات الديوان</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="border border-slate-200 rounded-lg flex overflow-hidden">
              <button 
                onClick={() => setViewMode('grid')}
                className={cn("p-1.5", viewMode === 'grid' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400")}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={cn("p-1.5", viewMode === 'list' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400")}
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input placeholder="البحث في الملفات..." className="pr-9 pl-4 py-1 text-xs bg-white border border-slate-200 rounded-lg outline-none" />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {mockFiles.map(file => (
                <motion.div
                  key={file.id}
                  whileHover={{ scale: 1.02 }}
                  className="group relative flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-slate-50 transition-all cursor-pointer"
                >
                  <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-all">
                    <button className="p-1 text-slate-400 hover:text-slate-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm",
                    file.type === 'folder' ? "bg-indigo-50 text-indigo-500" : "bg-slate-100 text-slate-500"
                  )}>
                    {file.type === 'folder' ? <Folder className="w-8 h-8 fill-current" /> : <File className="w-8 h-8" />}
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-bold text-slate-800 line-clamp-1">{file.name}</p>
                    <div className="flex flex-wrap justify-center gap-1 mt-1">
                      <span className="text-[8px] bg-indigo-50 text-indigo-500 px-1 rounded">#أرشيف</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">{file.size || 'مجلد'}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="min-w-full">
              <table className="w-full text-right">
                <thead>
                  <tr className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                    <th className="pb-3 text-right pr-4">الاسم</th>
                    <th className="pb-3 text-right">الحجم</th>
                    <th className="pb-3 text-right">التاريخ</th>
                    <th className="pb-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {mockFiles.map(file => (
                    <tr key={file.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          {file.type === 'folder' ? <Folder className="w-5 h-5 text-indigo-500 fill-indigo-50" /> : <File className="w-5 h-5 text-slate-400" />}
                          <span className="text-sm font-bold text-slate-700">{file.name}</span>
                        </div>
                      </td>
                      <td className="py-4 text-xs text-slate-500">{file.size || '—'}</td>
                      <td className="py-4 text-xs text-slate-500">{file.date}</td>
                      <td className="py-4 pl-4 text-left">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100">
                          <button className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-white transition-all"><Download className="w-4 h-4" /></button>
                          <button className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-white transition-all"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
