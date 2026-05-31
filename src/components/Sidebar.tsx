import { LayoutDashboard, Package, Construction, ShoppingCart, Users, Settings, Plus } from 'lucide-react';
import { HOTLINKS } from '../data';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onNewProject: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onNewProject }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'construction', label: 'Construction', icon: Construction },
    { id: 'procurement', label: 'Procurement', icon: ShoppingCart },
    { id: 'directory', label: 'Directory', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-[260px] h-screen fixed left-0 top-0 bg-[#0d0d0d] border-r border-white/10 flex flex-col py-8 z-30">
      {/* Brand Header */}
      <div className="px-6 mb-10">
        <h1 className="font-serif italic text-2xl tracking-tight text-white">
          Project Alpha
        </h1>
        <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-white/50 mt-1.5">
          Service Management
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1.5 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`sidebar-link-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer active:scale-[0.98] text-left group ${
                isActive
                  ? 'bg-[#C5A059]/10 text-[#C5A059] border-l-4 border-[#C5A059] font-medium rounded-l-none'
                  : 'text-white/50 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 transition-transform group-hover:scale-105 ${isActive ? 'text-[#C5A059]' : 'text-white/30'}`} />
              <span className="text-[12px] uppercase tracking-[0.12em]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer Buttons */}
      <div className="px-4 mt-auto space-y-5">
        {/* Create Project CTA */}
        <button
          id="btn-sidebar-new-project"
          onClick={onNewProject}
          className="w-full bg-white hover:bg-white/95 text-black py-3 rounded-md text-[11px] uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.97] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Project</span>
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3 px-3 border-t border-white/10 pt-5">
          <img
            src={HOTLINKS.admin}
            alt="User Admin Profile"
            className="w-9 h-9 rounded-full border border-white/20 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col min-w-0">
            <span className="text-white text-[13px] font-serif italic truncate leading-tight">
              Alex Rivera
            </span>
            <span className="text-white/30 text-[9px] uppercase font-bold tracking-[0.15em] leading-none mt-1">
              Admin
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
