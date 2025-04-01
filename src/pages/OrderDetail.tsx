
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CalendarIcon, CreditCard, Package, Truck, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import Sidebar from '../components/dashboard/Sidebar';
import UserOrderProcess from '../components/dashboard/UserOrderProcess';
import { useToast } from '@/hooks/use-toast';

// Mock data - em produção, isso viria do Supabase
const mockOrders = [
  {
    id: 'ORD-1234',
    date: '15/05/2023',
    status: 'entregue',
    customerName: 'Usuário Teste',
    customerEmail: 'usuario@teste.com',
    shippingAddress: {
      street: 'Rua Exemplo, 123',
      city: 'São Paulo',
      state: 'SP',
      zipcode: '01234-567'
    },
    items: [
      { id: 'ITEM-1', name: 'Shampoo Dubai', quantity: 2, price: 125.50 },
      { id: 'ITEM-2', name: 'Condicionador Dubai', quantity: 1, price: 99.99 }
    ],
    payment: {
      method: 'Cartão de Crédito',
      status: 'aprovado',
      date: '15/05/2023'
    },
    shipping: {
      method: 'Sedex',
      trackingNumber: 'SX1234567890BR',
      cost: 25.00,
      estimatedDelivery: '25/05/2023',
      shippingDate: '20/05/2023',
      deliveryDate: '28/05/2023'
    },
    subtotal: 350.99,
    total: 375.99,
    notes: 'Entrega realizada com sucesso.'
  },
  {
    id: 'ORD-1235',
    date: '10/06/2023',
    status: 'enviado',
    customerName: 'Usuário Teste',
    customerEmail: 'usuario@teste.com',
    shippingAddress: {
      street: 'Rua Exemplo, 123',
      city: 'São Paulo',
      state: 'SP',
      zipcode: '01234-567'
    },
    items: [
      { id: 'ITEM-3', name: 'Kit Agora Sou', quantity: 1, price: 420.50 }
    ],
    payment: {
      method: 'Boleto Bancário',
      status: 'aprovado',
      date: '10/06/2023'
    },
    shipping: {
      method: 'PAC',
      trackingNumber: 'PX9876543210BR',
      cost: 18.00,
      estimatedDelivery: '25/06/2023',
      shippingDate: '15/06/2023'
    },
    subtotal: 420.50,
    total: 438.50,
    notes: 'Produto enviado, aguardando entrega.'
  },
  {
    id: 'ORD-1236',
    date: '02/07/2023',
    status: 'processando',
    customerName: 'Usuário Teste',
    customerEmail: 'usuario@teste.com',
    shippingAddress: {
      street: 'Rua Exemplo, 123',
      city: 'São Paulo',
      state: 'SP',
      zipcode: '01234-567'
    },
    items: [
      { id: 'ITEM-4', name: 'Bicosmético Facial Kit', quantity: 1, price: 350.00 },
      { id: 'ITEM-5', name: 'Sérum Like Facial', quantity: 1, price: 200.00 }
    ],
    payment: {
      method: 'Pix',
      status: 'pendente'
    },
    shipping: {
      method: 'Sedex',
      cost: 25.00,
      estimatedDelivery: '10/07/2023'
    },
    subtotal: 550.00,
    total: 575.00,
    notes: 'Aguardando confirmação de pagamento.'
  }
];

const OrderDetail = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [order, setOrder] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Pedido ${orderId} - Grupo Caldeira`;

    // Verificar se o usuário está autenticado
    const userRole = localStorage.getItem('userRole');
    
    if (!userRole) {
      toast({
        title: "Acesso Negado",
        description: "Você precisa estar logado para acessar esta página.",
        variant: "destructive"
      });
      navigate('/login');
      return;
    }

    // Simular carregamento de dados do pedido
    // Em produção, isso seria uma chamada para o Supabase
    setTimeout(() => {
      const foundOrder = mockOrders.find(o => o.id === orderId);
      
      if (foundOrder) {
        setOrder(foundOrder);
      } else {
        toast({
          title: "Pedido não encontrado",
          description: "O pedido solicitado não foi encontrado.",
          variant: "destructive"
        });
        navigate('/dashboard');
      }
      
      setIsLoading(false);
    }, 1000);
  }, [orderId, navigate, toast]);

  if (isLoading) {
    return (
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Carregando informações do pedido...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!order) return null;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center mb-8">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/dashboard')}
              className="mr-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Pedido {order.id}</h1>
              <p className="text-muted-foreground">Realizado em {order.date}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <UserOrderProcess 
              status={order.status}
              orderDate={order.date}
              shippingDate={order.shipping.shippingDate}
              deliveryDate={order.shipping.deliveryDate}
            />

            <Card>
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
                <CardDescription>Informações gerais sobre seu pedido</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-5 w-5 text-muted-foreground" />
                      <span className="text-muted-foreground">Data do Pedido</span>
                    </div>
                    <span>{order.date}</span>
                  </div>

                  <div className="flex justify-between">
                    <div className="flex items-center space-x-2">
                      <CreditCard className="h-5 w-5 text-muted-foreground" />
                      <span className="text-muted-foreground">Pagamento</span>
                    </div>
                    <span className={`${
                      order.payment.status === 'aprovado' 
                        ? 'text-green-600 dark:text-green-400' 
                        : order.payment.status === 'pendente' 
                          ? 'text-amber-600 dark:text-amber-400' 
                          : 'text-destructive'
                    }`}>
                      {order.payment.status === 'aprovado' ? 'Aprovado' : 
                       order.payment.status === 'pendente' ? 'Pendente' : 'Recusado'}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <div className="flex items-center space-x-2">
                      <Package className="h-5 w-5 text-muted-foreground" />
                      <span className="text-muted-foreground">Método de Pagamento</span>
                    </div>
                    <span>{order.payment.method}</span>
                  </div>

                  {order.payment.date && (
                    <div className="flex justify-between">
                      <div className="flex items-center space-x-2">
                        <CalendarIcon className="h-5 w-5 text-muted-foreground" />
                        <span className="text-muted-foreground">Data do Pagamento</span>
                      </div>
                      <span>{order.payment.date}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <div className="flex items-center space-x-2">
                      <Truck className="h-5 w-5 text-muted-foreground" />
                      <span className="text-muted-foreground">Método de Envio</span>
                    </div>
                    <span>{order.shipping.method}</span>
                  </div>

                  {order.shipping.trackingNumber && (
                    <div className="flex justify-between">
                      <div className="flex items-center space-x-2">
                        <ClipboardCheck className="h-5 w-5 text-muted-foreground" />
                        <span className="text-muted-foreground">Código de Rastreio</span>
                      </div>
                      <span className="font-mono">{order.shipping.trackingNumber}</span>
                    </div>
                  )}
                </div>

                {order.notes && (
                  <div className="mt-4 p-3 bg-muted rounded-md">
                    <p className="text-sm">{order.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Itens do Pedido</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produto</TableHead>
                      <TableHead className="text-right">Qtd.</TableHead>
                      <TableHead className="text-right">Preço Unit.</TableHead>
                      <TableHead className="text-right">Subtotal</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {order.items.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell className="text-right">{item.quantity}</TableCell>
                        <TableCell className="text-right">{formatCurrency(item.price)}</TableCell>
                        <TableCell className="text-right">{formatCurrency(item.price * item.quantity)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Frete</span>
                    <span>{formatCurrency(order.shipping.cost)}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>{formatCurrency(order.total)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Endereço de Entrega</CardTitle>
              </CardHeader>
              <CardContent>
                <address className="not-italic">
                  <p>{order.shippingAddress.street}</p>
                  <p>{order.shippingAddress.city}, {order.shippingAddress.state}</p>
                  <p>CEP: {order.shippingAddress.zipcode}</p>
                </address>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Precisa de ajuda?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Se você precisar de assistência com seu pedido, entre em contato com nosso time de suporte.
                </p>
                <div className="flex space-x-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => window.open('mailto:suporte@grupocaldeira.com.br')}
                  >
                    Email
                  </Button>
                  <Button 
                    variant="default"
                    className="flex-1 bg-gold-500 hover:bg-gold-600"
                    onClick={() => window.open('https://wa.me/5511999999999')}
                  >
                    WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
