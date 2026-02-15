export type Category = {
  id: string;
  name: string;
  parent_id?: string; // For subcategories if needed
  sort_order: number;
  active: boolean;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  category: string; // Matches Category.id
  subcategory?: string;
  price: number;
  stock: number; // 0 means out of stock
  image_url: string;
  active: boolean;
  sort_order: number;
  tags?: string[]; // e.g., ["Promo", "Nuevo", "Vegetariano"]
};

export type Settings = {
  whatsapp_phone: string;
  opening_hours_json: string; // JSON string of hours
  min_order: number;
  delivery_fee: number;
  delivery_rules_json?: string; // Complex rules if needed
  mp_link: string; // Mercado Pago link template or general link
  message_template: string;
  is_open_override?: boolean; // Manual override
};

export type CartItem = Product & {
  quantity: number;
  notes?: string;
};

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'shipped' | 'delivered' | 'cancelled';

export type PaymentMethod = 'cash' | 'transfer' | 'mercadopago';
export type DeliveryType = 'delivery' | 'pickup';

export type Order = {
  id: string;
  created_at: string; // ISO string
  customer_name: string;
  customer_phone: string;
  delivery_type: DeliveryType;
  address?: string; // Required if delivery
  neighborhood?: string; // Required if delivery
  reference?: string; 
  payment_method: PaymentMethod;
  items_json: string; // Stored as JSON string in sheets, parsed to CartItem[] in app
  notes?: string;
  subtotal: number;
  delivery_fee: number;
  total: number;
  status: OrderStatus;
};
