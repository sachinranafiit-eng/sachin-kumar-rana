import { useState, useMemo, Dispatch, SetStateAction } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Download,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Check,
  Send,
  Trash2,
  Package,
  Plus,
  Compass
} from 'lucide-react';
import { InventoryItem, Category, ItemStatus } from '../types';

interface DirectoryViewProps {
  items: InventoryItem[];
  setItems: Dispatch<SetStateAction<InventoryItem[]>>;
  searchQuery: string;
  onOpenBulkModalPrefiltered: (selectedItems: InventoryItem[]) => void;
  showToast: (msg: string) => void;
}

export default function DirectoryView({
  items,
  setItems,
  searchQuery,
  onOpenBulkModalPrefiltered,
  showToast,
}: DirectoryViewProps) {
  // Filters & selection state
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'LOW' | 'ELECTRICAL' | 'FASTENERS'>('ALL');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Render and trigger CSV exportation
  const handleExportCSV = () => {
    try {
      const headers = 'Item ID,Item Name,Category,Stock Level,Unit,Unit Price,Last Updated,Status\n';
      const rows = items
        .map(
          (i) =>
            `"${i.id}","${i.name}","${i.category}",${i.stockLevel},"${i.unit}",${i.unitPrice},"${i.lastUpdated}","${i.status}"`
        )
        .join('\n');
      const csvContent = 'data:text/csv;charset=utf-8,' + headers + rows;
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', 'Project_Alpha_ServiceFlow_Inventory.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Exported inventory catalog successfully!');
    } catch (err) {
      showToast('Error producing CSV down-link.');
    }
  };

  // Filter and search computation
  const filteredItems = useMemo(() => {
    let list = items;

    // Apply Filter Categorization Button Tab
    if (activeFilter === 'LOW') {
      list = list.filter((i) => i.status === 'LOW STOCK' || i.status === 'OUT OF STOCK');
    } else if (activeFilter === 'ELECTRICAL') {
      list = list.filter((i) => i.category === 'ELECTRICAL');
    } else if (activeFilter === 'FASTENERS') {
      list = list.filter((i) => i.category === 'FASTENERS');
    }

    // Apply Nav Search Query Filtering
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.id.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q)
      );
    }

    return list;
  }, [items, activeFilter, searchQuery]);

  // Master level pagination computation
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredItems.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredItems, currentPage]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage) || 1;

  // Single Checkbox toggle
  const handleRowCheckboxToggle = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((sid) => sid !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // Master Select All checkbox toggle
  const handleSelectAllToggle = (isChecked: boolean) => {
    if (isChecked) {
      const currentPaginatedIds = paginatedItems.map((i) => i.id);
      setSelectedIds(Array.from(new Set([...selectedIds, ...currentPaginatedIds])));
    } else {
      const currentPaginatedIds = paginatedItems.map((i) => i.id);
      setSelectedIds(selectedIds.filter((id) => !currentPaginatedIds.includes(id)));
    }
  };

  // Check if all paginated elements are active
  const isAllPaginatedSelected = useMemo(() => {
    if (paginatedItems.length === 0) return false;
    return paginatedItems.every((i) => selectedIds.includes(i.id));
  }, [paginatedItems, selectedIds]);

  // Delete a specific row or selected rows
  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    setItems(items.filter((i) => !selectedIds.includes(i.id)));
    showToast(`Removed ${selectedIds.length} items from core directory`);
    setSelectedIds([]);
  };

  const handleDeleteItem = (id: string, name: string) => {
    setItems(items.filter((i) => i.id !== id));
    setSelectedIds(selectedIds.filter((sid) => sid !== id));
    showToast(`Removed "${name}" from directory`);
  };

  const handleAdjustStock = (id: string, currentStock: number) => {
    const amt = prompt(`Adjust stock level for item:`, String(currentStock));
    if (amt === null) return;
    const num = parseInt(amt, 10);
    if (isNaN(num) || num < 0) {
      showToast('Error: Invalid stock value entered.');
      return;
    }

    setItems(
      items.map((i) => {
        if (i.id === id) {
          let st: ItemStatus = 'IN STOCK';
          if (num === 0) st = 'OUT OF STOCK';
          else if (num <= 10) st = 'LOW STOCK';
          return {
            ...i,
            stockLevel: num,
            status: st,
          };
        }
        return i;
      })
    );
    showToast(`Adjusted item stock count to ${num}`);
  };

  // Style helper for categorization pills
  const getCategoryClass = (cat: Category) => {
    switch (cat) {
      case 'FASTENERS':
        return 'bg-blue-50 text-blue-700 border-blue-105';
      case 'MACHINERY':
        return 'bg-amber-50 text-amber-700 border-amber-105';
      case 'ELECTRICAL':
        return 'bg-[#ffede6] text-[#7d2d00] border-orange-105';
      case 'MATERIALS':
        return 'bg-[#e2e7ff] text-[#004ac6] border-indigo-105';
      case 'TELECOM':
        return 'bg-purple-50 text-purple-700 border-purple-105';
      default:
        return 'bg-slate-50 text-slate-700';
    }
  };

  // Style helper for visual slider bar
  const getSliderBg = (status: ItemStatus) => {
    if (status === 'LOW STOCK') return 'bg-[#ba1a1a]';
    if (status === 'OUT OF STOCK') return 'bg-slate-350';
    if (status === 'ORDERED') return 'bg-[#2563eb]';
    return 'bg-[#004ac6]';
  };

  // Style helper for status badge
  const getStatusBadge = (status: ItemStatus) => {
    switch (status) {
      case 'IN STOCK':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'LOW STOCK':
        return 'bg-[#ffdad6] text-[#ba1a1a] border-red-200';
      case 'ORDERED':
        return 'bg-[#eaedff] text-[#2563eb] border-blue-200';
      case 'OUT OF STOCK':
        return 'bg-slate-100 text-slate-500 border-slate-300';
      default:
        return 'bg-slate-50 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters Navigation Panel row */}
      <div className="flex flex-wrap items-center justify-between gap-4 select-none font-sans">
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-bold text-[#8c94a5] uppercase tracking-wider mr-2">
            Filter by:
          </span>

          {/* Filter 1: All Items */}
          <button
            onClick={() => setActiveFilter('ALL')}
            className={`px-3 py-1 cursor-pointer rounded-full text-[12px] font-semibold flex items-center gap-1.5 border transition-all ${
              activeFilter === 'ALL'
                ? 'bg-[#2563eb] text-white border-transparent shadow-xs'
                : 'bg-white border-[#c3c6d7] text-[#505f76] hover:border-slate-400'
            }`}
          >
            <span>All Items</span>
            {activeFilter === 'ALL' && <X className="w-3.5 h-3.5 text-white/80" />}
          </button>

          {/* Filter 2: Low Stock */}
          <button
            onClick={() => setActiveFilter('LOW')}
            className={`px-3 py-1 cursor-pointer rounded-full text-[12px] font-semibold border transition-all ${
              activeFilter === 'LOW'
                ? 'bg-[#2563eb] text-white border-transparent shadow-xs'
                : 'bg-white border-[#c3c6d7] text-[#505f76] hover:border-slate-400'
            }`}
          >
            Low Stock
          </button>

          {/* Filter 3: Electrical */}
          <button
            onClick={() => setActiveFilter('ELECTRICAL')}
            className={`px-3 py-1 cursor-pointer rounded-full text-[12px] font-semibold border transition-all ${
              activeFilter === 'ELECTRICAL'
                ? 'bg-[#2563eb] text-white border-transparent shadow-xs'
                : 'bg-white border-[#c3c6d7] text-[#505f76] hover:border-slate-400'
            }`}
          >
            Electrical
          </button>

          {/* Filter 4: Fasteners */}
          <button
            onClick={() => setActiveFilter('FASTENERS')}
            className={`px-3 py-1 cursor-pointer rounded-full text-[12px] font-semibold border transition-all ${
              activeFilter === 'FASTENERS'
                ? 'bg-[#2563eb] text-white border-transparent shadow-xs'
                : 'bg-white border-[#c3c6d7] text-[#505f76] hover:border-slate-400'
            }`}
          >
            Fasteners
          </button>

          {/* Reset filter trigger */}
          <button
            aria-label="Filter context specifications"
            onClick={() => {
              setActiveFilter('ALL');
              showToast('Restricted filter layers restored!');
            }}
            className="p-1.5 bg-white border border-[#c3c6d7] text-[#505f76] rounded-full hover:bg-slate-50 hover:text-[#004ac6] transition-all cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Counter and export action */}
        <div className="flex items-center gap-3 text-[#505f76] text-[13px]">
          <span>
            Showing <b className="text-[#131b2e]">{filteredItems.length}</b> of{' '}
            <b className="text-[#131b2e]">{items.length}</b> catalog items
          </span>
          <div className="h-4 w-[1px] bg-[#c3c6d7]"></div>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1 hover:text-[#004ac6] transition-colors cursor-pointer font-semibold"
          >
            <Download className="w-4.5 h-4.5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-200 text-[#505f76] text-[12px] font-bold uppercase tracking-wider select-none">
              <th className="px-5 py-4 w-12 text-center">
                <input
                  type="checkbox"
                  checked={isAllPaginatedSelected}
                  onChange={(e) => handleSelectAllToggle(e.target.checked)}
                  className="rounded border-slate-300 text-[#004ac6] focus:ring-[#004ac6] h-4.5 w-4.5 cursor-pointer"
                />
              </th>
              <th className="px-5 py-4 w-28">Item ID</th>
              <th className="px-5 py-4">Item Name</th>
              <th className="px-5 py-4 w-32">Category</th>
              <th className="px-5 py-4 w-60">Stock Level</th>
              <th className="px-5 py-4 w-28 text-right">Unit Price</th>
              <th className="px-5 py-4 w-32">Last Updated</th>
              <th className="px-5 py-4 w-32 text-center">Status</th>
              <th className="px-5 py-4 w-12"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-[13px]">
            {paginatedItems.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              // Calculate percent fill
              const percent = Math.min(
                100,
                Math.max(0, Math.round((item.stockLevel / item.totalStock) * 100))
              ) || 0;

              return (
                <tr
                  key={item.id}
                  className={`group transition-all hover:bg-slate-50/50 cursor-pointer ${
                    isSelected ? 'bg-indigo-50/60 hover:bg-indigo-50/80 font-medium' : ''
                  }`}
                  onClick={(e) => {
                    // Ignore clicks on input triggers or interactive actions
                    const target = e.target as HTMLElement;
                    if (target.tagName !== 'INPUT' && !target.closest('button') && !target.closest('.action-menu')) {
                      handleRowCheckboxToggle(item.id);
                    }
                  }}
                >
                  {/* Select Trigger Box */}
                  <td className="px-5 py-4 text-center">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleRowCheckboxToggle(item.id)}
                      className="rounded border-slate-300 text-[#004ac6] focus:ring-[#004ac6] h-4.5 w-4.5 cursor-pointer"
                    />
                  </td>

                  {/* Item Identifier #INV */}
                  <td className="px-5 py-4 font-mono text-[12px] text-[#505f76]">
                    {item.id}
                  </td>

                  {/* Name */}
                  <td className="px-5 py-4">
                    <span className="text-[#131b2e] font-semibold block leading-snug">
                      {item.name}
                    </span>
                  </td>

                  {/* Category Pill tag */}
                  <td className="px-5 py-4">
                    <span
                      className={`px-3 py-1 border rounded-md text-[11px] font-bold uppercase tracking-tight ${getCategoryClass(
                        item.category
                      )}`}
                    >
                      {item.category}
                    </span>
                  </td>

                  {/* Stock Progress Line Visual Slider */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {/* Linear progression background slider */}
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden xs:block">
                        <div
                          className={`h-full rounded-full ${getSliderBg(item.status)}`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <span
                        className={`font-semibold font-sans whitespace-nowrap min-w-[50px] text-right ${
                          item.status === 'LOW STOCK' || item.status === 'OUT OF STOCK'
                            ? 'text-[#ba1a1a]'
                            : 'text-[#131b2e]'
                        }`}
                      >
                        {item.stockLevel.toLocaleString()}{' '}
                        <span className="text-[#8c94a5] font-normal text-[11px]">
                          {item.unit}
                        </span>
                      </span>
                    </div>
                  </td>

                  {/* Price */}
                  <td className="px-5 py-4 text-right font-mono text-[#131b2e] font-bold">
                    ${item.unitPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>

                  {/* Time */}
                  <td className="px-5 py-4 text-[#505f76] text-[12px]">
                    {item.lastUpdated}
                  </td>

                  {/* Badged status */}
                  <td className="px-5 py-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border tracking-wider ${getStatusBadge(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* Individual actions dropdown */}
                  <td className="px-5 py-4 text-right relative action-menu">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex justify-end gap-1">
                      <button
                        onClick={() => handleAdjustStock(item.id, item.stockLevel)}
                        className="p-1 text-slate-400 hover:text-[#004ac6] hover:bg-slate-100 rounded cursor-pointer"
                        title="Adjust Stock Level"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id, item.name)}
                        className="p-1 text-slate-400 hover:text-red-600 hover:bg-slate-100 rounded cursor-pointer"
                        title="Delete Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {paginatedItems.length === 0 && (
              <tr>
                <td colSpan={9} className="px-5 py-16 text-center text-[#505f76] text-sm">
                  <Package className="w-12 h-12 text-[#cbd5e7] mx-auto mb-3" />
                  No matching inventory records found for details requested.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Navigation Pagination panel */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50/70 flex items-center justify-between select-none">
          <div className="text-[12px] text-[#505f76] font-medium">
            Page <b className="text-[#131b2e]">{currentPage}</b> of{' '}
            <b className="text-[#131b2e]">{totalPages}</b> ( {filteredItems.length} total elements )
          </div>

          <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#505f76]">
            {/* Prev */}
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-1.5 text-[#505f76] hover:bg-slate-250 hover:text-[#004ac6] rounded disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Page slots */}
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPage(idx)}
                className={`w-7.5 h-7.5 rounded text-[12.5px] cursor-pointer transition-colors ${
                  currentPage === idx
                    ? 'bg-[#2563eb] text-white font-bold font-sans shadow-xs'
                    : 'hover:bg-slate-200 text-[#505f76]'
                }`}
              >
                {idx}
              </button>
            ))}

            {/* Next */}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 text-[#505f76] hover:bg-slate-250 hover:text-[#004ac6] text-bold rounded disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Bottom Bulk Actions Action Bar (Layout 3 HIG popup) */}
      <AnimatePresence>
        {selectedIds.length > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0, x: '-50%' }}
            animate={{ y: 0, opacity: 1, x: '-50%' }}
            exit={{ y: 80, opacity: 0, x: '-50%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#283044] text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-8 z-40 ring-4 ring-white/10 backdrop-blur-md"
          >
            <div className="flex items-center gap-3 select-none">
              <span className="bg-[#004ac6] px-3.5 py-1 rounded-full text-[12px] font-extrabold shadow-sm font-mono text-white">
                {selectedIds.length}
              </span>
              <span className="text-[13.5px] font-semibold text-slate-100">
                Items selected
              </span>
            </div>

            <div className="h-6 w-[1px] bg-slate-500"></div>

            <div className="flex items-center gap-5 text-[12.5px] font-semibold">
              {/* Trigger the spreadsheet with prefilled checkbox details! */}
              <button
                onClick={() => {
                  const targetItems = items.filter((i) => selectedIds.includes(i.id));
                  onOpenBulkModalPrefiltered(targetItems);
                  setSelectedIds([]);
                }}
                className="flex items-center gap-1.5 text-slate-100 hover:text-[#ffdbcd] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Issue Items
              </button>

              <button
                onClick={() => {
                  handleExportCSV();
                  setSelectedIds([]);
                }}
                className="flex items-center gap-1.5 text-slate-100 hover:text-emerald-300 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Export
              </button>

              <button
                onClick={handleDeleteSelected}
                className="flex items-center gap-1.5 text-red-300 hover:text-red-400 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>

            <button
              onClick={() => setSelectedIds([])}
              className="ml-4 p-1 rounded-full hover:bg-white/10 text-slate-350 hover:text-white transition-colors cursor-pointer"
              title="Clear Selection"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
