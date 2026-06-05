import { 
  LayoutDashboard, 
  PenTool, 
  CalendarDays, 
  Moon, 
  FolderOpen, 
  Search, 
  Settings, 
  LogOut,
  Database
} from 'lucide-react';
import { cn } from '../lib/utils';

export type View = 'dashboard' | 'poems' | 'planner' | 'sleep' | 'files' | 'settings' | 'backup';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const navItems = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  { id: 'poems', label: 'الديوان', icon: PenTool },
  { id: 'planner', label: 'المخطط اليومي', icon: CalendarDays },
  { id: 'sleep', label: 'سجل المنام', icon: Moon },
  { id: 'files', label: 'الملفات', icon: FolderOpen },
  { id: 'backup', label: 'النسخ الاحتياطي', icon: Database },
  { id: 'settings', label: 'الإعدادات', icon: Settings },
] as const;

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  return (
    <div className="w-64 h-full bg-slate-900 text-slate-300 flex flex-col p-4">
      <div className="flex items-center gap-3 px-2 mb-10 mt-2">
        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold">
          د
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">الديوان والمنام</h1>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium",
              currentView === item.id 
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20" 
                : "hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="pt-4 mt-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
          <LogOut className="w-5 h-5" />
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
}
