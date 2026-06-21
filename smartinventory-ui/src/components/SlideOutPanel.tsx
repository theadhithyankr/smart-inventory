import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowDownRight, ArrowUpRight, Clock } from 'lucide-react';
import { Item, Movement } from '../types';
import { fetchMovements } from '../api';

interface SlideOutPanelProps {
  item: Item | null;
  onClose: () => void;
}

export function SlideOutPanel({ item, onClose }: SlideOutPanelProps) {
  const [movements, setMovements] = useState<Movement[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (item) {
      setLoading(true);
      fetchMovements(item.id)
        .then(data => {
          // Sort by latest first
          const sorted = data.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
          setMovements(sorted);
        })
        .finally(() => setLoading(false));
    }
  }, [item]);

  return (
    <AnimatePresence>
      {item && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 transition-opacity"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-96 glass-modal z-50 flex flex-col shadow-2xl border-l border-white/40"
          >
            <div className="flex items-center justify-between p-6 border-b border-slate-100/50 bg-white/50">
              <div>
                <h2 className="text-xl font-semibold text-slate-800">Movement History</h2>
                <p className="text-sm text-slate-500 mt-0.5">{item.name}</p>
              </div>
              <button 
                onClick={onClose} 
                className="p-2 text-slate-400 hover:text-slate-700 bg-white hover:bg-slate-50 rounded-full shadow-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-40 gap-3 text-slate-400">
                  <span className="w-6 h-6 border-2 border-slate-200 border-t-brand-accent rounded-full animate-spin" />
                  <span className="text-sm">Loading history...</span>
                </div>
              ) : movements.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-center bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 p-6">
                  <div className="bg-white p-3 rounded-full shadow-sm mb-3">
                    <Clock className="w-6 h-6 text-slate-400" />
                  </div>
                  <p className="text-slate-600 font-medium">No movements recorded</p>
                  <p className="text-sm text-slate-400 mt-1">Stock changes will appear here as a timeline.</p>
                </div>
              ) : (
                <div className="relative border-l-2 border-slate-100 ml-4 space-y-8 mt-2 pb-8">
                  {movements.map((mov, i) => {
                    const isInbound = mov.type === 'inbound';
                    const date = new Date(mov.created_at);
                    return (
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={mov.id} 
                        className="relative pl-8"
                      >
                        <div className={`absolute -left-[11px] top-1 w-5 h-5 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${
                          isInbound ? 'bg-emerald-500' : 'bg-rose-500'
                        }`} />
                        
                        <div className="glass-panel p-4 rounded-xl relative before:absolute before:top-4 before:-left-2 before:w-2 before:h-2 before:bg-white before:rotate-45 before:border-l before:border-b before:border-white/20">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {isInbound ? (
                                <ArrowDownRight className="w-4 h-4 text-emerald-600" />
                              ) : (
                                <ArrowUpRight className="w-4 h-4 text-rose-600" />
                              )}
                              <span className={`text-sm font-semibold ${isInbound ? 'text-emerald-700' : 'text-rose-700'}`}>
                                {isInbound ? 'Stock Added' : 'Stock Removed'}
                              </span>
                            </div>
                            <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-md">
                              {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          
                          <div className="flex items-end justify-between mt-3">
                            <div>
                              <p className="text-xs text-slate-500 mb-0.5">Quantity</p>
                              <p className="text-xl font-bold tracking-tight text-slate-800">
                                {isInbound ? '+' : '-'}{mov.quantity}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-slate-500 mb-0.5">Location</p>
                              <p className="text-sm font-medium text-slate-700">{mov.location}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
