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
        return <CheckCircle className="w-4 h-4 text-[#C5A059]" />;
      case 'warning':
        return <AlertOctagon className="w-4 h-4 text-red-400" />;
      case 'edit':
        return <FileEdit className="w-4 h-4 text-amber-400" />;
      case 'person_add':
        return <UserPlus className="w-4 h-4 text-[#C5A059]" />;
      default:
        return <CheckCircle className="w-4 h-4 text-white/50" />;
    }
  };

  const getActivityBg = (color: string) => {
    switch (color) {
      case 'primary':
        return 'bg-[#C5A059]/20';
      case 'error':
        return 'bg-red-400/25';
      case 'tertiary':
        return 'bg-amber-400/20';
      default:
        return 'bg-white/10';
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
          <h2 className="font-serif italic text-2xl tracking-normal text-white">
            Dashboard Overview
          </h2>
          <p className="text-white/60 text-[13.5px] mt-1">
            Real-time performance and resource tracking for Project Alpha.
          </p>
        </div>

        {/* Time Segment Controls */}
        <div className="flex items-center gap-1.5 bg-[#0d0d0d] border border-white/10 rounded-lg p-1">
          <button
            onClick={() => setTimeFilter('24h')}
            className={`px-3 py-1 rounded-md text-[10px] uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              timeFilter === '24h' ? 'bg-[#C5A059]/15 text-[#C5A059]' : 'text-white/40 hover:bg-white/5 hover:text-white'
            }`}
          >
            Last 24h
          </button>
          <button
            onClick={() => setTimeFilter('7d')}
            className={`px-3 py-1 rounded-md text-[10px] uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              timeFilter === '7d' ? 'bg-[#C5A059]/15 text-[#C5A059]' : 'text-white/40 hover:bg-white/5 hover:text-white'
            }`}
          >
            7 Days
          </button>
          <button
            onClick={() => setTimeFilter('30d')}
            className={`px-3 py-1 rounded-md text-[10px] uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              timeFilter === '30d' ? 'bg-[#C5A059]/15 text-[#C5A059]' : 'text-white/40 hover:bg-white/5 hover:text-white'
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* Bento Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric Card 1 */}
        <div className="bg-[#111111] p-5 rounded-xl border border-white/10 hover:border-[#C5A059]/40 transition-colors shadow-sm select-none">
          <div className="flex justify-between items-start mb-2">
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
              Total Items
            </span>
            <div className="p-2 bg-[#C5A059]/10 rounded-lg">
              <Boxes className="w-4 h-4 text-[#C5A059]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif italic text-white">
              {totalItemsMetric.toLocaleString()}
            </span>
            <span className="text-emerald-400 text-[10px] font-bold flex items-center gap-0.5 bg-emerald-500/10 px-1.5 py-0.5 rounded">
              <ArrowUp className="w-2.5 h-2.5" /> 4.2%
            </span>
          </div>
          <p className="text-white/50 text-[12px] mt-1.5 leading-tight">
            Managed stock across all areas
          </p>
        </div>

        {/* Metric Card 2 */}
        <div className="bg-[#111111] p-5 rounded-xl border border-white/10 hover:border-[#C5A059]/40 transition-colors shadow-sm select-none">
          <div className="flex justify-between items-start mb-2">
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
              Pending Issues
            </span>
            <div className="p-2 bg-red-400/10 rounded-lg">
              <AlertOctagon className="w-4 h-4 text-red-400" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif italic text-white">
              {pendingIssuesCount}
            </span>
            <span className="text-red-400 text-[10px] font-bold flex items-center gap-0.5 bg-red-400/10 px-1.5 py-0.5 rounded">
              <ArrowUp className="w-2.5 h-2.5" /> 12%
            </span>
          </div>
          <p className="text-white/50 text-[12px] mt-1.5 leading-tight">
            Requiring immediate response
          </p>
        </div>

        {/* Metric Card 3 */}
        <div className="bg-[#111111] p-5 rounded-xl border border-white/10 hover:border-[#C5A059]/40 transition-colors shadow-sm select-none">
          <div className="flex justify-between items-start mb-2">
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
              Procurement Value
            </span>
            <div className="p-2 bg-[#C5A059]/10 rounded-lg">
              <DollarSign className="w-4 h-4 text-[#C5A059]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif italic text-white">
              $284.5k
            </span>
            <span className="text-red-400 text-[10px] font-bold flex items-center gap-0.5 bg-red-400/10 px-1.5 py-0.5 rounded">
              <ArrowDown className="w-2.5 h-2.5" /> 2.1%
            </span>
          </div>
          <p className="text-white/50 text-[12px] mt-1.5 leading-tight">
            Allocated budget this term
          </p>
        </div>

        {/* Metric Card 4 */}
        <div className="bg-[#111111] p-5 rounded-xl border border-white/10 hover:border-[#C5A059]/40 transition-colors shadow-sm select-none">
          <div className="flex justify-between items-start mb-2">
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
              Active Projects
            </span>
            <div className="p-2 bg-[#C5A059]/10 rounded-lg">
              <DraftingCompass className="w-4 h-4 text-[#C5A059]" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif italic text-white">
              18
            </span>
            <span className="text-[#C5A059] text-[10px] uppercase font-bold tracking-widest bg-[#C5A059]/10 px-2 py-0.5 rounded font-sans">
              Steady
            </span>
          </div>
          <p className="text-white/50 text-[12px] mt-1.5 leading-tight">
            High-priority logistics lines
          </p>
        </div>
      </div>

      {/* Main Content Areas Row */}
      <div className="grid grid-cols-12 gap-6">
        {/* Chart Column (Completed / In Progress trends) */}
        <div className="col-span-12 lg:col-span-8 bg-[#111111] rounded-xl border border-white/10 overflow-hidden flex flex-col h-[400px] shadow-sm">
          <div className="px-5 py-4 border-b border-white/10 flex justify-between items-center bg-[#181818]">
            <h3 className="font-serif italic text-white text-[15px]">
              Service Delivery Trends
            </h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#C5A059]"></span>
                <span className="text-white/60 text-[11px] uppercase tracking-wider font-medium">Completed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white/20"></span>
                <span className="text-white/40 text-[11px] uppercase tracking-wider font-medium">In Progress</span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative p-5 bg-gradient-to-b from-[#111111] to-[#0c0c0c] flex flex-col justify-end">
            {/* Dynamic CSS Bar Chart with motion for transition effects */}
            <div className="w-full h-full flex items-end gap-3 px-2">
              {trendData[timeFilter].map((val, idx) => (
                <div key={idx} className="flex-1 flex items-end gap-1.5 h-full relative group">
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#1b1b1b] border border-white/10 text-white text-[11px] px-2.5 py-1.5 rounded shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 flex flex-col gap-0.5">
                    <span className="font-serif italic text-[#C5A059]">{months[idx]} Status</span>
                    <span>Completed: {val.completed}%</span>
                    <span>Pending: {val.inProgress}%</span>
                  </div>

                  {/* Completed Bar (Gold) */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${val.completed - 10}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="flex-1 bg-[#C5A059] rounded-t-sm hover:brightness-125 transition-all duration-150"
                  />

                  {/* In Progress Bar (Muted white hover tint) */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${val.inProgress - 5}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
                    className="flex-1 bg-white/15 rounded-t-sm hover:bg-white/25 transition-all duration-150"
                  />
                </div>
              ))}
            </div>

            {/* Simulated Axis Labels */}
            <div className="mt-4 flex justify-between px-2 text-white/40 font-mono text-[10px] uppercase tracking-wider">
              {months.map((m, idx) => (
                <span key={idx} className="w-full text-center">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity List Card */}
        <div className="col-span-12 lg:col-span-4 bg-[#111111] rounded-xl border border-white/10 overflow-hidden flex flex-col h-[400px] shadow-sm">
          <div className="px-5 py-4 border-b border-white/10 flex justify-between items-center bg-[#181818]">
            <h3 className="font-serif italic text-[15px] text-white">
              Recent Activity
            </h3>
            <span className="text-[#C5A059] text-[10px] bg-[#C5A059]/10 px-2.5 py-1 rounded font-sans font-bold uppercase tracking-[0.2em]">
              Live
            </span>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-4">
            {activities.map((act) => (
              <div
                key={act.id}
                onClick={() => onViewActivityDetails(act)}
                className="flex gap-3.5 hover:bg-white/5 rounded-lg p-1.5 -m-1.5 transition-colors cursor-pointer group"
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-full ${getActivityBg(act.color)} flex items-center justify-center`}>
                  {getActivityIcon(act.icon, act.color)}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] text-white/90 leading-tight">
                    <span className="font-bold group-hover:text-[#C5A059] transition-colors">{act.title}</span> {act.details}
                  </p>
                  <p className="text-white/40 text-[11px] mt-1 font-mono">
                    {act.time} • <span className="font-semibold text-[#C5A059]">{act.meta}</span>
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
        <div className="md:col-span-2 relative overflow-hidden rounded-xl h-[240px] flex items-end group border border-white/10 bg-[#111111]">
          <div className="absolute inset-0 z-0">
            {/* The grayscale architectural framework image hotlinked directly */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyWBhzA6k3quWWGe6uCjy9orfaf3qZQjfqpBtg-nGhI_PUeqRGQtsJuZCf27KnjvHdzmZR_gIcS-D71CZag5FGlGh8i4majnjvD7NF4fkC4DJq8CCr58JfmkIc2DOMK1RwyCmCyn549tjykKxZFt4JQQCS7xpV4RCt2bxfQ5QiN6BODG0qWSK_aG0hYNXVKIjYnemHp8QgbedeiqN4IbO-IiP6D1caDRQAdLp2LTjnfF2Rr8oyD6Wa1PqMxANLRplD0m1Wgt0ITg"
              alt="Downtown Phase 3 Construction frameworks"
              className="w-full h-full object-cover opacity-15 filter grayscale group-hover:scale-[1.02] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Soft background tint */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/75 to-transparent"></div>
          </div>

          <div className="relative z-10 p-6 w-full flex justify-between items-end">
            <div>
              <span className="inline-block px-3 py-1 rounded bg-[#C5A059] text-black text-[10px] font-bold tracking-widest uppercase mb-3">
                Featured Project
              </span>
              <h3 className="font-serif italic text-2xl text-white leading-tight mb-2">
                Downtown Phase 3 Expansion
              </h3>

              {/* Completion stats & face piles */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full border-2 border-[#111111] bg-slate-300 overflow-hidden">
                    <img src={HOTLINKS.projectManager} alt="Site Coordinator" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-7 h-7 rounded-full border-2 border-[#111111] bg-slate-400 overflow-hidden">
                    <img src={HOTLINKS.siteManager} alt="Structure Engineer" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-7 h-7 rounded-full border-2 border-[#111111] bg-slate-500 overflow-hidden">
                    <img src={HOTLINKS.admin} alt="Architect Lead" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-7 h-7 rounded-full border-2 border-[#111111] bg-[#C5A059]/10 flex items-center justify-center text-[9px] text-[#C5A059] font-bold">
                    +12
                  </div>
                </div>
                <span className="text-white/50 text-[11px] bg-white/10 border border-white/5 uppercase tracking-widest px-2 py-0.5 rounded">
                  84% Completion Rate
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowProjectDetails(true)}
              className="bg-white hover:bg-white/90 text-black px-5 py-2.5 rounded text-[10px] uppercase tracking-widest font-bold border-none transition-all hover:scale-105 active:scale-95 shadow-lg cursor-pointer whitespace-nowrap"
            >
              Project Details
            </button>
          </div>
        </div>

        {/* Right Card: Critical Stock with PO trigger */}
        <div className="bg-[#0c0c0c] border border-white/10 text-white p-6 rounded-xl flex flex-col justify-between shadow-lg relative overflow-hidden before:absolute before:inset-0 before:bg-linear-to-tr before:from-[#C5A059]/5 before:to-transparent">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-[#C5A059]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                Critical Stock
              </span>
            </div>
            <h4 className="text-xl font-serif italic text-white mb-2">
              Warehouse Gamma
            </h4>
            <p className="text-white/60 text-[13px] leading-relaxed">
              3 critical items are currently below the safety threshold. Urgent action required to generate procurement orders.
            </p>
          </div>

          <button
            onClick={onGeneratePO}
            className="mt-6 w-full py-2.5 bg-[#C5A059] hover:bg-[#C5A059]/90 text-black rounded-lg text-[10px] uppercase tracking-[0.2em] font-bold transition-all hover:scale-[1.01] active:scale-95 cursor-pointer shadow-md"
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
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-[#111111] rounded-xl shadow-2xl border border-white/10 w-full max-w-sm p-6 relative z-10 text-white"
            >
              <div className="mb-4">
                <span className="text-[9px] bg-[#C5A059]/10 text-[#C5A059] uppercase font-extrabold px-2 py-0.5 rounded tracking-widest">
                  Site Status Breakdown
                </span>
                <h4 className="text-xl font-serif italic text-white mt-2">
                  Downtown Phase 3 Expansion
                </h4>
              </div>

              <div className="space-y-3.5 text-[13px]">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-white/40 uppercase tracking-wider text-[11px]">Location:</span>
                  <span className="font-semibold text-white">Sector B, Block 4-D</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-white/40 uppercase tracking-wider text-[11px]">Lead Engineer:</span>
                  <span className="font-semibold text-white">Sarah Peterson</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-white/40 uppercase tracking-wider text-[11px]">Procurement Spent:</span>
                  <span className="font-semibold text-white font-mono">$184,200.00</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-white/40 uppercase tracking-wider text-[11px]">Logistics Flow:</span>
                  <span className="font-semibold text-emerald-400">High (94%)</span>
                </div>
                <div className="flex flex-col gap-1.5 pt-1">
                  <div className="flex justify-between text-xs font-bold text-white/50">
                    <span>COMPLETION RATE:</span>
                    <span>84%</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-[#C5A059] w-[84%] rounded-full"></div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowProjectDetails(false)}
                className="mt-6 w-full py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer"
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
