import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  'https://bnnyqrtreizuugbeulnw.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJubnlxcnRyZWl6dXVnYmV1bG53Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3MjA4NTksImV4cCI6MjA5MDI5Njg1OX0.Kb6Vx4t79dSdL3bWNM7h9nJxYWWan3kJX8E45XWUOPA'
);

export type Product = {
  id: string; title: string; description: string;
  price: number; image_url: string; category: string;
  active: boolean; created_at: string;
};
export type Order = {
  id: string; items: {id:string;title:string;price:number;qty:number}[];
  total: number; address: string; notes: string;
  status: string; customer_name: string; customer_phone: string; created_at: string;
};
export type Customer = {
  id: string; name: string; phone: string; address: string;
  order_count: number; last_order_at: string; created_at: string;
};
export type SiteContent = {
  id: string; key: string; label: string; value: string; type: string;
};
