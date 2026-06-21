import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRightLeft } from 'lucide-react';
import { Item, Movement } from '../../types';

interface MovementModalProps {
  item: Item | null;
  onClose: () => void;
  onSubmit: (itemId: number, movement: Omit<Movement, 'id' | 'item_id' | 'created_at'>) => Promise<void>;
}

export function MovementModal({ item, onClose, onSubmit }: MovementModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    type: 'inbound' as 'inbound' | 'outbound',
    quantity: 1,
    location: item?.location || '',
  });

  // Keep location updated if item changes
  React.useEffect(() => {
    if (item) {
      setFormData(prev => ({ ...prev, location: item.location }));
    }
  }, [item]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!item) return;
    setLoading(true);
    try {
      await onSubmit(item.id, formData);
      onClose();
      // reset forms
      setFormData({ type: 'inbound', quantity: 1, location: '' });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent outline-none transition-all";
  const labelClasses = "block text-sm font-medium text-slate-700 mb-1.5";

  return (
    <AnimatePresence>
      {item && (
        <React.Fragment>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 transition-opacity"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-modal w-full max-w-md rounded-2xl p-6 pointer-events-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-slate-800">Record Movement</h2>
                  <p className="text-sm text-slate-500 mt-1">{item.name}</p>
                </div>
                <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100/50 transition-colors cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className={labelClasses}>Movement Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, type: 'inbound' })}
                      className={`cursor-pointer px-4 py-3 rounded-xl border-2 font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                        formData.type === 'inbound'
                          ? 'border-emerald-500 bg-emerald-50/50 text-emerald-700'
                          : 'border-slate-100 bg-white text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full ${formData.type === 'inbound' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                      Inbound
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, type: 'outbound' })}
                      className={`cursor-pointer px-4 py-3 rounded-xl border-2 font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                        formData.type === 'outbound'
                          ? 'border-rose-500 bg-rose-50/50 text-rose-700'
                          : 'border-slate-100 bg-white text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full ${formData.type === 'outbound' ? 'bg-rose-500' : 'bg-slate-300'}`} />
                      Outbound
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClasses}>Current Stock</label>
                    <input
                      disabled
                      type="number"
                      className={`${inputClasses} bg-slate-100 text-slate-500`}
                      value={item.stock}
                    />
                  </div>
                  <div>
                    <label className={labelClasses}>Quantity</label>
                    <input
                      required
                      type="number"
                      min="1"
                      // if outbound, max should not exceed current stock technically, but backend should handle this ideally
                      max={formData.type === 'outbound' ? item.stock : undefined}
                      className={inputClasses}
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClasses}>Location</label>
                  <input
                    required
                    type="text"
                    className={inputClasses}
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading || (formData.type === 'outbound' && formData.quantity > item.stock)}
                    className="cursor-pointer px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-brand-accent hover:bg-brand-accent-hover shadow-lg shadow-emerald-500/30 transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <ArrowRightLeft className="w-4 h-4" />
                    )}
                    Confirm Movement
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
