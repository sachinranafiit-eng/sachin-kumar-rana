import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ShieldAlert, Library, Sliders, ExternalLink, RefreshCw } from 'lucide-react';

// Child view components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import ConstructionView from './components/ConstructionView';
import DirectoryView from './components/DirectoryView';
import BulkModal from './components/BulkModal';

// Mock datasets & types
import {
  INITIAL_ITEMS,
  INITIAL_ISSUES,
  INITIAL_ACTIVITIES,
  INITIAL_PROCUREMENT_ITEMS,
} from './data';
import { InventoryItem, OpenIssue, ProcurementItem, ActivityItem, Category, ItemStatus } from './types';

export default function App() {
  // Navigation & generic states
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // Domain states with standard localStorage persistence
  const [items, setItems] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('project_alpha_items');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  const [issues, setIssues] = useState<OpenIssue[]>(() => {
    const saved = localStorage.getItem('project_alpha_issues');
    return saved ? JSON.parse(saved) : INITIAL_ISSUES;
  });

  const [procurements, setProcurements] = useState<ProcurementItem[]>(() => {
    const saved = localStorage.getItem('project_alpha_procurements');
    return saved ? JSON.parse(saved) : INITIAL_PROCUREMENT_ITEMS;
  });

  const [activities, setActivities] = useState<ActivityItem[]>(() => {
    const saved = localStorage.getItem('project_alpha_activities');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });

  // Modal UI toggle states
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [prefilledBulkItems, setPrefilledBulkItems] = useState<InventoryItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);

  // Sync state modifications onto local storage dynamically
  useEffect(() => {
    localStorage.setItem('project_alpha_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('project_alpha_issues', JSON.stringify(issues));
  }, [issues]);

  useEffect(() => {
    localStorage.setItem('project_alpha_procurements', JSON.stringify(procurements));
  }, [procurements]);

  useEffect(() => {
    localStorage.setItem('project_alpha_activities', JSON.stringify(activities));
  }, [activities]);

  // Micro-interaction soundless toast feedback trigger
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Helper method to add items to activity stream
  const addActivity = (
    title: string,
    details: string,
    icon: string,
    color: 'primary' | 'error' | 'tertiary' | 'success'
  ) => {
    const newAct: ActivityItem = {
      id: `act-${Date.now()}`,
      title,
      details,
      icon,
      color,
      time: 'Just now',
      meta: 'System Action',
    };
    setActivities([newAct, ...activities]);
  };

  // Action: Create totally new item dynamically
  const handleAddNewItem = () => {
    const name = prompt('Enter Item Name:');
    if (!name || name.trim() === '') return;

    const catInput = prompt(
      'Enter category (FASTENERS, MACHINERY, ELECTRICAL, MATERIALS, TELECOM):'
    );
    if (!catInput) return;
    const category = catInput.toUpperCase() as Category;

    const qtyVal = prompt('Enter starting Stock Level:');
    if (!qtyVal) return;
    const stockLevel = parseInt(qtyVal, 10);

    const priceVal = prompt('Enter unit price (USD):');
    if (!priceVal) return;
    const unitPrice = parseFloat(priceVal);

    if (isNaN(stockLevel) || isNaN(unitPrice)) {
      showToast('Error: Starting level or Price was formatted incorrectly.');
      return;
    }

    const nextId = `#INV-0${Math.floor(1000 + Math.random() * 8999)}`;
    const unitMap: Record<Category, string> = {
      FASTENERS: 'pcs',
      MACHINERY: 'units',
      ELECTRICAL: 'units',
      MATERIALS: 'sqm',
      TELECOM: 'm',
    };

    let statusVal: ItemStatus = 'IN STOCK';
    if (stockLevel === 0) statusVal = 'OUT OF STOCK';
    else if (stockLevel <= 10) statusVal = 'LOW STOCK';

    const newItem: InventoryItem = {
      id: nextId,
      name,
      category,
      stockLevel,
      totalStock: stockLevel > 100 ? stockLevel * 1.2 : 200,
      unit: unitMap[category] || 'pcs',
      unitPrice,
      lastUpdated: 'Just added',
      status: statusVal,
    };

    setItems([newItem, ...items]);
    addActivity('New Item Registered', `"${name}" added under ${category} with stock level ${stockLevel}`, 'plus', 'primary');
    showToast(`Inventory item added: ${nextId}`);
  };

  // Action: Create new Project
  const handleNewProject = () => {
    const title = prompt('Enter New Project Name:');
    if (!title || title.trim() === '') return;
    showToast(`Successfully registered "${title}" project stream!`);
    addActivity('Project Commissioned', `"${title}" has been added to directory streams.`, 'edit', 'tertiary');
  };

  // Action: Generate PO button click on Critical card replenishment
  const handleGeneratePO = () => {
    // Generate standard reorder structural steel
    const extraPO: ProcurementItem = {
      id: `proc-${Math.floor(800 + Math.random() * 200)}`,
      urgency: 'URGENT',
      name: 'Structural Steel Column (HEB-200)',
      qty: 60,
      price: 3120.00,
      approved: false,
    };

    // Check if duplicate exists
    if (procurements.some((p) => p.name === extraPO.name)) {
      showToast('Restock order for HEB-200 steel is already pending approval!');
      return;
    }

    setProcurements([extraPO, ...procurements]);
    addActivity('Procurement PO Generated', 'Replenishment order for Warehouse Gamma structural steel submitted.', 'warning', 'tertiary');
    showToast('PO PR-9503 generated. Open Procurement tab to approve!');
  };

  // Action Confirm spreadsheet Bulk Issue (Decrements quantities matching SKU)
  const handleConfirmSpreadsheetIssue = (
    issuedRows: { itemId: string; qty: number; destination: string; note: string }[]
  ) => {
    let mutated = [...items];
    issuedRows.forEach((row) => {
      mutated = mutated.map((item) => {
        if (item.id === row.itemId) {
          const nextStock = Math.max(0, item.stockLevel - row.qty);
          let statusVal: ItemStatus = 'IN STOCK';
          if (nextStock === 0) statusVal = 'OUT OF STOCK';
          else if (nextStock <= 10) statusVal = 'LOW STOCK';

          return {
            ...item,
            stockLevel: nextStock,
            status: statusVal,
            lastUpdated: 'Recently issued',
          };
        }
        return item;
      });

      // Log activity
      const targName = items.find((i) => i.id === row.itemId)?.name || row.itemId;
      addActivity(
        'Item Dispatched:',
        `Issued ${row.qty} of "${targName}" to project location: "${row.destination}"`,
        'check_circle',
        'primary'
      );
    });

    setItems(mutated);
    showToast(`Successfully processed dispatch allocations for ${issuedRows.length} items`);
    setIsBulkModalOpen(false);
    setPrefilledBulkItems([]);
  };

  // Action Confirm spreadsheet Bulk Adding (Increases stock)
  const handleConfirmSpreadsheetAdd = (
    addedRows: { itemId: string; qty: number; note: string }[]
  ) => {
    let mutated = [...items];
    addedRows.forEach((row) => {
      mutated = mutated.map((item) => {
        if (item.id === row.itemId) {
          const nextStock = item.stockLevel + row.qty;
          let statusVal: ItemStatus = 'IN STOCK';
          if (nextStock === 0) statusVal = 'OUT OF STOCK';
          else if (nextStock <= 10) statusVal = 'LOW STOCK';

          return {
            ...item,
            stockLevel: nextStock,
            status: statusVal,
            lastUpdated: 'Recently added',
          };
        }
        return item;
      });

      // Log activity
      const targName = items.find((i) => i.id === row.itemId)?.name || row.itemId;
      addActivity(
        'Item Replenished:',
        `Added ${row.qty} units of "${targName}" to warehouse inventory stores`,
        'check_circle',
        'success'
      );
    });

    setItems(mutated);
    showToast(`Bulk stock replenishment logged for ${addedRows.length} items`);
    setIsBulkModalOpen(false);
    setPrefilledBulkItems([]);
  };

  // Reset demo state catalog
  const handleResetDemoState = () => {
    if (confirm('Are you sure you want to restore default demo records? Hand-entered allocations will be reset.')) {
      localStorage.clear();
      setItems(INITIAL_ITEMS);
      setIssues(INITIAL_ISSUES);
      setProcurements(INITIAL_PROCUREMENT_ITEMS);
      setActivities(INITIAL_ACTIVITIES);
      showToast('Demo system variables successfully restored.');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#E5E5E5] antialiased overflow-x-hidden font-sans selection:bg-[#C5A059] selection:text-black">
      {/* Sidebar Component Fixed Positioning layout */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onNewProject={handleNewProject}
      />

      {/* Main Content Area Wrapper fluid expansion HIG offsets */}
      <div className="ml-[260px] min-h-screen flex flex-col overflow-hidden relative">
        {/* Dynamic header navigation mapping */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenBulkModal={() => {
            setPrefilledBulkItems([]);
            setIsBulkModalOpen(true);
          }}
          onAddNewItem={handleAddNewItem}
        />

        {/* Dynamic Primary layout switches */}
        <main className="flex-1 p-8 overflow-y-auto max-w-[1440px] mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'dashboard' && (
                <DashboardView
                  items={items}
                  issues={issues}
                  activities={activities}
                  onOpenBulkModal={() => setIsBulkModalOpen(true)}
                  onGeneratePO={handleGeneratePO}
                  onViewActivityDetails={setSelectedActivity}
                />
              )}

              {activeTab === 'construction' && (
                <ConstructionView
                  issues={issues}
                  setIssues={setIssues}
                  procurements={procurements}
                  setProcurements={setProcurements}
                  addActivity={addActivity}
                  showToast={showToast}
                />
              )}

              {(activeTab === 'directory' || activeTab === 'inventory') && (
                <DirectoryView
                  items={items}
                  setItems={setItems}
                  searchQuery={searchQuery}
                  onOpenBulkModalPrefiltered={(sel) => {
                    setPrefilledBulkItems(sel);
                    setIsBulkModalOpen(true);
                  }}
                  showToast={showToast}
                />
              )}

              {/* Simple Backup Tab Views to capture all sidebar parameters politely */}
              {activeTab === 'settings' && (
                <div className="bg-[#111111] border border-white/10 rounded-xl p-8 max-w-xl text-center">
                  <Sliders className="w-10 h-10 text-[#C5A059] mx-auto mb-4" />
                  <h3 className="text-lg font-bold font-serif italic text-white mb-2">Systems Adjustment Console</h3>
                  <p className="text-white/60 text-[13.5px] leading-relaxed mb-6">
                    Aesthetics are calibrated for L'Obscur Sophisticated Dark high density layouts. You can clear and restore state parameters should you wish to review native starting presets.
                  </p>
                  <button
                    onClick={handleResetDemoState}
                    className="px-6 py-2 bg-[#ba1a1a] text-white hover:bg-[#ba1a1a]/80 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 mx-auto cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset Client Storage Presets
                  </button>
                </div>
              )}

              {activeTab === 'procurement' && (
                <div className="bg-[#111111] border border-white/10 rounded-xl p-8 max-w-xl">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-[#C5A059]/10 text-[#C5A059] text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
                    Contractor Operations
                  </span>
                  <h3 className="text-xl font-bold font-serif italic text-white mb-2">Financial Restructuring Overview</h3>
                  <p className="text-white/60 text-[13.5px] leading-relaxed mb-6">
                    Total budget authorized for Project Alpha represents $284.5k across multiple segments. Select issues and logistic lines trigger purchase orders dynamically.
                  </p>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setActiveTab('construction')}
                      className="px-5 py-2 bg-[#C5A059] hover:bg-[#C5A059]/90 text-black text-xs font-bold rounded-lg transition-all cursor-pointer"
                    >
                      Authorize Pending POs
                    </button>
                    <button
                      onClick={handleGeneratePO}
                      className="px-5 py-2 border border-white/20 text-white hover:bg-white/5 text-xs font-bold rounded-lg transition-all cursor-pointer"
                    >
                      Issue Reorder Order
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Spreadsheet Overlay Bulk Editor Modal Dialog */}
      <BulkModal
        isOpen={isBulkModalOpen}
        onClose={() => {
          setIsBulkModalOpen(false);
          setPrefilledBulkItems([]);
        }}
        items={items}
        prefilledItems={prefilledBulkItems}
        onConfirmIssue={handleConfirmSpreadsheetIssue}
        onConfirmAdd={handleConfirmSpreadsheetAdd}
        showToast={showToast}
      />

      {/* Micro-interaction sliding Action Results Success Toast alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 bg-[#111111] text-white px-5 py-3.5 rounded-lg shadow-2xl border border-white/10 z-[100] flex items-center gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-[13px] font-semibold text-slate-100">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Activity Details Popover Dialog */}
      <AnimatePresence>
        {selectedActivity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedActivity(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#111111] rounded-xl shadow-2xl border border-white/10 w-full max-w-sm p-6 relative z-10 text-[13px] text-[#E5E5E5]"
            >
              <div className="flex items-center gap-2.5 mb-3 pb-2 border-b border-white/5">
                <ShieldAlert className="w-5 h-5 text-[#C5A059]" />
                <h4 className="font-serif italic text-lg text-white">Activity Insight</h4>
              </div>
              <p className="font-semibold text-white mb-1">{selectedActivity.title}</p>
              <p className="text-white/60 leading-relaxed">{selectedActivity.details}</p>
              <p className="text-[11px] text-white/40 mt-3">Logged: {selectedActivity.time} • meta: {selectedActivity.meta}</p>
              <button
                onClick={() => setSelectedActivity(null)}
                className="mt-5 w-full py-2 bg-white/5 hover:bg-white/10 text-white font-bold rounded-lg transition-all cursor-pointer"
              >
                Close Spec Detail
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
