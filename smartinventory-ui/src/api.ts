import { Item, Movement } from './types';

const API_BASE = 'http://127.0.0.1:8000/api';

export async function fetchItems(): Promise<Item[]> {
  const res = await fetch(`${API_BASE}/inventory`);
  if (!res.ok) throw new Error('Failed to fetch items');
  return res.json();
}

export async function fetchLowStock(): Promise<Item[]> {
  const res = await fetch(`${API_BASE}/inventory/low-stock`);
  if (!res.ok) throw new Error('Failed to fetch low stock items');
  return res.json();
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

export async function deleteItem(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/inventory/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete item');
}

export async function fetchAllMovements(): Promise<Movement[]> {
  const res = await fetch(`${API_BASE}/movements`);
  if (!res.ok) throw new Error('Failed to fetch movements');
  return res.json();
}

export async function fetchMovements(itemId: number): Promise<Movement[]> {
  const res = await fetch(`${API_BASE}/inventory/${itemId}/movements`);
  if (!res.ok) throw new Error('Failed to fetch movements');
  return res.json();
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
