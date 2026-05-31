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
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#131b2e]">
            Construction Service: Items &amp; Logistics
          </h2>
          <p className="text-[#505f76] text-[14px] mt-0.5">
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
            className="bg-white border border-[#c3c6d7] text-[#131b2e] px-4 py-2 rounded-lg text-[13px] font-semibold hover:bg-slate-50 flex items-center gap-2 transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#737686]" />
            Report Issue
          </button>
          
          <button
            onClick={handleBulkApprove}
            disabled={isProcessingBulk || selectedCardIds.length === 0}
            className={`px-4 py-2 rounded-lg text-[13px] font-semibold flex items-center gap-2 transition-all shadow-sm active:scale-95 cursor-pointer ${
              selectedCardIds.length > 0
                ? 'bg-[#004ac6] hover:bg-[#003ea8] text-white'
                : 'bg-slate-150 text-slate-400 border border-slate-200 cursor-not-allowed'
            }`}
          >
            {isProcessingBulk ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Processing...
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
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
          <div className="bg-white border border-[#c3c6d7] rounded-xl overflow-hidden shadow-sm flex-1">
            <div className="px-5 py-4 border-b border-[#e2e7ff] bg-[#faf8ff] flex justify-between items-center select-none">
              <h3 className="text-[14.5px] font-bold text-[#131b2e] flex items-center gap-2">
                <AlertTriangle className="w-4.5 h-4.5 text-[#ba1a1a]" />
                Open Issues
              </h3>
              <span className="bg-[#ba1a1a] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                {issues.length} Pending
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-[#e2e7ff] text-[12px] font-bold uppercase tracking-wider text-[#505f76] select-none">
                    <th className="px-5 py-3.5 w-24">Issue ID</th>
                    <th className="px-5 py-3.5">Subject</th>
                    <th className="px-5 py-3.5">Location</th>
                    <th className="px-5 py-3.5 w-32">Priority</th>
                    <th className="px-5 py-3.5 w-16 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0f2ff]">
                  <AnimatePresence initial={false}>
                    {issues.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-5 py-12 text-center text-[#505f76] text-sm">
                          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                          No pending site issues reported. Everything is performing within specs!
                        </td>
                      </tr>
                    ) : (
                      issues.map((iss) => (
                        <motion.tr
                          key={iss.id}
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0, x: -15, height: 0 }}
                          className="hover:bg-[#f2f3ff]/40 transition-colors group relative"
                        >
                          {/* ID string with Monospace font */}
                          <td className="px-5 py-4 font-mono text-[12px] text-[#505f76]">
                            {iss.id}
                          </td>

                          {/* Subject details */}
                          <td className="px-5 py-4">
                            <p className="text-[14px] font-semibold text-[#131b2e]">
                              {iss.subject}
                            </p>
                            <span className="text-[11px] text-[#8c94a5] mt-0.5 block">
                              Reported by: <span className="font-semibold">{iss.reportedBy}</span>
                            </span>
                          </td>

                          {/* Location details */}
                          <td className="px-5 py-4 text-[13px] text-[#505f76]">
                            {iss.location}
                          </td>

                          {/* Priority dropdown editor with visual indicators */}
                          <td className="px-5 py-4">
                            <select
                              value={iss.priority}
                              onChange={(e) => handleIssuePriorityChange(iss.id, e.target.value as any)}
                              className={`text-[11px] font-extrabold px-3 py-1 cursor-pointer rounded border-none focus:ring-2 focus:ring-offset-1 transition-all ${
                                iss.priority === 'CRITICAL'
                                  ? 'bg-[#ffdad6] text-[#ba1a1a] focus:ring-[#ba1a1a]'
                                  : iss.priority === 'HIGH'
                                  ? 'bg-[#ffdbcd] text-[#943700] focus:ring-[#943700]'
                                  : 'bg-[#d0e1fb] text-[#004ac6] focus:ring-[#004ac6]'
                              }`}
                            >
                              <option value="CRITICAL">CRITICAL</option>
                              <option value="HIGH">HIGH</option>
                              <option value="MEDIUM">MEDIUM</option>
                            </select>
                          </td>

                          {/* Actions Popover Trigger Column */}
                          <td className="px-5 py-4 text-right relative">
                            <button
                              aria-label="More actions"
                              onClick={() => setSelectedIssueMenu(selectedIssueMenu === iss.id ? null : iss.id)}
                              className="text-[#8c94a5] hover:text-[#004ac6] p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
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
                                <div className="absolute right-5 mt-1 w-36 bg-white rounded-lg border border-[#cbd5e7] hover:shadow-xl shadow-lg py-1.5 z-40 text-left">
                                  <button
                                    onClick={() => handleResolveIssue(iss.id, iss.subject)}
                                    className="w-full text-left px-3 py-1.5 hover:bg-slate-55 hover:text-[#004ac6] text-[12px] font-semibold text-slate-700 flex items-center gap-2 cursor-pointer"
                                  >
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                    Mark Resolved
                                  </button>
                                  <button
                                    onClick={() => {
                                      showToast(`Dispatch signal sent for issue ${iss.id}`);
                                      setSelectedIssueMenu(null);
                                    }}
                                    className="w-full text-left px-3 py-1.5 hover:bg-slate-55 text-[12px] text-slate-705 flex items-center gap-2 cursor-pointer"
                                  >
                                    <Users2 className="w-3.5 h-3.5 text-slate-400" />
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
          <div className="bg-white border border-[#c3c6d7] rounded-xl p-5 shadow-sm flex flex-col flex-1 h-full">
            <div className="flex justify-between items-center mb-5 select-none">
              <h3 className="text-[14.5px] font-bold text-[#131b2e] flex items-center gap-2">
                <ShoppingCartIcon text="shopping_cart" />
                Pending Procurement
              </h3>
              <span className="text-[11px] font-bold text-[#004ac6] bg-[#eaedff] px-2 py-0.5 rounded">
                Active Orders
              </span>
            </div>

            <div className="space-y-4 flex-1">
              <AnimatePresence initial={false}>
                {procurements.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 text-[#505f76] text-xs">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 mb-2" />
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
                        className={`p-4 rounded-xl border transition-all duration-150 select-none ${
                          isSelected
                            ? 'border-[#004ac6] bg-[#f2f3ff] shadow-md ring-2 ring-[#004ac6]/10'
                            : 'bg-white border-[#c3c6d7] hover:border-slate-400 hover:shadow-xs'
                        }`}
                      >
                        {/* Top info and checkbox */}
                        <div className="flex justify-between items-start mb-2.5">
                          <span
                            className={`text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider ${
                              p.urgency === 'URGENT'
                                ? 'bg-[#ba1a1a] text-white'
                                : 'bg-slate-100 text-[#505f76] border border-slate-300'
                            }`}
                          >
                            {p.urgency}
                          </span>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleCheckboxChange(p.id)}
                            className="rounded text-[#004ac6] border-slate-300 focus:ring-[#004ac6] h-4.5 w-4.5 cursor-pointer"
                          />
                        </div>

                        {/* Title */}
                        <h4 className="text-[13.5px] font-bold text-[#131b2e] tracking-tight leading-tight mb-2">
                          {p.name}
                        </h4>

                        {/* Quantity and Price tag */}
                        <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                          <span className="text-[#8c94a5] text-[12px] font-medium">
                            Qty: <span className="font-bold text-[#131b2e]">{p.qty}</span>
                          </span>
                          <span className="font-mono text-[#004ac6] font-extrabold text-[13.5px]">
                            ${p.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </span>
                        </div>

                        {/* Action triggers */}
                        <div className="mt-4 flex gap-2">
                          <button
                            onClick={() => handleApprovePO(p)}
                            className="flex-1 py-1.5 bg-[#dbe1ff] text-[#00174b] text-[11px] font-bold rounded-lg hover:bg-[#b4c5ff] transition-all cursor-pointer active:scale-95"
                          >
                            Approve
                          </button>
                          <button
                            aria-label="View procurement spec details"
                            className="p-1.5 border border-[#c3c6d7] text-[#505f76] bg-transparent hover:bg-slate-50 hover:text-[#004ac6] rounded-md transition-all cursor-pointer"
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
        <div className="bg-white p-5 border border-[#c3c6d7] rounded-xl shadow-xs">
          <p className="text-[#505f76] text-[11px] font-bold uppercase tracking-wider">
            Monthly Spend
          </p>
          <p className="text-2xl font-bold tracking-tight text-[#131b2e] mt-1">
            $284,500
          </p>
          <p className="text-emerald-600 text-[11px] font-bold mt-2 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            12% from last month
          </p>
        </div>

        {/* Analytics card 2: Resolved Issues */}
        <div className="bg-white p-5 border border-[#c3c6d7] rounded-xl shadow-xs">
          <p className="text-[#505f76] text-[11px] font-bold uppercase tracking-wider">
            Resolved Issues
          </p>
          <p className="text-2xl font-bold tracking-tight text-[#131b2e] mt-1">
            84
          </p>
          <p className="text-[#004ac6] text-[11px] font-bold mt-2 flex items-center gap-1">
            <Award className="w-3.5 h-3.5" />
            Target: 100/mo
          </p>
        </div>

        {/* Analytics card 3: Active Vendors face pile */}
        <div className="bg-white p-5 border border-[#c3c6d7] rounded-xl shadow-xs">
          <p className="text-[#505f76] text-[11px] font-bold uppercase tracking-wider">
            Active Vendors
          </p>
          <p className="text-2xl font-bold tracking-tight text-[#131b2e] mt-1">
            22
          </p>
          <div className="flex -space-x-2 mt-2.5">
            {VENDORS.map((v) => (
              <img
                key={v.id}
                src={v.avatar}
                alt={v.name}
                title={`${v.name} - ${v.role}`}
                className="w-7.5 h-7.5 rounded-full border-2 border-white object-cover"
                referrerPolicy="no-referrer"
              />
            ))}
            <div className="w-7.5 h-7.5 rounded-full bg-[#eaedff] border-2 border-white flex items-center justify-center text-[9px] font-extrabold text-[#004ac6] shadow-xs">
              +19
            </div>
          </div>
        </div>

        {/* Analytics card 4: Project Health */}
        <div className="bg-white p-5 border border-[#c3c6d7] rounded-xl shadow-xs relative overflow-hidden group">
          <p className="text-[#505f76] text-[11px] font-bold uppercase tracking-wider">
            Project Health
          </p>
          <p className="text-2xl font-bold tracking-tight text-[#131b2e] mt-1">
            94%
          </p>
          <div className="w-full bg-[#f2f3ff] h-1.5 rounded-full mt-3">
            <div className="bg-[#004ac6] h-full rounded-full transition-all duration-1000 w-[94%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Inline material symbol translator SVG or Icon box
function ShoppingCartIcon({ text }: { text: string }) {
  return (
    <div className="p-1 bg-[#eaedff] rounded-md">
      <svg className="w-4.5 h-4.5 text-[#004ac6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    </div>
  );
}
