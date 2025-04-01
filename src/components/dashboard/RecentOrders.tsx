
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, MoreVertical, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Order {
  id: string;
  date: string;
  client: string;
  product: string;
  amount: string;
  status: 'pendente' | 'processando' | 'enviado' | 'entregue' | 'cancelado';
}

const statusStyles = {
  pendente: "bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/10",
  processando: "bg-blue-500/20 text-blue-500 hover:bg-blue-500/10",
  enviado: "bg-purple-500/20 text-purple-500 hover:bg-purple-500/10",
  entregue: "bg-green-500/20 text-green-500 hover:bg-green-500/10",
  cancelado: "bg-red-500/20 text-red-500 hover:bg-red-500/10",
};

interface RecentOrdersProps {
  isAdmin?: boolean;
}

const RecentOrders: React.FC<RecentOrdersProps> = ({ isAdmin = false }) => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  // Mock data - in a real application this would come from an API
  const recentOrders: Order[] = [
    {
      id: "#ORD-1234",
      date: "12/05/2023",
      client: isAdmin ? "Maria Silva" : "Você",
      product: "Shampoo Fortalecedor 300ml",
      amount: "R$ 150,00",
      status: "entregue"
    },
    {
      id: "#ORD-1235",
      date: "18/05/2023",
      client: isAdmin ? "Carlos Oliveira" : "Você",
      product: "Condicionador Nutritivo 250ml",
      amount: "R$ 120,00",
      status: "enviado"
    },
    {
      id: "#ORD-1236",
      date: "22/05/2023",
      client: isAdmin ? "Ana Pereira" : "Você",
      product: "Kit Hidratação Profunda",
      amount: "R$ 280,00",
      status: "processando"
    },
    {
      id: "#ORD-1237",
      date: "25/05/2023",
      client: isAdmin ? "João Santos" : "Você",
      product: "Perfume Essence 100ml",
      amount: "R$ 180,00",
      status: "pendente"
    },
    {
      id: "#ORD-1238",
      date: "28/05/2023",
      client: isAdmin ? "Paulo Mendes" : "Você",
      product: "Creme Facial Antiidade",
      amount: "R$ 95,00",
      status: "cancelado"
    }
  ];

  const viewOrderDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsDialogOpen(true);
  };

  const updateOrderStatus = (id: string, newStatus: Order['status']) => {
    toast({
      title: "Status atualizado",
      description: `Pedido ${id} marcado como "${newStatus}"`,
    });
  };

  const getOrderIdNumber = (orderId: string) => {
    return orderId.replace('#ORD-', '');
  };

  return (
    <>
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
                <TableHead>Produto</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id} className="border-gold-500/10">
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  {isAdmin && <TableCell>{order.client}</TableCell>}
                  <TableCell>{order.product}</TableCell>
                  <TableCell>{order.amount}</TableCell>
                  <TableCell>
                    <Badge className={statusStyles[order.status]} variant="outline">
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Abrir menu</span>
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-caldeira-800 border-gold-500/20">
                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-gold-500/10" />
                        
                        {!isAdmin && (
                          <DropdownMenuItem 
                            asChild
                            className="text-gray-200 focus:text-white focus:bg-caldeira-700"
                          >
                            <Link to={`/dashboard/pedido/${getOrderIdNumber(order.id)}`}>
                              <ExternalLink className="w-4 h-4 mr-2" /> Ver página completa
                            </Link>
                          </DropdownMenuItem>
                        )}
                        
                        <DropdownMenuItem 
                          className="text-gray-200 focus:text-white focus:bg-caldeira-700"
                          onClick={() => viewOrderDetails(order)}
                        >
                          <Eye className="w-4 h-4 mr-2" /> Ver detalhes rápidos
                        </DropdownMenuItem>
                        
                        {isAdmin && (
                          <>
                            <DropdownMenuSeparator className="bg-gold-500/10" />
                            <DropdownMenuItem 
                              className="text-gray-200 focus:text-white focus:bg-caldeira-700"
                              onClick={() => updateOrderStatus(order.id, 'processando')}
                            >
                              Marcar como Processando
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-gray-200 focus:text-white focus:bg-caldeira-700"
                              onClick={() => updateOrderStatus(order.id, 'enviado')}
                            >
                              Marcar como Enviado
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-gray-200 focus:text-white focus:bg-caldeira-700"
                              onClick={() => updateOrderStatus(order.id, 'entregue')}
                            >
                              Marcar como Entregue
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-gray-200 focus:text-white focus:bg-caldeira-700"
                              onClick={() => updateOrderStatus(order.id, 'cancelado')}
                            >
                              Cancelar pedido
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Order Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-caldeira-900 border-gold-500/20">
          <DialogHeader>
            <DialogTitle>Detalhes do Pedido {selectedOrder?.id}</DialogTitle>
            <DialogDescription>
              Informações completas sobre o pedido
            </DialogDescription>
          </DialogHeader>
          
          {selectedOrder && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-400">ID do Pedido</h4>
                  <p className="text-white">{selectedOrder.id}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-400">Data</h4>
                  <p className="text-white">{selectedOrder.date}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-400">Cliente</h4>
                  <p className="text-white">{selectedOrder.client}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-400">Status</h4>
                  <Badge className={statusStyles[selectedOrder.status]} variant="outline">
                    {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                  </Badge>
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
                    <TableRow className="border-gold-500/10">
                      <TableCell>{selectedOrder.product}</TableCell>
                      <TableCell>1</TableCell>
                      <TableCell className="text-right">{selectedOrder.amount}</TableCell>
                    </TableRow>
                    {/* In a real app, this would be a list of items */}
                  </TableBody>
                </Table>
              </div>
              
              <div className="border-t border-gold-500/20 pt-4">
                <div className="flex justify-between">
                  <h4 className="font-medium">Total</h4>
                  <p className="font-bold text-gold-500">{selectedOrder.amount}</p>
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
              
              {!isAdmin && (
                <div className="mt-4">
                  <Button asChild className="w-full bg-gold-500 hover:bg-gold-600 text-black">
                    <Link to={`/dashboard/pedido/${getOrderIdNumber(selectedOrder.id)}`}>
                      Ver Página Completa do Pedido
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default RecentOrders;
