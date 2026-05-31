import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Boxes,
  AlertOctagon,
  TrendingDown,
  TrendingUp,
  DraftingCompass,
  ArrowUp,
  ArrowDown,
  CheckCircle,
  FileEdit,
  UserPlus,
  DollarSign,
  ChevronRight,
  ExternalLink,
  Zap
} from 'lucide-react';
import { InventoryItem, OpenIssue, ActivityItem } from '../types';
import { HOTLINKS } from '../data';

interface DashboardViewProps {
  items: InventoryItem[];
  issues: OpenIssue[];
  activities: ActivityItem[];
  onOpenBulkModal: () => void;
  onGeneratePO: () => void;
  onViewActivityDetails: (activity: ActivityItem) => void;
}

export default function DashboardView({
  items,
  issues,
  activities,
  onOpenBulkModal,
  onGeneratePO,
  onViewActivityDetails,
}: DashboardViewProps) {
  const [timeFilter, setTimeFilter] = useState<'24h' | '7d' | '30d'>('24h');
  const [showProjectDetails, setShowProjectDetails] = useState(false);

  // Dynamic calculations
  const totalStockCount = items.reduce((sum, item) => sum + item.stockLevel, 0);
  const totalItemsMetric = 12602 + totalStockCount; // Base offset to align with screenshot

  const pendingIssuesCount = 39 + issues.length; // Align with base photo showing 42

  // Render icons dynamically
  const getActivityIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case 'check_circle':
        return <CheckCircle className="w-4 h-4 text-[#004ac6]" />;
      case 'warning':
        return <AlertOctagon className="w-4 h-4 text-[#ba1a1a]" />;
      case 'edit':
        return <FileEdit className="w-4 h-4 text-[#943700]" />;
      case 'person_add':
        return <UserPlus className="w-4 h-4 text-[#004ac6]" />;
      default:
        return <CheckCircle className="w-4 h-4 text-[#505f76]" />;
    }
  };

  const getActivityBg = (color: string) => {
    switch (color) {
      case 'primary':
        return 'bg-[#004ac6]/10';
      case 'error':
        return 'bg-[#ba1a1a]/10';
      case 'tertiary':
        return 'bg-[#943700]/10';
      default:
        return 'bg-[#505f76]/10';
    }
  };

  // Service delivery simulated trending heights for filters
  const trendData = {
    '24h': [
      { completed: 65, inProgress: 40 },
      { completed: 85, inProgress: 55 },
      { completed: 70, inProgress: 30 },
      { completed: 95, inProgress: 45 },
      { completed: 60, inProgress: 25 },
      { completed: 75, inProgress: 50 },
    ],
    '7d': [
      { completed: 45, inProgress: 60 },
      { completed: 70, inProgress: 50 },
      { completed: 90, inProgress: 45 },
      { completed: 80, inProgress: 65 },
      { completed: 55, inProgress: 35 },
      { completed: 85, inProgress: 40 },
    ],
    '30d': [
      { completed: 80, inProgress: 30 },
      { completed: 65, inProgress: 70 },
      { completed: 75, inProgress: 55 },
      { completed: 90, inProgress: 40 },
      { completed: 85, inProgress: 45 },
      { completed: 95, inProgress: 60 },
    ],
  };

  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];

  return (
    <div className="space-y-6">
      {/* Page Header Area */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#131b2e]">
            Dashboard Overview
          </h2>
          <p className="text-[#505f76] text-[14px] mt-0.5">
            Real-time performance and resource tracking for Project Alpha.
          </p>
        </div>

        {/* Time Segment Controls */}
        <div className="flex items-center gap-1.5 bg-white border border-[#c3c6d7] rounded-lg p-1">
          <button
            onClick={() => setTimeFilter('24h')}
            className={`px-3 py-1 rounded-md text-[12px] font-semibold transition-all cursor-pointer ${
              timeFilter === '24h' ? 'bg-[#eaedff] text-[#004ac6]' : 'text-[#505f76] hover:bg-[#f2f3ff]'
            }`}
          >
            Last 24h
          </button>
          <button
            onClick={() => setTimeFilter('7d')}
            className={`px-3 py-1 rounded-md text-[12px] font-semibold transition-all cursor-pointer ${
              timeFilter === '7d' ? 'bg-[#eaedff] text-[#004ac6]' : 'text-[#505f76] hover:bg-[#f2f3ff]'
            }`}
          >
            7 Days
          </button>
          <button
            onClick={() => setTimeFilter('30d')}
            className={`px-3 py-1 rounded-md text-[12px] font-semibold transition-all cursor-pointer ${
              timeFilter === '30d' ? 'bg-[#eaedff] text-[#004ac6]' : 'text-[#505f76] hover:bg-[#f2f3ff]'
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* Bento Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric Card 1 */}
        <div className="bg-white p-5 rounded-xl border border-[#c3c6d7] hover:border-[#004ac6] transition-colors shadow-sm select-none">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[#505f76] text-[12px] font-bold uppercase tracking-wider">
              Total Items
            </span>
            <div className="p-2 bg-[#eaedff] rounded-lg">
              <Boxes className="w-5 h-5 text-[#004ac6]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-[#131b2e]">
              {totalItemsMetric.toLocaleString()}
            </span>
            <span className="text-emerald-600 text-[12px] font-bold flex items-center gap-0.5 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUp className="w-3 h-3" /> 4.2%
            </span>
          </div>
          <p className="text-[#505f76] text-[13px] mt-1.5 leading-tight">
            Managed stock across all areas
          </p>
        </div>

        {/* Metric Card 2 */}
        <div className="bg-white p-5 rounded-xl border border-[#c3c6d7] hover:border-[#004ac6] transition-colors shadow-sm select-none">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[#505f76] text-[12px] font-bold uppercase tracking-wider">
              Pending Issues
            </span>
            <div className="p-2 bg-[#ffdad6] rounded-lg">
              <AlertOctagon className="w-5 h-5 text-[#ba1a1a]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-[#131b2e]">
              {pendingIssuesCount}
            </span>
            <span className="text-[#ba1a1a] text-[12px] font-bold flex items-center gap-0.5 bg-[#ffdad6]/40 px-1.5 py-0.5 rounded">
              <ArrowUp className="w-3 h-3" /> 12%
            </span>
          </div>
          <p className="text-[#505f76] text-[13px] mt-1.5 leading-tight">
            Requiring immediate response
          </p>
        </div>

        {/* Metric Card 3 */}
        <div className="bg-white p-5 rounded-xl border border-[#c3c6d7] hover:border-[#004ac6] transition-colors shadow-sm select-none">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[#505f76] text-[12px] font-bold uppercase tracking-wider">
              Procurement Value
            </span>
            <div className="p-2 bg-[#ffdbcd] rounded-lg">
              <DollarSign className="w-5 h-5 text-[#943700]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-[#131b2e]">
              $284.5k
            </span>
            <span className="text-[#ba1a1a] text-[12px] font-bold flex items-center gap-0.5 bg-[#ffdad6]/40 px-1.5 py-0.5 rounded">
              <ArrowDown className="w-3 h-3" /> 2.1%
            </span>
          </div>
          <p className="text-[#505f76] text-[13px] mt-1.5 leading-tight">
            Allocated budget this term
          </p>
        </div>

        {/* Metric Card 4 */}
        <div className="bg-white p-5 rounded-xl border border-[#c3c6d7] hover:border-[#004ac6] transition-colors shadow-sm select-none">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[#505f76] text-[12px] font-bold uppercase tracking-wider">
              Active Projects
            </span>
            <div className="p-2 bg-[#eaedff] rounded-lg">
              <DraftingCompass className="w-5 h-5 text-[#004ac6]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-[#131b2e]">
              18
            </span>
            <span className="text-[#004ac6] text-[12px] bg-[#eaedff] px-1.5 py-0.5 rounded font-bold leading-none">
              Steady
            </span>
          </div>
          <p className="text-[#505f76] text-[13px] mt-1.5 leading-tight">
            High-priority logistics lines
          </p>
        </div>
      </div>

      {/* Main Content Areas Row */}
      <div className="grid grid-cols-12 gap-6">
        {/* Chart Column (Completed / In Progress trends) */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-xl border border-[#c3c6d7] overflow-hidden flex flex-col h-[400px] shadow-sm">
          <div className="px-5 py-4 border-b border-[#c3c6d7] flex justify-between items-center bg-[#faf8ff]">
            <h3 className="text-[15px] font-semibold text-[#131b2e]">
              Service Delivery Trends
            </h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#004ac6]"></span>
                <span className="text-[#505f76] text-[12px] font-medium">Completed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#b7c8e1]"></span>
                <span className="text-[#505f76] text-[12px] font-medium">In Progress</span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative p-5 bg-gradient-to-b from-white to-[#f2f3ff] flex flex-col justify-end">
            {/* Dynamic CSS Bar Chart with motion for transition effects */}
            <div className="w-full h-full flex items-end gap-3 px-2">
              {trendData[timeFilter].map((val, idx) => (
                <div key={idx} className="flex-1 flex items-end gap-1.5 h-full relative group">
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#283044] text-white text-[11px] px-2.5 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 flex flex-col gap-0.5">
                    <span className="font-semibold">{months[idx]} Status</span>
                    <span>Completed: {val.completed}%</span>
                    <span>Pending: {val.inProgress}%</span>
                  </div>

                  {/* Completed Bar (Blue) */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${val.completed - 10}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="flex-1 bg-[#004ac6] rounded-t-sm hover:brightness-115 transition-all duration-150"
                  />

                  {/* In Progress Bar (Muted slate/blue) */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${val.inProgress - 5}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
                    className="flex-1 bg-[#b7c8e1] rounded-t-sm hover:brightness-105 transition-all duration-150"
                  />
                </div>
              ))}
            </div>

            {/* Simulated Axis Labels */}
            <div className="mt-4 flex justify-between px-2 text-[#505f76] font-mono text-[11px]">
              {months.map((m, idx) => (
                <span key={idx} className="w-full text-center">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity List Card */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-xl border border-[#c3c6d7] overflow-hidden flex flex-col h-[400px] shadow-sm">
          <div className="px-5 py-4 border-b border-[#c3c6d7] flex justify-between items-center bg-[#faf8ff]">
            <h3 className="text-[15px] font-semibold text-[#131b2e]">
              Recent Activity
            </h3>
            <span className="text-[#8c94a5] text-[11px] bg-slate-100 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
              Live
            </span>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-4">
            {activities.map((act) => (
              <div
                key={act.id}
                onClick={() => onViewActivityDetails(act)}
                className="flex gap-3.5 hover:bg-slate-50 rounded-lg p-1.5 -m-1.5 transition-colors cursor-pointer group"
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-full ${getActivityBg(act.color)} flex items-center justify-center`}>
                  {getActivityIcon(act.icon, act.color)}
                </div>
                <div className="min-w-0">
                  <p className="text-[13.5px] text-[#131b2e] leading-tight">
                    <span className="font-bold group-hover:text-[#004ac6] transition-colors">{act.title}</span> {act.details}
                  </p>
                  <p className="text-[#505f76] text-[12px] mt-0.5">
                    {act.time} • <span className="font-semibold text-slate-400">{act.meta}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Section: Featured Project & Critical Stock Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Card: Featured Project Highlight with realistic construction background */}
        <div className="md:col-span-2 relative overflow-hidden rounded-xl h-[240px] flex items-end shadow-sm group border border-slate-300">
          <div className="absolute inset-0 z-0">
            {/* The grayscale architectural framework image hotlinked directly */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyWBhzA6k3quWWGe6uCjy9orfaf3qZQjfqpBtg-nGhI_PUeqRGQtsJuZCf27KnjvHdzmZR_gIcS-D71CZag5FGlGh8i4majnjvD7NF4fkC4DJq8CCr58JfmkIc2DOMK1RwyCmCyn549tjykKxZFt4JQQCS7xpV4RCt2bxfQ5QiN6BODG0qWSK_aG0hYNXVKIjYnemHp8QgbedeiqN4IbO-IiP6D1caDRQAdLp2LTjnfF2Rr8oyD6Wa1PqMxANLRplD0m1Wgt0ITg"
              alt="Downtown Phase 3 Construction frameworks"
              className="w-full h-full object-cover opacity-20 filter grayscale group-hover:scale-[1.02] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Soft background tint */}
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-[#faf8ff]/10"></div>
          </div>

          <div className="relative z-10 p-6 w-full flex justify-between items-end">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded bg-[#004ac6] text-white text-[10px] font-bold tracking-wider uppercase mb-2">
                Featured Project
              </span>
              <h3 className="font-sans text-xl font-bold text-[#131b2e] leading-tight mb-2">
                Downtown Phase 3 Expansion
              </h3>

              {/* Completion stats & face piles */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-300 overflow-hidden">
                    <img src={HOTLINKS.projectManager} alt="Site Coordinator" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-400 overflow-hidden">
                    <img src={HOTLINKS.siteManager} alt="Structure Engineer" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-500 overflow-hidden">
                    <img src={HOTLINKS.admin} alt="Architect Lead" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-[#dbe1ff] flex items-center justify-center text-[9px] text-[#004ac6] font-bold shadow-sm">
                    +12
                  </div>
                </div>
                <span className="text-[#505f76] text-[12px] font-semibold bg-white/60 px-2 py-0.5 rounded">
                  84% Completion Rate
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowProjectDetails(true)}
              className="bg-white hover:bg-[#eaedff] text-[#004ac6] px-4 py-2 rounded-lg text-[12px] font-bold border border-[#e2e7ff] transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer whitespace-nowrap"
            >
              Project Details
            </button>
          </div>
        </div>

        {/* Right Card: Critical Stock with PO trigger */}
        <div className="bg-[#283044] text-white p-6 rounded-xl flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-[#ffb596]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#ffdbcd]">
                Critical Stock
              </span>
            </div>
            <h4 className="text-lg font-bold text-[#faf8ff] mb-1.5">
              Warehouse Gamma
            </h4>
            <p className="text-slate-350 text-[13px] leading-relaxed">
              3 critical items are currently below the safety threshold. Urgent action required to generate procurement orders.
            </p>
          </div>

          <button
            onClick={onGeneratePO}
            className="mt-6 w-full py-2.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white rounded-lg text-[12px] font-bold transition-all hover:scale-[1.01] active:scale-95 cursor-pointer shadow-md"
          >
            Generate PO
          </button>
        </div>
      </div>

      {/* Project Details Modal / Overlay */}
      <AnimatePresence>
        {showProjectDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProjectDetails(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-xl shadow-2xl border border-[#cbd5e7] w-full max-w-md p-6 relative z-10 font-sans"
            >
              <div className="mb-4">
                <span className="text-[10px] bg-[#eaedff] text-[#004ac6] uppercase font-extrabold px-2 py-0.5 rounded tracking-widest">
                  Site Status Breakdown
                </span>
                <h4 className="text-lg font-bold text-[#131b2e] mt-2">
                  Downtown Phase 3 Expansion
                </h4>
              </div>

              <div className="space-y-3 text-[13px]">
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-[#505f76]">Location:</span>
                  <span className="font-semibold text-slate-800">Sector B, Block 4-D</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-[#505f76]">Lead Engineer:</span>
                  <span className="font-semibold text-slate-800">Sarah Peterson</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-[#505f76]">Procurement Spent:</span>
                  <span className="font-semibold text-slate-850 font-mono">$184,200.00</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-[#505f76]">Logistics Flow Rate:</span>
                  <span className="font-semibold text-emerald-600">High (94%)</span>
                </div>
                <div className="flex flex-col gap-1 pt-1">
                  <div className="flex justify-between text-xs font-bold text-[#505f76]">
                    <span>COMPLETION RATE:</span>
                    <span>84%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#004ac6] w-[84%] rounded-full"></div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowProjectDetails(false)}
                className="mt-6 w-full py-2 bg-slate-100 hover:bg-slate-200 text-[#505f76] rounded-lg text-xs font-bold transition-all"
              >
                Dismiss Details
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
