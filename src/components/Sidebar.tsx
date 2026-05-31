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
    <aside className="w-[260px] h-screen fixed left-0 top-0 bg-white border-r border-[#e2e7ff] flex flex-col py-6 z-30">
      {/* Brand Header */}
      <div className="px-6 mb-8">
        <h1 className="font-sans text-2xl font-bold tracking-tight text-[#131b2e] leading-tight">
          Project Alpha
        </h1>
        <p className="font-sans text-[13px] text-[#505f76] mt-0.5">
          Service Management
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`sidebar-link-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 cursor-pointer active:scale-[0.98] text-left group ${
                isActive
                  ? 'bg-[#eaedff] text-[#004ac6] border-l-4 border-[#004ac6] font-semibold rounded-l-none'
                  : 'text-[#505f76] hover:bg-[#f2f3ff] hover:text-[#131b2e]'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform group-hover:scale-105 ${isActive ? 'text-[#004ac6]' : 'text-[#8c94a5]'}`} />
              <span className="text-[14px]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer Buttons */}
      <div className="px-4 mt-auto space-y-4">
        {/* Create Project CTA */}
        <button
          id="btn-sidebar-new-project"
          onClick={onNewProject}
          className="w-full bg-[#004ac6] hover:bg-[#003ea8] text-white py-2.5 rounded-lg text-[13px] font-semibold flex items-center justify-center gap-2 transition-all shadow-sm active:scale-[0.97]"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3 px-3 border-t border-[#e2e7ff] pt-4">
          <img
            src={HOTLINKS.admin}
            alt="User Admin Profile"
            className="w-9 h-9 rounded-full border border-[#cbd5e7] shadow-sm object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col min-w-0">
            <span className="text-[#131b2e] text-[12px] font-semibold truncate leading-tight">
              Alex Rivera
            </span>
            <span className="text-[#8c94a5] text-[10px] uppercase font-bold tracking-wider leading-none mt-0.5">
              Admin
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
