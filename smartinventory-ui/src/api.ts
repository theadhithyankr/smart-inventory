import { Item, Movement } from './types';

const API_BASE = 'http://127.0.0.1:8000/api';

export async function fetchItems(): Promise<Item[]> {
  try {
    const res = await fetch(`${API_BASE}/inventory`);
    if (!res.ok) throw new Error('Failed to fetch items');
    return res.json();
  } catch (err) {
    console.warn('API unavailable, returning mock data', err);
    return [
      { id: 1, name: 'Laptop ThinkPad X1', sku: 'LAP-TP-X1-001', stock: 25, location: 'Warehouse A' },
      { id: 2, name: 'Wireless Mouse', sku: 'ACC-WM-002', stock: 120, location: 'Warehouse B' },
      { id: 3, name: 'Ergonomic Chair', sku: 'FUR-EC-003', stock: 4, location: 'Warehouse A' },
      { id: 4, name: 'USB-C Hub', sku: 'ACC-UH-004', stock: 0, location: 'Warehouse C' },
    ];
  }
}

export async function fetchLowStock(): Promise<Item[]> {
  try {
    const res = await fetch(`${API_BASE}/inventory/low-stock`);
    if (!res.ok) throw new Error('Failed to fetch low stock items');
    return res.json();
  } catch (err) {
    return [
      { id: 3, name: 'Ergonomic Chair', sku: 'FUR-EC-003', stock: 4, location: 'Warehouse A' },
      { id: 4, name: 'USB-C Hub', sku: 'ACC-UH-004', stock: 0, location: 'Warehouse C' },
    ];
  }
}

export async function createItem(item: Omit<Item, 'id'>): Promise<Item> {
  const res = await fetch(`${API_BASE}/inventory`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error('Failed to create item');
  return res.json();
}

export async function fetchMovements(itemId: number): Promise<Movement[]> {
  try {
    const res = await fetch(`${API_BASE}/inventory/${itemId}/movements`);
    if (!res.ok) throw new Error('Failed to fetch movements');
    return res.json();
  } catch (err) {
    // Generate mock movements for preview
    return [
      { id: 101, item_id: itemId, quantity: 50, type: 'inbound', location: 'Warehouse A', created_at: new Date(Date.now() - 86400000 * 2).toISOString() },
      { id: 102, item_id: itemId, quantity: 25, type: 'outbound', location: 'Warehouse A', created_at: new Date(Date.now() - 86400000).toISOString() },
    ];
  }
}

export async function recordMovement(itemId: number, movement: Omit<Movement, 'id' | 'item_id' | 'created_at'>): Promise<Movement> {
  const res = await fetch(`${API_BASE}/inventory/${itemId}/movement`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(movement),
  });
  if (!res.ok) throw new Error('Failed to record movement');
  return res.json();
}
