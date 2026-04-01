import { useLocation } from "wouter";
import { 
  LayoutDashboard, FileText, Settings2, Package, 
  BookOpen, Monitor, BarChart2, Trophy, Grid,
  FileCheck, CreditCard, FileEdit, Key, ClipboardList,
  TrendingUp, HelpCircle, ChevronDown, ChevronRight,
  Sparkles, LogOut, Sliders
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  onLogout?: () => void;
}

const menuGroups = [
  {
    label: "MENU UTAMA",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
      { label: "Identitas Soal", icon: FileText, href: "/identitas-soal" },
      { 
        label: "Teknis Soal", icon: Settings2, href: "/teknis-soal",
        sub: [
          { label: "Tambah Bagian", href: "/teknis-soal" },
          { label: "Struktur Paket", href: "/teknis-soal" },
        ]
      },
    ]
  },
  {
    label: "LAPORAN",
    items: [
      { label: "Hasil Soal", icon: Trophy, href: "/hasil-soal" },
      { label: "Mode Quiz", icon: Monitor, href: "/ujian-online" },
    ]
  },
  {
    label: "PERLENGKAPAN",
    items: [
      { label: "Kisi-Kisi Soal", icon: Grid, href: "/bank-soal" },
      { label: "Kartu Soal", icon: CreditCard, href: "/bank-soal" },
      { label: "Naskah Soal", icon: FileEdit, href: "/bank-soal" },
      { label: "Kunci Jawaban", icon: Key, href: "/bank-soal" },
      { label: "Pedoman Penskoran", icon: ClipboardList, href: "/bank-soal" },
      { label: "Analisis Soal", icon: TrendingUp, href: "/analisis" },
    ]
  },
  {
    label: "PENGATURAN",
    items: [
      { label: "Pengaturan AI", icon: Sliders, href: "/pengaturan" },
      { label: "Format Dokumen", icon: Settings2, href: "/dashboard" },
      { label: "Tutorial", icon: HelpCircle, href: "/dashboard" },
    ]
  }
];

export default function Sidebar({ onLogout }: SidebarProps) {
  const [location] = useLocation();
  const [, navigate] = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>(["Teknis Soal"]);

  const toggleExpand = (label: string) => {
    setExpandedItems(prev => 
      prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
    );
  };

  const isActive = (href: string) => {
    if (href === "/dashboard" && (location === "/" || location === "/dashboard")) return true;
    return location === href;
  };

  return (
    <div className="fixed left-0 top-0 h-screen w-60 flex flex-col z-40"
      style={{ background: '#050d1a', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
      
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #3B82F6, #1d4ed8)' }}>
          <Sparkles size={15} className="text-white" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white leading-tight">Soal Pintar</div>
          <div className="text-[10px] font-medium" style={{ color: '#C9A96E' }}>AI Platform</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {menuGroups.map((group) => (
          <div key={group.label} className="mb-5">
            <div className="px-2 mb-2 text-[10px] font-semibold tracking-widest" 
              style={{ color: 'rgba(255,255,255,0.25)' }}>
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                const hasSub = item.sub && item.sub.length > 0;
                const expanded = expandedItems.includes(item.label);

                return (
                  <div key={item.label}>
                    <button
                      onClick={() => {
                        if (hasSub) {
                          toggleExpand(item.label);
                        } else {
                          navigate(item.href);
                        }
                      }}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left text-sm font-medium transition-all duration-200",
                        active 
                          ? "text-white" 
                          : "hover:text-white"
                      )}
                      style={{
                        color: active ? 'white' : 'rgba(255,255,255,0.45)',
                        background: active ? 'rgba(59,130,246,0.12)' : 'transparent',
                        borderLeft: active ? '2px solid #3B82F6' : '2px solid transparent',
                      }}
                    >
                      <Icon size={15} style={{ color: active ? '#3B82F6' : 'rgba(255,255,255,0.35)' }} />
                      <span className="flex-1 truncate">{item.label}</span>
                      {hasSub && (
                        expanded 
                          ? <ChevronDown size={12} style={{ color: 'rgba(255,255,255,0.3)' }} /> 
                          : <ChevronRight size={12} style={{ color: 'rgba(255,255,255,0.3)' }} />
                      )}
                    </button>
                    {hasSub && expanded && item.sub && (
                      <div className="ml-8 mt-0.5 space-y-0.5">
                        {item.sub.map((sub) => (
                          <button
                            key={sub.label}
                            onClick={() => navigate(sub.href)}
                            className="w-full text-left px-3 py-1.5 rounded-md text-xs transition-all duration-200 hover:text-white"
                            style={{ color: 'rgba(255,255,255,0.35)' }}
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 cursor-pointer transition-all duration-200 group">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #3B82F6, #7c3aed)' }}>
            GP
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-white truncate">Guru Pintar</div>
            <div className="text-[10px] truncate" style={{ color: 'rgba(255,255,255,0.35)' }}>guru@sekolah.id</div>
          </div>
          <button 
            onClick={onLogout}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 rounded hover:bg-white/10"
            title="Keluar">
            <LogOut size={12} style={{ color: 'rgba(255,255,255,0.4)' }} />
          </button>
        </div>
      </div>
    </div>
  );
}
