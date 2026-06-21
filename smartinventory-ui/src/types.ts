export interface Item {
  id: number;
  name: string;
  sku: string;
  stock: number;
  location: string;
  created_at?: string;
  updated_at?: string;
}

export interface Movement {
  id: number;
  item_id: number;
  quantity: number;
  type: 'inbound' | 'outbound';
  location: string;
  created_at: string;
  item?: Item;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error';
  message: string;
}
