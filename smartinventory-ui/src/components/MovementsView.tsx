import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Inbox, RefreshCw } from 'lucide-react';
import { Movement } from '../types';
import { fetchAllMovements } from '../api';

export function MovementsView() {
  const [movements, setMovements] = useState<Movement[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchAllMovements();
      setMovements(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) {
    return (
      <div className="h-64 flex flex-col items-center justify-center gap-4">
        <span className="w-8 h-8 border-4 border-slate-200 border-t-brand-accent rounded-full animate-spin" />
        <span className="text-slate-500 font-medium">Loading movements...</span>
      </div>
    );
  }

  if (movements.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-sm">
        <div className="bg-brand-bg w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Inbox className="w-10 h-10 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">No movements recorded</h3>
        <p className="text-slate-500 max-w-sm mx-auto">
          Stock movements will appear here once you start recording inbound or outbound activity.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-800">All Stock Movements</h2>
        <button
          onClick={load}
          className="cursor-pointer p-2 text-slate-400 hover:text-brand-accent hover:bg-emerald-50 rounded-lg transition-colors"
          title="Refresh"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="bg-brand-bg border-b border-slate-100 text-slate-500 font-medium">
                <th className="px-6 py-4">Item</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((mov, i) => {
                const isInbound = mov.type === 'inbound';
                const date = new Date(mov.created_at);
                return (
                  <motion.tr
                    key={mov.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors last:border-0"
                  >
                    <td className="px-6 py-4">
                      <span className="font-medium text-slate-900">{mov.item?.name ?? `Item #${mov.item_id}`}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        isInbound ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {isInbound ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                        {isInbound ? 'Inbound' : 'Outbound'}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-700">
                      {isInbound ? '+' : '-'}{mov.quantity}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{mov.location}</td>
                    <td className="px-6 py-4 text-slate-500 text-xs">
                      {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
