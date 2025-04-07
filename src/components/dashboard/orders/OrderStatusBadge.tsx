
import { Badge } from '@/components/ui/badge';
import { OrderStatus } from '@/types/database';

const statusStyles: Record<OrderStatus, string> = {
  pendente: "bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/10",
  processando: "bg-blue-500/20 text-blue-500 hover:bg-blue-500/10",
  enviado: "bg-purple-500/20 text-purple-500 hover:bg-purple-500/10",
  entregue: "bg-green-500/20 text-green-500 hover:bg-green-500/10",
  cancelado: "bg-red-500/20 text-red-500 hover:bg-red-500/10",
};

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export const OrderStatusBadge = ({ status }: OrderStatusBadgeProps) => {
  const displayStatus = status.charAt(0).toUpperCase() + status.slice(1);
  
  return (
    <Badge className={statusStyles[status]} variant="outline">
      {displayStatus}
    </Badge>
  );
};
