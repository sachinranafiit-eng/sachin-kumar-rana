import { useState } from 'react';
import { Search, Bell, Plus, Bolt } from 'lucide-react';
import { HOTLINKS } from '../data';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenBulkModal: () => void;
  onAddNewItem: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  onOpenBulkModal,
  onAddNewItem,
}: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { title: 'System Alert', desc: 'Low stock on structural steel (HEB-200)', time: '4h ago' },
    { title: 'New Approved PO', desc: 'Alex Rivera approved PR-9402', time: '2h ago' },
    { title: 'Vendor Updated', desc: 'Jordan Smith rescheduled Construction', time: 'Yesterday' },
  ];

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <header className="sticky top-0 z-20 bg-[#050505] border-b border-white/10 flex justify-between items-center h-16 px-8 select-none">
      {/* Search and Navigation */}
      <div className="flex items-center gap-6">
        <span className="font-serif italic text-[18px] tracking-tight text-white">
          ServiceFlow Pro
        </span>
        <div className="h-6 w-[1px] bg-white/10 mx-2 hidden md:block"></div>

        {/* Navigation Tabs matches screenshot 2 & 3 */}
        <nav className="flex items-center gap-6 text-[11px] uppercase tracking-[0.16em] font-medium h-full hidden lg:flex">
          <button
            onClick={() => handleNavClick('dashboard')}
            className={`cursor-pointer hover:text-white border-[#C5A059] h-16 flex items-center px-1 transition-all ${
              activeTab === 'dashboard' ? 'text-[#C5A059] border-b-2 font-bold' : 'text-white/40'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => handleNavClick('directory')}
            className={`cursor-pointer hover:text-white border-[#C5A059] h-16 flex items-center px-1 transition-all ${
              activeTab === 'directory' || activeTab === 'inventory' ? 'text-[#C5A059] border-b-2 font-bold' : 'text-white/40'
            }`}
          >
            Directory
          </button>
          <button
            onClick={() => handleNavClick('construction')}
            className={`cursor-pointer hover:text-white border-[#C5A059] h-16 flex items-center px-1 transition-all ${
              activeTab === 'construction' ? 'text-[#C5A059] border-b-2 font-bold' : 'text-white/40'
            }`}
          >
            Issues
          </button>
          <button
            onClick={() => onOpenBulkModal()}
            className="cursor-pointer text-white/40 hover:text-white h-16 flex items-center px-1 transition-all"
          >
            Workflow
          </button>
        </nav>
      </div>

      {/* Actions and Profile */}
      <div className="flex items-center gap-4">
        {/* Search Field on directory or inventory screens */}
        {(activeTab === 'directory' || activeTab === 'inventory') && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-1.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 text-[13px] w-[220px] focus:w-[260px] transition-all text-white placeholder-white/30"
            />
          </div>
        )}

        {/* Trigger buttons tailored per active state screen */}
        <div className="flex items-center gap-2">
          {activeTab === 'construction' ? (
            <>
              <button
                onClick={onAddNewItem}
                className="px-4 py-1.5 border border-white/20 hover:bg-white/5 text-white/80 rounded-lg text-[10px] uppercase tracking-wider font-bold transition-all active:scale-95 cursor-pointer"
              >
                Add New
              </button>
              <button
                onClick={onOpenBulkModal}
                className="px-4 py-1.5 bg-[#C5A059] hover:bg-[#C5A059]/90 text-black rounded-lg text-[10px] uppercase tracking-wider font-bold transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
              >
                Issue Items
              </button>
            </>
          ) : activeTab === 'directory' || activeTab === 'inventory' ? (
            <>
              <button
                onClick={onOpenBulkModal}
                className="px-4 py-1.5 border border-white/20 hover:bg-white/5 text-white/80 rounded-lg text-[10px] uppercase tracking-wider font-bold transition-all active:scale-95 cursor-pointer"
              >
                Bulk Issue
              </button>
              <button
                onClick={onAddNewItem}
                className="px-4 py-1.5 bg-[#C5A059] hover:bg-[#C5A059]/90 text-black rounded-lg text-[10px] uppercase tracking-wider font-bold transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add New Item
              </button>
            </>
          ) : (
            <>
              <button
                onClick={onOpenBulkModal}
                className="px-4 py-1.5 bg-white/5 border border-white/10 text-[#C5A059] hover:bg-white/10 rounded-lg text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer"
              >
                Issue Items
              </button>
              <button
                onClick={onAddNewItem}
                className="px-4 py-1.5 bg-[#C5A059] hover:bg-[#C5A059]/90 text-black rounded-lg text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer"
              >
                Add New
              </button>
            </>
          )}
        </div>

        <div className="h-6 w-[1px] bg-white/10 mx-1"></div>

        {/* Notifications Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-white/60 hover:bg-white/5 hover:text-white rounded-full transition-colors relative cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#ba1a1a] rounded-full border-2 border-[#050505]"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-[#111111] rounded-xl border border-white/10 shadow-2xl overflow-hidden z-50">
              <div className="px-4 py-2.5 bg-white/5 border-b border-white/10 flex justify-between items-center font-serif italic text-[14px] text-white">
                <span>Log Notifications</span>
                <span className="text-[10px] uppercase tracking-widest text-[#C5A059] bg-[#C5A059]/10 rounded px-2 py-0.5 font-sans font-bold">3 Alerts</span>
              </div>
              <div className="divide-y divide-white/5">
                {notifications.map((n, idx) => (
                  <div key={idx} className="p-3.5 text-[12px] hover:bg-white/5 transition-colors">
                    <p className="font-semibold text-white">{n.title}</p>
                    <p className="text-white/60 mt-1">{n.desc}</p>
                    <p className="text-right text-[10px] text-white/40 mt-1">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Executive User Avatar */}
        <img
          src={HOTLINKS.mainUser}
          alt="Professional headshot profile of executive"
          className="w-8 h-8 rounded-full border border-white/20 bg-white/5 object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    </header>
  );
}
