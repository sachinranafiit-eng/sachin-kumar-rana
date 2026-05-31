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
    <header className="sticky top-0 z-20 bg-white border-b border-[#e2e7ff] flex justify-between items-center h-16 px-8 select-none">
      {/* Search and Navigation */}
      <div className="flex items-center gap-6">
        <span className="font-sans text-[20px] font-bold text-[#131b2e]">
          ServiceFlow Pro
        </span>
        <div className="h-6 w-[1px] bg-[#c3c6d7] mx-2 hidden md:block"></div>

        {/* Navigation Tabs matches screenshot 2 & 3 */}
        <nav className="flex items-center gap-6 text-[13px] font-semibold h-full hidden lg:flex">
          <button
            onClick={() => handleNavClick('dashboard')}
            className={`cursor-pointer hover:text-[#004ac6] border-[#004ac6] h-16 flex items-center px-1 transition-all ${
              activeTab === 'dashboard' ? 'text-[#004ac6] border-b-2 font-bold' : 'text-[#505f76]'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => handleNavClick('directory')}
            className={`cursor-pointer hover:text-[#004ac6] border-[#004ac6] h-16 flex items-center px-1 transition-all ${
              activeTab === 'directory' || activeTab === 'inventory' ? 'text-[#004ac6] border-b-2 font-bold' : 'text-[#505f76]'
            }`}
          >
            Directory
          </button>
          <button
            onClick={() => handleNavClick('construction')}
            className={`cursor-pointer hover:text-[#004ac6] border-[#004ac6] h-16 flex items-center px-1 transition-all ${
              activeTab === 'construction' ? 'text-[#004ac6] border-b-2 font-bold' : 'text-[#505f76]'
            }`}
          >
            Issues
          </button>
          <button
            onClick={() => onOpenBulkModal()}
            className="cursor-pointer text-[#505f76] hover:text-[#004ac6] h-16 flex items-center px-1 transition-all"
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
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737686] w-4 h-4" />
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-1.5 bg-[#f2f3ff] border border-[#c3c6d7] rounded-lg focus:outline-none focus:border-[#004ac6] focus:ring-2 focus:ring-[#004ac6]/15 text-[13px] w-[220px] focus:w-[260px] transition-all"
            />
          </div>
        )}

        {/* Trigger buttons tailored per active state screen */}
        <div className="flex items-center gap-2">
          {activeTab === 'construction' ? (
            <>
              <button
                onClick={onAddNewItem}
                className="px-4 py-1.5 border border-[#c3c6d7] hover:bg-[#f2f3ff] text-[#505f76] rounded-lg text-[12px] font-semibold transition-all active:scale-95"
              >
                Add New
              </button>
              <button
                onClick={onOpenBulkModal}
                className="px-4 py-1.5 bg-[#004ac6] hover:bg-[#003ea8] text-white rounded-lg text-[12px] font-semibold hover:shadow-sm transition-all active:scale-95 flex items-center gap-1"
              >
                Issue Items
              </button>
            </>
          ) : activeTab === 'directory' || activeTab === 'inventory' ? (
            <>
              <button
                onClick={onOpenBulkModal}
                className="px-4 py-1.5 border border-[#c3c6d7] hover:bg-[#f2f3ff] text-[#131b2e] rounded-lg text-[12px] font-semibold transition-all active:scale-95"
              >
                Bulk Issue
              </button>
              <button
                onClick={onAddNewItem}
                className="px-4 py-1.5 bg-[#004ac6] hover:bg-[#003ea8] text-white rounded-lg text-[12px] font-semibold hover:shadow-sm transition-all active:scale-95 flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                Add New Item
              </button>
            </>
          ) : (
            <>
              <button
                onClick={onOpenBulkModal}
                className="px-4 py-1.5 bg-[#f2f3ff] text-[#004ac6] hover:bg-[#eaedff] rounded-lg text-[12px] font-semibold transition-all"
              >
                Issue Items
              </button>
              <button
                onClick={onAddNewItem}
                className="px-4 py-1.5 bg-[#004ac6] hover:bg-[#003ea8] text-white rounded-lg text-[12px] font-semibold hover:shadow-sm transition-all"
              >
                Add New
              </button>
            </>
          )}
        </div>

        <div className="h-6 w-[1px] bg-[#c3c6d7] mx-1"></div>

        {/* Notifications Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-[#505f76] hover:bg-[#f2f3ff] hover:text-[#004ac6] rounded-full transition-colors relative cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#ba1a1a] rounded-full border-2 border-white"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl border border-[#cbd5e7] shadow-xl overflow-hidden z-50">
              <div className="px-4 py-2.5 bg-[#f2f3ff] border-b border-[#cbd5e7] flex justify-between items-center font-semibold text-[13px] text-[#131b2e]">
                <span>Log Notifications</span>
                <span className="text-[11px] text-[#004ac6] bg-white rounded px-1.5 py-0.5">3 Alerts</span>
              </div>
              <div className="divide-y divide-[#f0f0f5]">
                {notifications.map((n, idx) => (
                  <div key={idx} className="p-3 text-[12px] hover:bg-slate-50 transition-colors">
                    <p className="font-semibold text-[#131b2e]">{n.title}</p>
                    <p className="text-[#505f76] mt-0.5">{n.desc}</p>
                    <p className="text-right text-[10px] text-[#8c94a5] mt-1">{n.time}</p>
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
          className="w-8 h-8 rounded-full border border-[#cbd5e7] bg-[#eaedff] object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    </header>
  );
}
