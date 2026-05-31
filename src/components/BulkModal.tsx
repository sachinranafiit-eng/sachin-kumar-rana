import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Plus, Trash2, Upload } from 'lucide-react';
import { InventoryItem, Category, ItemStatus } from '../types';

interface SpreadsheetRow {
  localId: number;
  item: InventoryItem | null;
  nameSearch: string;
  qty: number;
  destination: string;
  date: string;
  note: string;
  showDropdown: boolean;
}

interface BulkModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: InventoryItem[];
  prefilledItems: InventoryItem[];
  onConfirmIssue: (issuedRows: { itemId: string; qty: number; destination: string; note: string }[]) => void;
  onConfirmAdd: (addedRows: { itemId: string; qty: number; note: string }[]) => void;
  showToast: (msg: string) => void;
}

export default function BulkModal({
  isOpen,
  onClose,
  items,
  prefilledItems,
  onConfirmIssue,
  onConfirmAdd,
  showToast,
}: BulkModalProps) {
  const [rows, setRows] = useState<SpreadsheetRow[]>([]);
  const [nextLocalId, setNextLocalId] = useState(1);

  // Sync / prefill spreadsheet rows when opened
  useEffect(() => {
    if (isOpen) {
      if (prefilledItems.length > 0) {
        let currentId = 1;
        const initialRows = prefilledItems.map((pi) => ({
          localId: currentId++,
          item: pi,
          nameSearch: pi.name,
          qty: pi.stockLevel > 0 ? Math.min(10, pi.stockLevel) : 10,
          destination: 'Project Alpha - Site B',
          date: new Date().toISOString().split('T')[0],
          note: 'Phase 2 structural support',
          showDropdown: false,
        }));
        setRows(initialRows);
        setNextLocalId(currentId);
      } else {
        // Start with some default mock spreadsheet content from Screenshot 4
        const item1 = items.find((i) => i.id === '#INV-01044') || items[0] || null;
        const item2 = items.find((i) => i.id === '#INV-01202') || items[1] || null;

        setRows([
          {
            localId: 1,
            item: item1,
            nameSearch: item1 ? item1.name : 'Structural Steel Beam H-200',
            qty: 12,
            destination: 'Project Alpha - Site B',
            date: '2026-05-31',
            note: 'Phase 2 structural support',
            showDropdown: false,
          },
          {
            localId: 2,
            item: item2,
            nameSearch: item2 ? item2.name : 'Industrial Grade Fasteners X-4',
            qty: 500,
            destination: 'Central Warehouse',
            date: '2026-05-31',
            note: 'Stock replenishment',
            showDropdown: false,
          },
          {
            localId: 3,
            item: null,
            nameSearch: '',
            qty: 0,
            destination: 'Select destination...',
            date: '',
            note: '',
            showDropdown: false,
          }
        ]);
        setNextLocalId(4);
      }
    }
  }, [isOpen, prefilledItems, items]);

  // Append new row
  const handleAddRow = () => {
    setRows([
      ...rows,
      {
        localId: nextLocalId,
        item: null,
        nameSearch: '',
        qty: 0,
        destination: 'Select destination...',
        date: new Date().toISOString().split('T')[0],
        note: '',
        showDropdown: false,
      }
    ]);
    setNextLocalId(nextLocalId + 1);
  };

  // Remove a row
  const handleRemoveRow = (localId: number) => {
    // Keep at least one row
    if (rows.length === 1) {
      setRows([
        {
          localId: nextLocalId,
          item: null,
          nameSearch: '',
          qty: 0,
          destination: 'Select destination...',
          date: new Date().toISOString().split('T')[0],
          note: '',
          showDropdown: false,
        }
      ]);
      setNextLocalId(nextLocalId + 1);
      return;
    }
    setRows(rows.filter((r) => r.localId !== localId));
  };

  // Cell Change Handlers
  const handleQtyChange = (localId: number, value: string) => {
    const parsed = parseInt(value, 10);
    const num = isNaN(parsed) ? 0 : Math.max(0, parsed);
    setRows(
      rows.map((r) => (r.localId === localId ? { ...r, qty: num } : r))
    );
  };

  const handleDestinationChange = (localId: number, value: string) => {
    setRows(
      rows.map((r) => (r.localId === localId ? { ...r, destination: value } : r))
    );
  };

  const handleDateChange = (localId: number, value: string) => {
    setRows(
      rows.map((r) => (r.localId === localId ? { ...r, date: value } : r))
    );
  };

  const handleNoteChange = (localId: number, value: string) => {
    setRows(
      rows.map((r) => (r.localId === localId ? { ...r, note: value } : r))
    );
  };

  const handleSearchInputChange = (localId: number, value: string) => {
    setRows(
      rows.map((r) => (r.localId === localId ? { ...r, nameSearch: value, showDropdown: true } : r))
    );
  };

  const handleSelectItem = (localId: number, item: InventoryItem) => {
    setRows(
      rows.map((r) =>
        r.localId === localId
          ? {
              ...r,
              item,
              nameSearch: item.name,
              qty: item.stockLevel > 0 ? Math.min(10, item.stockLevel) : 10,
              showDropdown: false,
            }
          : r
      )
    );
  };

  // CSV Import simulation
  const handleCSVImport = () => {
    // Select first couple items and populate spreadsheet
    const targetItems = items.slice(0, 3);
    let idCounter = nextLocalId;
    const importedRows = targetItems.map((ti) => ({
      localId: idCounter++,
      item: ti,
      nameSearch: ti.name,
      qty: 15,
      destination: 'Central Warehouse',
      date: new Date().toISOString().split('T')[0],
      note: 'CSV Import matching values',
      showDropdown: false,
    }));
    setRows([...rows.filter(r => r.item !== null), ...importedRows]);
    setNextLocalId(idCounter);
    showToast('Imported CSV inventory templates successfully!');
  };

  // Perform calculations for footers
  const uniqueSKUs = rows.filter((r) => r.item !== null).length;
  const totalUnitsCalculated = rows.reduce((sum, r) => sum + r.qty, 0);

  // Submit Operations
  const handleConfirmIssueSubmit = () => {
    const validRows = rows.filter((r) => r.item !== null && r.qty > 0);
    if (validRows.length === 0) {
      showToast('Error: Please specify item name and quantity for bulk action!');
      return;
    }

    // Check inventory levels
    const overdragRow = validRows.find((v) => v.item! && v.qty > v.item!.stockLevel);
    if (overdragRow) {
      alert(`Error! Requested issue quantity (${overdragRow.qty}) for "${overdragRow.item?.name}" exceeds current available stock Level (${overdragRow.item?.stockLevel}). Please adjust!`);
      return;
    }

    const payload = validRows.map((r) => ({
      itemId: r.item!.id,
      qty: r.qty,
      destination: r.destination,
      note: r.note,
    }));

    onConfirmIssue(payload);
    onClose();
  };

  const handleConfirmAddSubmit = () => {
    const validRows = rows.filter((r) => r.item !== null && r.qty > 0);
    if (validRows.length === 0) {
      showToast('Error: Please specify item name and quantity for bulk action!');
      return;
    }

    const payload = validRows.map((r) => ({
      itemId: r.item!.id,
      qty: r.qty,
      note: r.note,
    }));

    onConfirmAdd(payload);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-8 glass-overlay font-sans select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-[1280px] h-full max-h-[850px] shadow-2xl rounded-xl border border-[#c3c6d7] flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-8 py-5 border-b border-[#c3c6d7] flex items-center justify-between bg-white">
          <div>
            <h3 className="text-xl font-bold text-[#131b2e] leading-snug">
              Bulk Inventory Management
            </h3>
            <p className="text-[#505f76] text-[13px] mt-1 leading-tight">
              Add items to stock or issue them to specific project locations.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleCSVImport}
              className="flex items-center gap-2 px-4 py-2 border border-[#c3c6d7] rounded-lg text-[#505f76] hover:bg-[#f2f3ff] transition-colors text-[13px] font-semibold cursor-pointer"
            >
              <Upload className="w-4 h-4 text-[#737686]" />
              Import CSV
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-slate-100 text-[#737686] hover:text-[#ba1a1a] rounded-full transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dynamic excel Spreadsheet table */}
        <div className="flex-1 overflow-auto p-0 bg-white custom-scrollbar-vertical">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-[#c3c6d7]">
              <tr className="text-[#505f76] text-[12px] font-bold uppercase tracking-wider text-left">
                <th className="w-12 px-4 py-3 text-center">Row</th>
                <th className="px-4 py-3">Item Name / SKU</th>
                <th className="px-4 py-3 w-32">Quantity</th>
                <th className="px-4 py-3 w-64">Destination / Project</th>
                <th className="px-4 py-3 w-48">Date</th>
                <th className="px-4 py-3">Remarks</th>
                <th className="w-12 px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#cbd5e7]/30">
              {rows.map((row, idx) => {
                // Autocomplete searching list
                const filteredSuggestions = items.filter(
                  (i) =>
                    row.nameSearch.length > 0 &&
                    i.name.toLowerCase().includes(row.nameSearch.toLowerCase()) &&
                    i.id !== row.item?.id
                );

                return (
                  <tr
                    key={row.localId}
                    className="hover:bg-[#f2f3ff]/30 transition-colors group relative"
                  >
                    {/* Index numerical badge */}
                    <td className="px-4 py-2.5 text-center text-[#8c94a5] font-mono text-[12px]">
                      {idx + 1}
                    </td>

                    {/* Autocomplete Input */}
                    <td className="px-2 py-2 relative">
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Search item name or SKU..."
                          value={row.nameSearch}
                          onChange={(e) => handleSearchInputChange(row.localId, e.target.value)}
                          onFocus={() => {
                            setRows(rows.map(r => r.localId === row.localId ? { ...r, showDropdown: true } : r));
                          }}
                          className="w-full h-8 px-3 rounded border border-transparent hover:border-[#c3c6d7] focus:border-[#004ac6] bg-transparent focus:bg-white text-[13px] text-[#131b2e] transition-all outline-none"
                        />
                        <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8c94a5] w-3.5 h-3.5" />
                      </div>

                      {/* Suggestions list dropdown overlay */}
                      {row.showDropdown && filteredSuggestions.length > 0 && (
                        <div className="absolute left-2 right-2 mt-1 bg-white border border-[#cbd5e7] rounded-lg shadow-xl max-h-48 overflow-y-auto z-50 divide-y divide-slate-100">
                          {filteredSuggestions.map((item) => (
                            <button
                              key={item.id}
                              onClick={() => handleSelectItem(row.localId, item)}
                              className="w-full text-left px-3 py-2 hover:bg-[#eaedff] hover:text-[#004ac6] text-[12.5px] font-medium flex justify-between items-center transition-colors cursor-pointer"
                            >
                              <span className="truncate">{item.name}</span>
                              <span className="font-mono text-[11px] text-[#737686] ml-2">
                                {item.id} (Stock: {item.stockLevel} {item.unit})
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Soft backdrop closure helper */}
                      {row.showDropdown && (
                        <div
                          className="fixed inset-0 z-40 bg-transparent"
                          onClick={() => {
                            setRows(
                              rows.map((r) =>
                                r.localId === row.localId ? { ...r, showDropdown: false } : r
                              )
                            );
                          }}
                        />
                      )}
                    </td>

                    {/* Quantity field */}
                    <td className="px-2 py-2">
                      <input
                        type="number"
                        placeholder="0"
                        min="0"
                        value={row.qty || ''}
                        onChange={(e) => handleQtyChange(row.localId, e.target.value)}
                        className="w-full h-8 px-3 rounded border border-transparent hover:border-[#c3c6d7] focus:border-[#004ac6] bg-transparent focus:bg-white text-[13px] text-[#131b2e] transition-all outline-none font-mono"
                      />
                    </td>

                    {/* Destination field */}
                    <td className="px-2 py-2">
                      <select
                        value={row.destination}
                        onChange={(e) => handleDestinationChange(row.localId, e.target.value)}
                        className={`w-full h-8 px-2 rounded border border-transparent hover:border-[#c3c6d7] focus:border-[#004ac6] bg-transparent focus:bg-white text-[13px] transition-all outline-none cursor-pointer ${
                          row.destination === 'Select destination...' ? 'text-slate-400' : 'text-[#131b2e]'
                        }`}
                      >
                        <option disabled>Select destination...</option>
                        <option value="Project Alpha - Site B">Project Alpha - Site B</option>
                        <option value="Central Warehouse">Central Warehouse</option>
                        <option value="Maintenance Yard">Maintenance Yard</option>
                        <option value="Downtown Phase 3 Expansion">Downtown Phase 3 Expansion</option>
                      </select>
                    </td>

                    {/* Date picker */}
                    <td className="px-2 py-2">
                      <input
                        type="date"
                        value={row.date}
                        onChange={(e) => handleDateChange(row.localId, e.target.value)}
                        className="w-full h-8 px-3 rounded border border-transparent hover:border-[#c3c6d7] focus:border-[#004ac6] bg-transparent focus:bg-white text-[13px] text-[#131b2e] transition-all outline-none"
                      />
                    </td>

                    {/* Remarks/Notes */}
                    <td className="px-2 py-2">
                      <input
                        type="text"
                        placeholder="..."
                        value={row.note}
                        onChange={(e) => handleNoteChange(row.localId, e.target.value)}
                        className="w-full h-8 px-3 rounded border border-transparent hover:border-[#c3c6d7] focus:border-[#004ac6] bg-transparent focus:bg-white text-[13px] text-[#131b2e] transition-all outline-none"
                      />
                    </td>

                    {/* Deletion action */}
                    <td className="px-4 py-2.5 text-center">
                      <button
                        onClick={() => handleRemoveRow(row.localId)}
                        className="p-1 hover:bg-slate-100 text-slate-400 hover:text-[#ba1a1a] rounded transition-colors cursor-pointer"
                        title="Delete Row"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Plus Add New Row CTA button */}
          <div className="p-5 border-t border-slate-100 flex justify-center">
            <button
              onClick={handleAddRow}
              className="flex items-center gap-2 text-[#004ac6] hover:text-[#003ea8] hover:underline decoration-2 underline-offset-4 text-[13px] font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add New Row
            </button>
          </div>
        </div>

        {/* Modal Footer Summary Bar */}
        <div className="px-8 py-5 bg-[#faf8ff] border-t border-[#cbd5e7] flex items-center justify-between shadow-xs select-none">
          {/* Dynamic computations output stats */}
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-[#8c94a5] text-[10px] font-extrabold uppercase tracking-widest">
                Total Items
              </span>
              <span className="text-[#131b2e] font-bold text-[14.5px]">
                {uniqueSKUs} Unique SKUs
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#8c94a5] text-[10px] font-extrabold uppercase tracking-widest">
                Total Units
              </span>
              <span className="text-[#131b2e] font-bold text-[14.5px]">
                {totalUnitsCalculated.toLocaleString()} Units
              </span>
            </div>
          </div>

          {/* Core action confirmation triggers */}
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-white hover:bg-slate-50 border border-[#c3c6d7] text-[#505f76] rounded-lg text-[12.5px] font-bold transition-all active:scale-95 cursor-pointer"
            >
              Cancel
            </button>
            <div className="h-6 w-[1px] bg-[#c3c6d7] mx-1"></div>
            <button
              onClick={handleConfirmAddSubmit}
              className="px-5 py-2.5 bg-[#505f76] hover:bg-[#3d4a5d] text-white rounded-lg text-[12.5px] font-bold transition-all active:scale-95 cursor-pointer hover:shadow-xs"
            >
              Confirm Bulk Add
            </button>
            <button
              onClick={handleConfirmIssueSubmit}
              className="px-5 py-2.5 bg-[#004ac6] hover:bg-[#003ea8] text-white rounded-lg text-[12.5px] font-bold transition-all active:scale-95 cursor-pointer hover:shadow-md"
            >
              Confirm Bulk Issue
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
