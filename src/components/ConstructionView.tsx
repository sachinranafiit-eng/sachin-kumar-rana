import { useState, Dispatch, SetStateAction } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertTriangle,
  MoreVertical,
  Check,
  Eye,
  TrendingUp,
  Award,
  Users2,
  HeartPulse,
  Trash2,
  Plus,
  CheckCircle2
} from 'lucide-react';
import { OpenIssue, ProcurementItem, Category, ActivityItem } from '../types';
import { VENDORS } from '../data';

interface ConstructionViewProps {
  issues: OpenIssue[];
  setIssues: Dispatch<SetStateAction<OpenIssue[]>>;
  procurements: ProcurementItem[];
  setProcurements: Dispatch<SetStateAction<ProcurementItem[]>>;
  addActivity: (title: string, details: string, icon: string, color: 'primary' | 'error' | 'tertiary' | 'success') => void;
  showToast: (msg: string) => void;
}

export default function ConstructionView({
  issues,
  setIssues,
  procurements,
  setProcurements,
  addActivity,
  showToast,
}: ConstructionViewProps) {
  const [selectedIssueMenu, setSelectedIssueMenu] = useState<string | null>(null);
  const [selectedCardIds, setSelectedCardIds] = useState<string[]>([]);
  const [isProcessingBulk, setIsProcessingBulk] = useState(false);

  // Toggle Procurement Card selection
  const handleCheckboxChange = (id: string) => {
    if (selectedCardIds.includes(id)) {
      setSelectedCardIds(selectedCardIds.filter((cid) => cid !== id));
    } else {
      setSelectedCardIds([...selectedCardIds, id]);
    }
  };

  // Issue Action Handlers
  const handleIssuePriorityChange = (id: string, value: 'CRITICAL' | 'HIGH' | 'MEDIUM') => {
    setIssues(issues.map(iss => iss.id === id ? { ...iss, priority: value } : iss));
    showToast(`Issue ${id} priority escalated to ${value}`);
  };

  const handleResolveIssue = (id: string, subject: string) => {
    setIssues(issues.filter(iss => iss.id !== id));
    addActivity('Issue Resolved:', `"${subject}" (#${id}) closed as fully resolved.`, 'check_circle', 'success');
    showToast(`Issue ${id} marked as resolved!`);
    setSelectedIssueMenu(null);
  };

  // Procurement Card Action Handlers
  const handleApprovePO = (item: ProcurementItem) => {
    setProcurements(procurements.filter(p => p.id !== item.id));
    addActivity('Alex Rivera', `approved purchase order for ${item.name} (${item.qty} units)`, 'check_circle', 'primary');
    showToast(`Purchase order approved: ${item.name}`);
    setSelectedCardIds(selectedCardIds.filter(id => id !== item.id));
  };

  // Bulk approval action handler
  const handleBulkApprove = () => {
    if (selectedCardIds.length === 0) {
      showToast('No procurement items selected for bulk approval!');
      return;
    }

    setIsProcessingBulk(true);

    setTimeout(() => {
      const itemsToApprove = procurements.filter(p => selectedCardIds.includes(p.id));
      setProcurements(procurements.filter(p => !selectedCardIds.includes(p.id)));

      itemsToApprove.forEach(item => {
        addActivity('Bulk Approved', `${item.name} (${item.qty} units) approved in batch.`, 'check_circle', 'primary');
      });

      showToast(`Batch approved successfully for ${itemsToApprove.length} items`);
      setSelectedCardIds([]);
      setIsProcessingBulk(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Top action header bar from image 2 */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-serif italic text-2xl tracking-normal text-white">
            Construction Service: Items &amp; Logistics
          </h2>
          <p className="text-white/60 text-[13.5px] mt-1">
            Managing active structural issues and material procurement for Phase 4.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              setIssues([
                ...issues,
                { id: `#ISS-${Math.floor(8000 + Math.random()*1999)}`, subject: 'Structural Steel Microcrack', reportedBy: 'Sarah Peterson', location: 'Section B, Girder 12', priority: 'HIGH' }
              ]);
              showToast('Synthesized new site issue reporting!');
            }}
            className="bg-transparent border border-white/20 text-white px-4 py-2 rounded-lg text-[11px] uppercase tracking-wider font-semibold hover:bg-white/5 flex items-center gap-2 transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-white/50" />
            Report Issue
          </button>
          
          <button
            onClick={handleBulkApprove}
            disabled={isProcessingBulk || selectedCardIds.length === 0}
            className={`px-4 py-2 rounded-lg text-[11px] uppercase tracking-wider font-bold flex items-center gap-2 transition-all shadow-sm active:scale-95 cursor-pointer ${
              selectedCardIds.length > 0
                ? 'bg-[#C5A059] hover:bg-[#C5A059]/90 text-black'
                : 'bg-white/5 text-white/25 border border-white/5 cursor-not-allowed'
            }`}
          >
            {isProcessingBulk ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5 text-black" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Processing...
              </>
            ) : (
              <>
                <Check className="w-3.5 h-3.5" />
                Bulk Approve ({selectedCardIds.length})
              </>
            )}
          </button>
        </div>
      </div>

      {/* Grid containing open issues and pending procurement cards */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left column: Open issues (8 Columns) */}
        <div className="col-span-12 lg:col-span-8 flex flex-col">
          <div className="bg-[#111111] border border-white/10 rounded-xl overflow-hidden shadow-sm flex-1">
            <div className="px-5 py-4 border-b border-white/10 bg-[#181818] flex justify-between items-center select-none">
              <h3 className="font-serif italic text-[15px] text-white flex items-center gap-2">
                <AlertTriangle className="w-4.5 h-4.5 text-red-400" />
                Open Issues
              </h3>
              <span className="bg-red-500/10 text-red-400 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 border border-red-500/10 rounded">
                {issues.length} Pending
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/[0.02] border-b border-white/10 text-[10px] font-bold uppercase tracking-wider text-white/40 select-none">
                    <th className="px-5 py-3.5 w-24">Issue ID</th>
                    <th className="px-5 py-3.5">Subject</th>
                    <th className="px-5 py-3.5">Location</th>
                    <th className="px-5 py-3.5 w-32">Priority</th>
                    <th className="px-5 py-3.5 w-16 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <AnimatePresence initial={false}>
                    {issues.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-5 py-12 text-center text-white/50 text-sm">
                          <CheckCircle2 className="w-8 h-8 text-[#C5A059] mx-auto mb-2" />
                          No pending site issues reported. Everything is performing within specs!
                        </td>
                      </tr>
                    ) : (
                      issues.map((iss) => (
                        <motion.tr
                          key={iss.id}
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0, x: -15, height: 0 }}
                          className="hover:bg-white/5 transition-colors group relative"
                        >
                          {/* ID string with Monospace font */}
                          <td className="px-5 py-4 font-mono text-[11px] text-white/40">
                            {iss.id}
                          </td>

                          {/* Subject details */}
                          <td className="px-5 py-4">
                            <p className="text-[13.5px] font-semibold text-white/90">
                              {iss.subject}
                            </p>
                            <span className="text-[11px] text-white/40 mt-1 block">
                              Reported by: <span className="font-semibold text-[#C5A059]">{iss.reportedBy}</span>
                            </span>
                          </td>

                          {/* Location details */}
                          <td className="px-5 py-4 text-[13px] text-white/60">
                            {iss.location}
                          </td>

                          {/* Priority dropdown editor with visual indicators */}
                          <td className="px-5 py-4">
                            <select
                              value={iss.priority}
                              onChange={(e) => handleIssuePriorityChange(iss.id, e.target.value as any)}
                              className={`text-[10px] font-bold px-3 py-1 bg-zinc-900 border border-white/10 rounded cursor-pointer transition-all ${
                                iss.priority === 'CRITICAL'
                                  ? 'text-red-400 bg-red-450/10 border-red-400/20'
                                  : iss.priority === 'HIGH'
                                  ? 'text-amber-400 bg-amber-450/10 border-amber-400/20'
                                  : 'text-[#C5A059] bg-[#C5A059]/10 border-[#C5A059]/20'
                              }`}
                            >
                              <option value="CRITICAL" className="bg-[#111] text-white">CRITICAL</option>
                              <option value="HIGH" className="bg-[#111] text-white">HIGH</option>
                              <option value="MEDIUM" className="bg-[#111] text-white">MEDIUM</option>
                            </select>
                          </td>

                          {/* Actions Popover Trigger Column */}
                          <td className="px-5 py-4 text-right relative">
                            <button
                              aria-label="More actions"
                              onClick={() => setSelectedIssueMenu(selectedIssueMenu === iss.id ? null : iss.id)}
                              className="text-white/40 hover:text-[#C5A059] p-1 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </button>

                            {/* Dropdown micro-menu */}
                            {selectedIssueMenu === iss.id && (
                              <>
                                <div
                                  className="fixed inset-0 z-30"
                                  onClick={() => setSelectedIssueMenu(null)}
                                />
                                <div className="absolute right-5 mt-1 w-36 bg-[#151515] rounded-lg border border-white/10 shadow-2xl py-1.5 z-40 text-left">
                                  <button
                                    onClick={() => handleResolveIssue(iss.id, iss.subject)}
                                    className="w-full text-left px-3 py-2 hover:bg-white/5 hover:text-[#C5A059] text-[11px] uppercase tracking-wide font-semibold text-white flex items-center gap-2 cursor-pointer"
                                  >
                                    <Check className="w-3.5 h-3.5 text-[#C5A059]" />
                                    Mark Resolved
                                  </button>
                                  <button
                                    onClick={() => {
                                      showToast(`Dispatch signal sent for issue ${iss.id}`);
                                      setSelectedIssueMenu(null);
                                    }}
                                    className="w-full text-left px-3 py-2 hover:bg-white/5 hover:text-white text-[11px] uppercase tracking-wide text-white/70 flex items-center gap-2 cursor-pointer"
                                  >
                                    <Users2 className="w-3.5 h-3.5 text-white/30" />
                                    Dispatch Crew
                                  </button>
                                </div>
                              </>
                            )}
                          </td>
                        </motion.tr>
                      ))
                    )}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right column: Pending Procurement (4 Columns) */}
        <div className="col-span-12 lg:col-span-4 flex flex-col">
          <div className="bg-[#111111] border border-white/10 rounded-xl p-5 shadow-sm flex flex-col flex-1 h-full">
            <div className="flex justify-between items-center mb-5 select-none">
              <h3 className="font-serif italic text-[15px] text-white flex items-center gap-2">
                <ShoppingCartIcon text="shopping_cart" />
                Pending Procurement
              </h3>
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#C5A059] bg-[#C5A059]/10 px-2.5 py-1 rounded">
                Active Orders
              </span>
            </div>

            <div className="space-y-4 flex-1">
              <AnimatePresence initial={false}>
                {procurements.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 text-white/40 text-xs">
                    <CheckCircle2 className="w-10 h-10 text-[#C5A059] mb-2" />
                    All pending purchases are approved and reconciled. Great work!
                  </div>
                ) : (
                  procurements.map((p) => {
                    const isSelected = selectedCardIds.includes(p.id);
                    return (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className={`p-4 rounded-xl border transition-all duration-15 select-none ${
                          isSelected
                            ? 'border-[#C5A059] bg-[#C5A059]/15 shadow-md ring-2 ring-[#C5A059]/10'
                            : 'bg-[#151515] border-white/10 hover:border-[#C5A059]/30'
                        }`}
                      >
                        {/* Top info and checkbox */}
                        <div className="flex justify-between items-start mb-2.5">
                          <span
                            className={`text-[8px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-widest ${
                              p.urgency === 'URGENT'
                                ? 'bg-red-500 text-white'
                                : 'bg-white/5 text-white/50 border border-white/10'
                            }`}
                          >
                            {p.urgency}
                          </span>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleCheckboxChange(p.id)}
                            className="rounded text-[#C5A059] border-white/20 focus:ring-[#C5A059] h-4.5 w-4.5 cursor-pointer bg-transparent"
                          />
                        </div>

                        {/* Title */}
                        <h4 className="text-[13.5px] font-serif italic text-white tracking-tight leading-tight mb-2">
                          {p.name}
                        </h4>

                        {/* Quantity and Price tag */}
                        <div className="flex items-center justify-between border-t border-white/5 pt-3">
                          <span className="text-white/40 text-[12px] font-medium">
                            Qty: <span className="font-bold text-white">{p.qty}</span>
                          </span>
                          <span className="font-mono text-[#C5A059] font-extrabold text-[13.5px]">
                            ${p.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>

                        {/* Action triggers */}
                        <div className="mt-4 flex gap-2">
                          <button
                            onClick={() => handleApprovePO(p)}
                            className="flex-1 py-1.5 bg-[#C5A059]/15 text-[#C5A059] text-[10px] uppercase tracking-widest font-bold rounded-lg hover:bg-[#C5A059]/25 transition-all cursor-pointer active:scale-95"
                          >
                            Approve
                          </button>
                          <button
                            aria-label="View procurement spec details"
                            className="p-1.5 border border-white/10 text-white/50 bg-transparent hover:bg-white/5 hover:text-[#C5A059] rounded-md transition-all cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Footer statistics block matching exact layout 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 select-none font-sans">
        {/* Analytics card 1: Monthly Spend */}
        <div className="bg-[#111111] p-5 border border-white/10 rounded-xl">
          <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
            Monthly Spend
          </p>
          <p className="text-3xl font-serif italic text-white mt-1">
            $284,500
          </p>
          <p className="text-emerald-400 text-[10px] uppercase tracking-wider font-bold mt-3 flex items-center gap-1 bg-emerald-500/10 py-1 px-2 rounded w-fit">
            <TrendingUp className="w-3.5 h-3.5" />
            12% vs last term
          </p>
        </div>

        {/* Analytics card 2: Resolved Issues */}
        <div className="bg-[#111111] p-5 border border-white/10 rounded-xl">
          <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
            Resolved Issues
          </p>
          <p className="text-3xl font-serif italic text-white mt-1">
            84
          </p>
          <p className="text-[#C5A059] text-[10px] uppercase tracking-wider font-bold mt-3 flex items-center gap-1 bg-[#C5A059]/10 py-1 px-2 rounded w-fit">
            <Award className="w-3.5 h-3.5" />
            Goal: 100/mo
          </p>
        </div>

        {/* Analytics card 3: Active Vendors face pile */}
        <div className="bg-[#111111] p-5 border border-white/10 rounded-xl">
          <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
            Active Vendors
          </p>
          <p className="text-3xl font-serif italic text-white mt-1">
            22
          </p>
          <div className="flex -space-x-2 mt-3.5">
            {VENDORS.map((v) => (
              <img
                key={v.id}
                src={v.avatar}
                alt={v.name}
                title={`${v.name} - ${v.role}`}
                className="w-7.5 h-7.5 rounded-full border-2 border-[#111111] object-cover"
                referrerPolicy="no-referrer"
              />
            ))}
            <div className="w-7.5 h-7.5 rounded-full bg-[#C5A059]/10 border-2 border-[#111111] flex items-center justify-center text-[9px] font-extrabold text-[#C5A059]">
              +19
            </div>
          </div>
        </div>

        {/* Analytics card 4: Project Health */}
        <div className="bg-[#111111] p-5 border border-white/10 rounded-xl relative overflow-hidden group">
          <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
            Project Health
          </p>
          <p className="text-3xl font-serif italic text-white mt-1">
            94%
          </p>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-4">
            <div className="bg-[#C5A059] h-full rounded-full transition-all duration-1000 w-[94%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Inline material symbol translator SVG or Icon box
function ShoppingCartIcon({ text }: { text: string }) {
  return (
    <div className="p-1 bg-[#C5A059]/10 rounded-md">
      <svg className="w-4.5 h-4.5 text-[#C5A059]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    </div>
  );
}

