
import { useState } from 'react';
import { 
  Table, 
  TableBody, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Order } from '@/types/database';
import { OrdersTableRow } from './OrdersTableRow';

interface RecentOrdersProps {
  isAdmin?: boolean;
  orders?: Order[];
  showDetails?: boolean;
  showStatus?: boolean;
  onOrderClick?: (orderId: string) => void;
}

const RecentOrders: React.FC<RecentOrdersProps> = ({ 
  isAdmin = false, 
  orders = [], 
  showDetails = false,
  onOrderClick 
}) => {
  // Use provided orders or fallback to mock data
  const displayOrders = orders.length > 0 ? orders : [
    {
      id: "ORD-1234",
      date: "12/05/2023",
      status: "entregue",
      total: 150.00,
      items: [{ name: "Shampoo Fortalecedor 300ml", quantity: 1, price: 150.00 }]
    },
    {
      id: "ORD-1235",
      date: "18/05/2023",
      status: "enviado",
      total: 120.00,
      items: [{ name: "Condicionador Nutritivo 250ml", quantity: 1, price: 120.00 }]
    },
    {
      id: "ORD-1236",
      date: "22/05/2023",
      status: "processando",
      total: 280.00,
      items: [{ name: "Kit Hidratação Profunda", quantity: 1, price: 280.00 }]
    },
    {
      id: "ORD-1237",
      date: "25/05/2023",
      status: "pendente",
      total: 180.00,
      items: [{ name: "Perfume Essence 100ml", quantity: 1, price: 180.00 }]
    },
    {
      id: "ORD-1238",
      date: "28/05/2023",
      status: "cancelado",
      total: 95.00,
      items: [{ name: "Creme Facial Antiidade", quantity: 1, price: 95.00 }]
    }
  ];

  return (
    <Card className="bg-caldeira-900 border-gold-500/10">
      <CardHeader>
        <CardTitle>Pedidos Recentes</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-gold-500/10">
              <TableHead>ID</TableHead>
              <TableHead>Data</TableHead>
              {isAdmin && <TableHead>Cliente</TableHead>}
              <TableHead>Valor</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayOrders.map((order) => (
              <OrdersTableRow
                key={order.id}
                order={order}
                isAdmin={isAdmin}
                showDetails={showDetails}
                onOrderClick={onOrderClick}
              />
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default RecentOrders;
