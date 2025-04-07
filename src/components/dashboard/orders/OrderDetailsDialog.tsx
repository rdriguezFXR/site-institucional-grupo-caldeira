
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Order } from '@/types/database';
import { OrderStatusBadge } from './OrderStatusBadge';
import { formatCurrency } from '@/utils/formatters';

interface OrderDetailsDialogProps {
  order: Order;
  isAdmin?: boolean;
  showDetails?: boolean;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export const OrderDetailsDialog = ({ 
  order, 
  isAdmin = false,
  showDetails = false,
  isOpen,
  onOpenChange
}: OrderDetailsDialogProps) => {
  const getOrderIdNumber = (orderId: string) => {
    return orderId.replace('#ORD-', '').replace('ORD-', '');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-caldeira-900 border-gold-500/20">
        <DialogHeader>
          <DialogTitle>Detalhes do Pedido {order.id}</DialogTitle>
          <DialogDescription>
            Informações completas sobre o pedido
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-gray-400">ID do Pedido</h4>
              <p className="text-white">{order.id}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-400">Data</h4>
              <p className="text-white">{order.date}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-400">Cliente</h4>
              <p className="text-white">{isAdmin ? "Cliente Exemplo" : "Você"}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-400">Status</h4>
              <OrderStatusBadge status={order.status} />
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">Itens do Pedido</h4>
            <Table>
              <TableHeader>
                <TableRow className="border-gold-500/10">
                  <TableHead>Produto</TableHead>
                  <TableHead>Quantidade</TableHead>
                  <TableHead className="text-right">Valor</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {order.items.map((item, index) => (
                  <TableRow key={index} className="border-gold-500/10">
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell className="text-right">{formatCurrency(item.price * item.quantity)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          <div className="border-t border-gold-500/20 pt-4">
            <div className="flex justify-between">
              <h4 className="font-medium">Total</h4>
              <p className="font-bold text-gold-500">{formatCurrency(order.total)}</p>
            </div>
          </div>
          
          <div className="border-t border-gold-500/20 pt-4">
            <h4 className="text-sm font-medium text-gray-400 mb-2">Endereço de Entrega</h4>
            <p className="text-white">
              Rua Exemplo, 123<br />
              Bairro Centro<br />
              São Paulo - SP<br />
              CEP: 00000-000
            </p>
          </div>
          
          {showDetails && (
            <div className="mt-4">
              <Button asChild className="w-full bg-gold-500 hover:bg-gold-600 text-black">
                <Link to={`/dashboard/pedido/${getOrderIdNumber(order.id)}`}>
                  Ver Página Completa do Pedido
                </Link>
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
