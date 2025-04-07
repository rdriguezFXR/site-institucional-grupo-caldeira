
import { TableCell, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MoreVertical } from 'lucide-react';
import { OrderStatus, Order } from '@/types/database';
import { OrderStatusBadge } from './OrderStatusBadge';
import { OrderActionsMenu } from './OrderActionsMenu';
import { formatCurrency } from '@/utils/formatters';

interface OrdersTableRowProps {
  order: Order;
  isAdmin?: boolean;
  showDetails?: boolean;
  onOrderClick?: (orderId: string) => void;
}

export const OrdersTableRow = ({ 
  order, 
  isAdmin = false, 
  showDetails = false,
  onOrderClick 
}: OrdersTableRowProps) => {
  const handleOrderClick = () => {
    if (showDetails && onOrderClick) {
      onOrderClick(getOrderIdNumber(order.id));
    }
  };

  const getOrderIdNumber = (orderId: string) => {
    return orderId.replace('#ORD-', '').replace('ORD-', '');
  };

  return (
    <TableRow 
      key={order.id} 
      className="border-gold-500/10 cursor-pointer" 
      onClick={handleOrderClick}
    >
      <TableCell className="font-medium">{order.id}</TableCell>
      <TableCell>{order.date}</TableCell>
      {isAdmin && <TableCell>{isAdmin ? "Cliente Exemplo" : "Você"}</TableCell>}
      <TableCell>{formatCurrency(order.total)}</TableCell>
      <TableCell>
        <OrderStatusBadge status={order.status} />
      </TableCell>
      <TableCell className="text-right">
        <OrderActionsMenu 
          order={order}
          isAdmin={isAdmin}
          showDetails={showDetails}
        />
      </TableCell>
    </TableRow>
  );
};
