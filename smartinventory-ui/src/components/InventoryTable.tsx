import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { History, PlusCircle, Inbox, Trash2 } from 'lucide-react';
import { Item } from '../types';

interface InventoryTableProps {
  items: Item[];
  onOpenMovement: (item: Item) => void;
  onOpenHistory: (item: Item) => void;
  onDeleteItem: (id: number) => void;
}

export function InventoryTable({ items, onOpenMovement, onOpenHistory, onDeleteItem }: InventoryTableProps) {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-sm">
        <div className="bg-brand-bg w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Inbox className="w-10 h-10 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">No items found</h3>
        <p className="text-slate-500 max-w-sm mx-auto">
          Your inventory looks empty. Click "New Item" to start tracking your stock.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead>
            <tr className="bg-brand-bg border-b border-slate-100 text-slate-500 font-medium">
              <th className="px-6 py-4">Item Details</th>
              <th className="px-6 py-4">SKU</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {items.map((item, i) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group border-b border-slate-50 hover:bg-slate-50/80 transition-colors last:border-0"
                >
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{item.name}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                      {item.sku}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{item.location}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2.5 h-2.5 rounded-full ${
                          item.stock > 10 ? 'bg-emerald-400' : item.stock >= 5 ? 'bg-amber-400' : 'bg-rose-500'
                        }`}
                      />
                      <span className="font-medium text-slate-700">{item.stock} unit{item.stock !== 1 ? 's' : ''}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onOpenMovement(item)}
                        title="Record Movement"
                        className="p-2 text-slate-400 hover:text-brand-accent hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <PlusCircle className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => onOpenHistory(item)}
                        title="View History"
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <History className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete "${item.name}"? This cannot be undone.`)) {
                            onDeleteItem(item.id);
                          }
                        }}
                        title="Delete Item"
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
