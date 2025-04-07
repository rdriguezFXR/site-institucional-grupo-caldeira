
export type OrderStatus = 'pendente' | 'processando' | 'enviado' | 'entregue' | 'cancelado';
export type PaymentStatus = 'processando' | 'aprovado' | 'pendente' | 'recusado';

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  total: number;
  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
  shippingDate?: string;
  deliveryDate?: string;
}

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string | null;
          phone: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name?: string | null;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string | null;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      quotes: {
        Row: {
          id: string;
          user_id: string;
          product_type: string;
          bottle_type: string;
          bottle_size: string;
          quantity: string;
          description: string | null;
          custom_label: boolean | null;
          fragrance: string | null;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          product_type: string;
          bottle_type: string;
          bottle_size: string;
          quantity: string;
          description?: string | null;
          custom_label?: boolean | null;
          fragrance?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          product_type?: string;
          bottle_type?: string;
          bottle_size?: string;
          quantity?: string;
          description?: string | null;
          custom_label?: boolean | null;
          fragrance?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};
