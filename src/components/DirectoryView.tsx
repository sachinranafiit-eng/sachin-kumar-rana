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
        return 'bg-[#C5A059]/10 text-[#C5A059] border-white/10';
      case 'MACHINERY':
        return 'bg-amber-400/10 text-amber-400 border border-amber-400/20';
      case 'ELECTRICAL':
        return 'bg-orange-400/10 text-orange-400 border border-orange-400/20';
      case 'MATERIALS':
        return 'bg-indigo-400/10 text-indigo-400 border border-indigo-400/20';
      case 'TELECOM':
        return 'bg-purple-400/10 text-purple-400 border border-purple-400/20';
      default:
        return 'bg-white/5 text-white/70 border border-white/10';
    }
  };

  // Style helper for visual slider bar
  const getSliderBg = (status: ItemStatus) => {
    if (status === 'LOW STOCK') return 'bg-red-450';
    if (status === 'OUT OF STOCK') return 'bg-white/15';
    if (status === 'ORDERED') return 'bg-indigo-400';
    return 'bg-[#C5A059]';
  };

  // Style helper for status badge
  const getStatusBadge = (status: ItemStatus) => {
    switch (status) {
      case 'IN STOCK':
        return 'bg-emerald-500/12 text-emerald-400 border border-emerald-500/15';
      case 'LOW STOCK':
        return 'bg-red-500/12 text-red-400 border border-red-500/15';
      case 'ORDERED':
        return 'bg-blue-500/12 text-blue-400 border border-blue-500/15';
      case 'OUT OF STOCK':
        return 'bg-zinc-800 text-zinc-400 border border-zinc-700';
      default:
        return 'bg-white/5 text-white/50 border border-white/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters Navigation Panel row */}
      <div className="flex flex-wrap items-center justify-between gap-4 select-none font-sans">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mr-2">
            Filter by:
          </span>

          {/* Filter 1: All Items */}
          <button
            onClick={() => setActiveFilter('ALL')}
            className={`px-3.5 py-1.5 cursor-pointer rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 border transition-all ${
              activeFilter === 'ALL'
                ? 'bg-[#C5A059] text-black border-transparent shadow-md'
                : 'bg-transparent border-white/20 text-white/70 hover:border-white/40'
            }`}
          >
            <span>All Items</span>
            {activeFilter === 'ALL' && <X className="w-3.5 h-3.5 text-black" />}
          </button>

          {/* Filter 2: Low Stock */}
          <button
            onClick={() => setActiveFilter('LOW')}
            className={`px-3.5 py-1.5 cursor-pointer rounded-full text-[11px] font-bold uppercase tracking-wider border transition-all ${
              activeFilter === 'LOW'
                ? 'bg-[#C5A059] text-black border-transparent shadow-md'
                : 'bg-transparent border-white/20 text-white/70 hover:border-white/40'
            }`}
          >
            Low Stock
          </button>

          {/* Filter 3: Electrical */}
          <button
            onClick={() => setActiveFilter('ELECTRICAL')}
            className={`px-3.5 py-1.5 cursor-pointer rounded-full text-[11px] font-bold uppercase tracking-wider border transition-all ${
              activeFilter === 'ELECTRICAL'
                ? 'bg-[#C5A059] text-black border-transparent shadow-md'
                : 'bg-transparent border-white/20 text-white/70 hover:border-white/40'
            }`}
          >
            Electrical
          </button>

          {/* Filter 4: Fasteners */}
          <button
            onClick={() => setActiveFilter('FASTENERS')}
            className={`px-3.5 py-1.5 cursor-pointer rounded-full text-[11px] font-bold uppercase tracking-wider border transition-all ${
              activeFilter === 'FASTENERS'
                ? 'bg-[#C5A059] text-black border-transparent shadow-md'
                : 'bg-transparent border-white/20 text-white/70 hover:border-white/40'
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
            className="p-1.5 bg-transparent border border-white/20 text-white/70 rounded-full hover:bg-white/5 hover:text-white transition-all cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Counter and export action */}
        <div className="flex items-center gap-3 text-white/40 text-[13px]">
          <span>
            Showing <b className="text-[#C5A059] font-serif italic">{filteredItems.length}</b> of{' '}
            <b className="text-[#C5A059] font-serif italic">{items.length}</b> catalog items
          </span>
          <div className="h-4 w-[1px] bg-white/10"></div>
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 text-white/70 hover:text-[#C5A059] transition-colors cursor-pointer font-serif italic text-sm tracking-wide"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-[#111111] border border-white/10 rounded-xl overflow-hidden shadow-sm flex flex-col">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/[0.02] border-b border-white/10 text-white/40 text-[10px] font-bold uppercase tracking-wider select-none">
              <th className="px-5 py-4 w-12 text-center">
                <input
                  type="checkbox"
                  checked={isAllPaginatedSelected}
                  onChange={(e) => handleSelectAllToggle(e.target.checked)}
                  className="rounded border-white/20 text-[#C5A059] focus:ring-[#C5A059] h-4.5 w-4.5 cursor-pointer bg-transparent"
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
          <tbody className="divide-y divide-white/5 text-[13px]">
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
                  className={`group transition-all hover:bg-white/5 cursor-pointer ${
                    isSelected ? 'bg-[#C5A059]/15 hover:bg-[#C5A059]/20 font-medium' : ''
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
                      className="rounded border-white/20 text-[#C5A059] focus:ring-[#C5A059] h-4.5 w-4.5 cursor-pointer bg-transparent"
                    />
                  </td>

                  {/* Item Identifier #INV */}
                  <td className="px-5 py-4 font-mono text-[11px] text-white/40">
                    {item.id}
                  </td>

                  {/* Name */}
                  <td className="px-5 py-4">
                    <span className="text-white font-sans text-sm font-semibold block leading-snug">
                       {item.name}
                    </span>
                  </td>

                  {/* Category Pill tag */}
                  <td className="px-5 py-4">
                    <span
                      className={`px-3 py-1 border rounded-md text-[10px] font-bold uppercase tracking-tight ${getCategoryClass(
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
                      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden hidden xs:block">
                        <div
                          className={`h-full rounded-full ${getSliderBg(item.status)}`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <span
                        className={`font-semibold font-sans whitespace-nowrap min-w-[50px] text-right text-xs ${
                          item.status === 'LOW STOCK' || item.status === 'OUT OF STOCK'
                            ? 'text-red-400 font-bold font-mono'
                            : 'text-white/80'
                        }`}
                      >
                        {item.stockLevel.toLocaleString()}{' '}
                        <span className="text-white/40 font-normal text-[11px]">
                          {item.unit}
                        </span>
                      </span>
                    </div>
                  </td>

                  {/* Price */}
                  <td className="px-5 py-4 text-right font-mono text-white font-bold">
                    ${item.unitPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>

                  {/* Time */}
                  <td className="px-5 py-4 text-white/40 font-serif italic text-[11.5px]">
                    {item.lastUpdated}
                  </td>

                  {/* Badged status */}
                  <td className="px-5 py-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-1 rounded text-[11px] font-bold uppercase border tracking-wider ${getStatusBadge(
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
                        className="p-1 text-white/40 hover:text-[#C5A059] hover:bg-white/5 rounded cursor-pointer"
                        title="Adjust Stock Level"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id, item.name)}
                        className="p-1 text-white/40 hover:text-red-500 hover:bg-white/5 rounded cursor-pointer"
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
                <td colSpan={9} className="px-5 py-16 text-center text-white/50 text-sm">
                  <Package className="w-12 h-12 text-[#C5A059]/40 mx-auto mb-3" />
                  No matching inventory records found for details requested.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Navigation Pagination panel */}
        <div className="px-5 py-3.5 border-t border-white/10 bg-[#161616] flex items-center justify-between select-none">
          <div className="text-[12px] text-white/40 font-medium">
            Page <b className="text-white font-serif italic">{currentPage}</b> of{' '}
            <b className="text-white font-serif italic">{totalPages}</b> ( {filteredItems.length} total elements )
          </div>

          <div className="flex items-center gap-1.5 text-[13px] font-semibold text-white/50">
            {/* Prev */}
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-1.5 text-white/50 hover:bg-white/5 hover:text-[#C5A059] rounded disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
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
                    ? 'bg-[#C5A059] text-black font-extrabold shadow-md'
                    : 'hover:bg-white/5 text-white/50'
                }`}
              >
                {idx}
              </button>
            ))}

            {/* Next */}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 text-white/50 hover:bg-white/5 hover:text-[#C5A059] text-bold rounded disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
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
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#151515] border border-white/15 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-8 z-40 ring-4 ring-white/5 backdrop-blur-md"
          >
            <div className="flex items-center gap-3 select-none">
              <span className="bg-[#C5A059] px-3.5 py-1 rounded-full text-[12px] font-extrabold shadow-sm font-mono text-black">
                {selectedIds.length}
              </span>
              <span className="text-[13.5px] font-serif italic text-white/80">
                Items selected
              </span>
            </div>

            <div className="h-6 w-[1px] bg-white/10"></div>

            <div className="flex items-center gap-5 text-[10px] uppercase font-bold tracking-wider">
              {/* Trigger the spreadsheet with prefilled checkbox details! */}
              <button
                onClick={() => {
                  const targetItems = items.filter((i) => selectedIds.includes(i.id));
                  onOpenBulkModalPrefiltered(targetItems);
                  setSelectedIds([]);
                }}
                className="flex items-center gap-1.5 text-white/95 hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Issue Items
              </button>

              <button
                onClick={() => {
                  handleExportCSV();
                  setSelectedIds([]);
                }}
                className="flex items-center gap-1.5 text-white/95 hover:text-emerald-400 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export
              </button>

              <button
                onClick={handleDeleteSelected}
                className="flex items-center gap-1.5 text-red-400 hover:text-red-500 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            </div>

            <button
              onClick={() => setSelectedIds([])}
              className="ml-4 p-1 rounded-full hover:bg-white/5 text-white/40 hover:text-[#C5A059] transition-colors cursor-pointer"
              title="Clear Selection"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
