import { Bell, Search, ChevronDown, Sparkles } from "lucide-react";
import { useState } from "react";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <div className="fixed top-0 left-60 right-0 z-30 h-14 flex items-center px-6 gap-4"
      style={{ 
        background: 'rgba(2, 6, 23, 0.8)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)'
      }}>
      
      {/* Page title */}
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h1 className="text-sm font-semibold text-white">{title}</h1>
          {subtitle && (
            <>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>/</span>
              <span className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>{subtitle}</span>
            </>
          )}
        </div>
      </div>

      {/* Search */}
      <div className={`relative flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200 ${searchFocused ? 'w-72' : 'w-48'}`}
        style={{ 
          background: 'rgba(255,255,255,0.04)',
          border: searchFocused ? '1px solid rgba(59,130,246,0.4)' : '1px solid rgba(255,255,255,0.07)',
        }}>
        <Search size={13} style={{ color: 'rgba(255,255,255,0.3)' }} />
        <input
          type="text"
          placeholder="Cari soal, materi..."
          className="bg-transparent text-xs text-white placeholder:text-white/25 outline-none flex-1"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
        <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px]"
          style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.08)' }}>
          ⌘K
        </kbd>
      </div>

      {/* AI Status Badge */}
      <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg"
        style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}>
        <div className="flex gap-0.5">
          <span className="w-1 h-1 rounded-full bg-blue-500 animate-thinking-1" />
          <span className="w-1 h-1 rounded-full bg-blue-500 animate-thinking-2" />
          <span className="w-1 h-1 rounded-full bg-blue-500 animate-thinking-3" />
        </div>
        <span className="text-[10px] font-medium" style={{ color: '#3B82F6' }}>AI Siap</span>
      </div>

      {/* Notification */}
      <button className="relative p-2 rounded-lg transition-all duration-200 hover:bg-white/5"
        style={{ color: 'rgba(255,255,255,0.4)' }}>
        <Bell size={15} />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-blue-500" />
      </button>

      {/* Avatar */}
      <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all duration-200 hover:bg-white/5">
        <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #3B82F6, #7c3aed)' }}>
          GP
        </div>
        <ChevronDown size={11} style={{ color: 'rgba(255,255,255,0.35)' }} />
      </button>
    </div>
  );
}
