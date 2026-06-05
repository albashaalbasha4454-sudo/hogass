import { useState, useEffect, useMemo } from 'react';
import { Sidebar, View } from './components/Sidebar';
import { Dashboard } from './modules/dashboard/Dashboard';
import { PoemDiwan } from './modules/poems/PoemDiwan';
import { DayPlanner } from './modules/planner/DayPlanner';
import { SleepManager } from './modules/sleep/SleepManager';
import { FileManager } from './modules/files/FileManager';
import { Search, Command, Settings as SettingsIcon, Database, Bell, Tag as TagIcon, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Fuse from 'fuse.js';

// Unified search index item
interface SearchItem {
  id: string;
  title: string;
  type: 'poem' | 'task' | 'file' | 'page';
  tags: string[];
  route: View;
}

const PAGES: SearchItem[] = [
  { id: 'p1', title: 'لوحة التحكم', type: 'page', tags: ['الرئيسية', 'إحصائيات'], route: 'dashboard' },
  { id: 'p2', title: 'ديوان القصائد', type: 'page', tags: ['شعر', 'كتابة'], route: 'poems' },
  { id: 'p3', title: 'المخطط اليومي', type: 'page', tags: ['مهام', 'وقت'], route: 'planner' },
  { id: 'p4', title: 'سجل المنام', type: 'page', tags: ['نوم', 'راحة'], route: 'sleep' },
  { id: 'p5', title: 'مدير الملفات', type: 'page', tags: ['ملفات', 'رفع'], route: 'files' },
];

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Command+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const searchIndex = useMemo(() => {
    return [...PAGES]; // In real app, include fetched poems, tasks, files
  }, []);

  const fuse = useMemo(() => new Fuse(searchIndex, {
    keys: ['title', 'tags'],
    threshold: 0.4, // Fuzzy search threshold
    includeMatches: true
  }), [searchIndex]);

  const searchResults = useMemo(() => {
    if (!searchQuery) return PAGES.slice(0, 5);
    return fuse.search(searchQuery).map(r => r.item);
  }, [fuse, searchQuery]);

  const handleResultClick = (route: View) => {
    setCurrentView(route);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'poems': return <PoemDiwan />;
      case 'planner': return <DayPlanner />;
      case 'sleep': return <SleepManager />;
      case 'files': return <FileManager />;
      case 'backup': return <BackupManager />;
      case 'settings': return <SettingsPlaceholder />;
      default: return <Dashboard />;
    }
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case 'poem': return <FileText className="w-4 h-4" />;
      case 'task': return <CheckCircle2 className="w-4 h-4" />;
      case 'page': return <Command className="w-4 h-4" />;
      default: return <TagIcon className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-900 font-tajawal overflow-hidden" dir="rtl">
      {/* Sidebar */}
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4 flex-1">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-400 rounded-lg text-sm transition-all w-full max-w-md group"
            >
              <Search className="w-4 h-4 group-hover:text-slate-600" />
              <span>البحث في كل شيء...</span>
              <kbd className="mr-auto px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-mono text-slate-400">Ctrl K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-600 font-bold text-xs">
              أ
            </div>
          </div>
        </header>

        {/* View Container */}
        <main className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
            >
              <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                <Search className="w-5 h-5 text-slate-400" />
                <input 
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن قصائد، مهام، ملفات..." 
                  className="flex-1 bg-transparent border-none outline-none text-lg text-slate-800 placeholder:text-slate-400"
                />
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="px-2 py-1 bg-slate-100 text-slate-400 rounded text-xs"
                >Esc</button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-2">
                <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  {searchQuery ? 'نتائج البحث' : 'الاقتراحات'}
                </div>
                {searchResults.map(result => (
                  <button 
                    key={result.id} 
                    onClick={() => handleResultClick(result.route)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-right group transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                      {getResultIcon(result.type)}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-slate-700">{result.title}</div>
                      <div className="flex gap-1 mt-1">
                        {result.tags.map(tag => (
                          <span key={tag} className="text-[10px] bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded">#{tag}</span>
                        ))}
                      </div>
                    </div>
                  </button>
                ))}
                {searchResults.length === 0 && (
                  <div className="p-8 text-center text-slate-400 text-sm">لا توجد نتائج تطابق بحثك.</div>
                )}
              </div>
              <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                <div className="flex gap-4">
                  <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 bg-white border border-slate-200 rounded">Enter</kbd> للاختيار</span>
                  <span className="flex items-center gap-1"><kbd className="px-1 py-0.5 bg-white border border-slate-200 rounded">↑↓</kbd> للتنقل</span>
                </div>
                <span>مركز الأوامر الذكي • مدعوم بـ Fuzzy Search</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BackupManager() {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">النسخ الاحتياطي</h2>
        <p className="text-slate-500">حماية بياناتك هي أولويتنا. قم بتصدير أو استيراد أرشيفك بالكامل.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-6 text-center">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
            <Database className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800">تصدير البيانات</h3>
            <p className="text-sm text-slate-500 mt-2">سيتم إنشاء ملف JSON يحتوي على كافة القصائد، المهام، والسجلات.</p>
          </div>
          <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all">
            بدء التصدير الآن
          </button>
        </div>

        <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-6 text-center">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
            <Database className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800">استيراد البيانات</h3>
            <p className="text-sm text-slate-500 mt-2">اختر ملف نسخة احتياطية سابقة لاستعادة بياناتك المفقودة.</p>
          </div>
          <button className="w-full py-3 bg-white border-2 border-emerald-600 text-emerald-600 rounded-xl font-bold hover:bg-emerald-50 transition-all">
            اختيار ملف الاستيراد
          </button>
        </div>
      </div>
    </div>
  );
}

function SettingsPlaceholder() {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-800">الإعدادات</h2>
        <p className="text-slate-500">تخصيص المظهر، الخطوط، وتفضيلات الحساب.</p>
      </header>
      <div className="p-8 bg-white rounded-3xl border border-slate-100 text-center space-y-4">
        <SettingsIcon className="w-12 h-12 text-slate-200 mx-auto" />
        <p className="text-slate-500">وحدة الإعدادات قيد التطوير حالياً.</p>
      </div>
    </div>
  );
}
