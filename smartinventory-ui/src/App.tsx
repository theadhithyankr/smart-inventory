import React, { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { StatCards } from './components/StatCards';
import { InventoryTable } from './components/InventoryTable';
import { MovementsView } from './components/MovementsView';
import { NewItemModal } from './components/Modals/NewItemModal';
import { MovementModal } from './components/Modals/MovementModal';
import { SlideOutPanel } from './components/SlideOutPanel';
import { ToastContainer } from './components/Toast';
import { Item, Movement, ToastMessage } from './types';
import { fetchItems, fetchLowStock, createItem, recordMovement, deleteItem } from './api';
import { Plus } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [items, setItems] = useState<Item[]>([]);
  const [lowStockItems, setLowStockItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [isNewItemModalOpen, setIsNewItemModalOpen] = useState(false);
  const [movementModalItem, setMovementModalItem] = useState<Item | null>(null);
  const [historyPanelItem, setHistoryPanelItem] = useState<Item | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'error', message: string) => {
    setToasts(prev => [...prev, { id: Math.random().toString(), type, message }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const loadData = async () => {
    try {
      const [all, low] = await Promise.all([fetchItems(), fetchLowStock()]);
      setItems(all);
      setLowStockItems(low);
    } catch (error) {
      console.error(error);
      addToast('error', 'Failed to load inventory data. Is the API server running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateItem = async (newItem: Omit<Item, 'id'>) => {
    try {
      await createItem(newItem);
      addToast('success', 'Item created successfully');
      loadData();
    } catch (error) {
      addToast('error', 'Failed to create item. Check that the Laravel backend is running.');
    }
  };

  const handleDeleteItem = async (id: number) => {
    try {
      await deleteItem(id);
      addToast('success', 'Item deleted successfully');
      loadData();
    } catch (error) {
      addToast('error', 'Failed to delete item.');
    }
  };

  const handleRecordMovement = async (itemId: number, movement: Omit<Movement, 'id' | 'item_id' | 'created_at'>) => {
    try {
      await recordMovement(itemId, movement);
      addToast('success', 'Movement recorded successfully');
      loadData();
    } catch (error) {
      addToast('error', 'Failed to record movement. Check that the Laravel backend is running.');
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans selection:bg-brand-accent/20 selection:text-brand-accent-hover text-slate-800 flex">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} activeView={activeView} onViewChange={setActiveView} />
      
      <div className="flex-1 flex flex-col md:ml-64 min-w-0 transition-all duration-300">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 p-6 lg:p-10 max-w-7xl w-full mx-auto">
          {activeView === 'dashboard' && (
            <>
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
              >
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Inventory Dashboard</h1>
                  <p className="text-slate-500 mt-1">Manage and track your warehouse stock in real-time.</p>
                </div>
                
                <button
                  onClick={() => setIsNewItemModalOpen(true)}
                  className="cursor-pointer px-5 py-2.5 bg-brand-accent hover:bg-brand-accent-hover text-white rounded-xl font-medium shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  New Item
                </button>
              </motion.div>

              {loading ? (
                <div className="h-64 flex flex-col items-center justify-center gap-4">
                  <span className="w-8 h-8 border-4 border-slate-200 border-t-brand-accent rounded-full animate-spin" />
                  <span className="text-slate-500 font-medium">Loading inventory...</span>
                </div>
              ) : (
                <>
                  <StatCards items={items} lowStockItems={lowStockItems} />
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-6 flex items-center justify-between"
                  >
                    <h2 className="text-lg font-semibold text-slate-800">Current Stock Level</h2>
                  </motion.div>
                  
                  <InventoryTable 
                    items={items} 
                    onOpenMovement={setMovementModalItem}
                    onOpenHistory={setHistoryPanelItem}
                    onDeleteItem={handleDeleteItem}
                  />
                </>
              )}
            </>
          )}

          {activeView === 'items' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 tracking-tight">All Items</h1>
                  <p className="text-slate-500 mt-1">View and manage all inventory items.</p>
                </div>
                <button
                  onClick={() => setIsNewItemModalOpen(true)}
                  className="cursor-pointer px-5 py-2.5 bg-brand-accent hover:bg-brand-accent-hover text-white rounded-xl font-medium shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  New Item
                </button>
              </div>

              {loading ? (
                <div className="h-64 flex flex-col items-center justify-center gap-4">
                  <span className="w-8 h-8 border-4 border-slate-200 border-t-brand-accent rounded-full animate-spin" />
                  <span className="text-slate-500 font-medium">Loading items...</span>
                </div>
              ) : (
                <InventoryTable 
                  items={items} 
                  onOpenMovement={setMovementModalItem}
                  onOpenHistory={setHistoryPanelItem}
                  onDeleteItem={handleDeleteItem}
                />
              )}
            </motion.div>
          )}

          {activeView === 'movements' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Movements</h1>
                <p className="text-slate-500 mt-1">Track all inbound and outbound stock activity.</p>
              </div>
              <MovementsView />
            </motion.div>
          )}
        </main>
      </div>

      {/* Overlays */}
      <NewItemModal 
        isOpen={isNewItemModalOpen} 
        onClose={() => setIsNewItemModalOpen(false)} 
        onSubmit={handleCreateItem} 
      />
      
      <MovementModal 
        item={movementModalItem} 
        onClose={() => setMovementModalItem(null)} 
        onSubmit={handleRecordMovement} 
      />

      <SlideOutPanel 
        item={historyPanelItem} 
        onClose={() => setHistoryPanelItem(null)} 
      />

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
