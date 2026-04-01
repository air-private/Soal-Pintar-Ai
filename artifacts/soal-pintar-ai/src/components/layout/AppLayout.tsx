import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface AppLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  onLogout?: () => void;
}

export default function AppLayout({ children, title, subtitle, onLogout }: AppLayoutProps) {
  return (
    <div className="min-h-screen" style={{ background: '#020617' }}>
      <Sidebar onLogout={onLogout} />
      <Topbar title={title} subtitle={subtitle} />
      <main className="ml-60 pt-14 min-h-screen">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
