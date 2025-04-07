
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Eye, MoreVertical, ExternalLink } from 'lucide-react';
import { Order } from '@/types/database';
import { useToast } from '@/hooks/use-toast';
import { OrderDetailsDialog } from './OrderDetailsDialog';

interface OrderActionsMenuProps {
  order: Order;
  isAdmin?: boolean;
  showDetails?: boolean;
}

export const OrderActionsMenu = ({ 
  order, 
  isAdmin = false,
  showDetails = false 
}: OrderActionsMenuProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const getOrderIdNumber = (orderId: string) => {
    return orderId.replace('#ORD-', '').replace('ORD-', '');
  };

  const updateOrderStatus = (id: string, newStatus: Order['status']) => {
    toast({
      title: "Status atualizado",
      description: `Pedido ${id} marcado como "${newStatus}"`,
    });
  };
  
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0" onClick={(e) => e.stopPropagation()}>
            <span className="sr-only">Abrir menu</span>
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-caldeira-800 border-gold-500/20">
          <DropdownMenuLabel>Ações</DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-gold-500/10" />
          
          {showDetails && (
            <DropdownMenuItem 
              asChild
              className="text-gray-200 focus:text-white focus:bg-caldeira-700"
              onClick={(e) => e.stopPropagation()}
            >
              <Link to={`/dashboard/pedido/${getOrderIdNumber(order.id)}`}>
                <ExternalLink className="w-4 h-4 mr-2" /> Ver página completa
              </Link>
            </DropdownMenuItem>
          )}
          
          <DropdownMenuItem 
            className="text-gray-200 focus:text-white focus:bg-caldeira-700"
            onClick={(e) => {
              e.stopPropagation();
              setIsDialogOpen(true);
            }}
          >
            <Eye className="w-4 h-4 mr-2" /> Ver detalhes rápidos
          </DropdownMenuItem>
          
          {isAdmin && (
            <>
              <DropdownMenuSeparator className="bg-gold-500/10" />
              <DropdownMenuItem 
                className="text-gray-200 focus:text-white focus:bg-caldeira-700"
                onClick={(e) => {
                  e.stopPropagation();
                  updateOrderStatus(order.id, 'processando');
                }}
              >
                Marcar como Processando
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="text-gray-200 focus:text-white focus:bg-caldeira-700"
                onClick={(e) => {
                  e.stopPropagation();
                  updateOrderStatus(order.id, 'enviado');
                }}
              >
                Marcar como Enviado
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="text-gray-200 focus:text-white focus:bg-caldeira-700"
                onClick={(e) => {
                  e.stopPropagation();
                  updateOrderStatus(order.id, 'entregue');
                }}
              >
                Marcar como Entregue
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="text-gray-200 focus:text-white focus:bg-caldeira-700"
                onClick={(e) => {
                  e.stopPropagation();
                  updateOrderStatus(order.id, 'cancelado');
                }}
              >
                Cancelar pedido
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <OrderDetailsDialog
        order={order}
        isAdmin={isAdmin}
        showDetails={showDetails}
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </>
  );
};
