
import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Package, 
  Truck, 
  CheckCircle, 
  Clock 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import Sidebar from '../components/dashboard/Sidebar';

interface OrderItem {
  id: string;
  product: string;
  quantity: number;
  price: string;
}

interface Order {
  id: string;
  date: string;
  status: 'pendente' | 'processando' | 'enviado' | 'entregue' | 'cancelado';
  paymentStatus: 'pago' | 'pendente' | 'cancelado';
  paymentDate?: string;
  items: OrderItem[];
  total: string;
  tracking?: string;
  address: {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

const statusStyles = {
  pendente: "bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/10",
  processando: "bg-blue-500/20 text-blue-500 hover:bg-blue-500/10",
  enviado: "bg-purple-500/20 text-purple-500 hover:bg-purple-500/10",
  entregue: "bg-green-500/20 text-green-500 hover:bg-green-500/10",
  cancelado: "bg-red-500/20 text-red-500 hover:bg-red-500/10",
};

const OrderDetail = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    // In a real application, this would come from an authentication context
    const role = localStorage.getItem('userRole');
    setUserRole(role);
    
    // In a real application, this would be an API call
    setTimeout(() => {
      setOrder({
        id: orderId || "#ORD-1234",
        date: "12/05/2023",
        status: "enviado",
        paymentStatus: "pago",
        paymentDate: "10/05/2023",
        items: [
          {
            id: "ITEM-1",
            product: "Shampoo Fortalecedor 300ml",
            quantity: 2,
            price: "R$ 75,00"
          },
          {
            id: "ITEM-2",
            product: "Condicionador Nutritivo 250ml",
            quantity: 1,
            price: "R$ 65,00"
          }
        ],
        total: "R$ 215,00",
        tracking: "BR123456789",
        address: {
          street: "Rua Exemplo",
          number: "123",
          neighborhood: "Centro",
          city: "São Paulo",
          state: "SP",
          zipCode: "00000-000"
        }
      });
      setLoading(false);
      document.title = `Pedido ${orderId} - Grupo Caldeira`;
    }, 1000);
  }, [orderId]);
  
  // Redirect if not logged in
  if (userRole === null) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="flex h-screen bg-black">
      <Sidebar isAdmin={false} />
      
      <main className="flex-1 overflow-y-auto bg-caldeira-950 p-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <Link to="/dashboard">
              <Button variant="ghost" className="text-white hover:text-gold-500">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Voltar ao Dashboard
              </Button>
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-60">
              <div className="text-gold-500 text-xl">Carregando detalhes do pedido...</div>
            </div>
          ) : order ? (
            <>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    Detalhes do Pedido {order.id}
                  </h1>
                  <p className="text-gray-400">
                    Realizado em {order.date}
                  </p>
                </div>
                
                <Badge className={statusStyles[order.status]} variant="outline">
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <Card className="bg-caldeira-900 border-gold-500/10">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-400">Status do Pedido</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      {order.status === 'pendente' && <Clock className="h-5 w-5 text-yellow-500 mr-2" />}
                      {order.status === 'processando' && <Package className="h-5 w-5 text-blue-500 mr-2" />}
                      {order.status === 'enviado' && <Truck className="h-5 w-5 text-purple-500 mr-2" />}
                      {order.status === 'entregue' && <CheckCircle className="h-5 w-5 text-green-500 mr-2" />}
                      {order.status === 'cancelado' && <Clock className="h-5 w-5 text-red-500 mr-2" />}
                      <span className="text-white font-medium">
                        {order.status === 'pendente' && 'Aguardando processamento'}
                        {order.status === 'processando' && 'Em processamento'}
                        {order.status === 'enviado' && 'Enviado para entrega'}
                        {order.status === 'entregue' && 'Entregue com sucesso'}
                        {order.status === 'cancelado' && 'Pedido cancelado'}
                      </span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-caldeira-900 border-gold-500/10">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-400">Pagamento</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center">
                      {order.paymentStatus === 'pago' && <CheckCircle className="h-5 w-5 text-green-500 mr-2" />}
                      {order.paymentStatus === 'pendente' && <Clock className="h-5 w-5 text-yellow-500 mr-2" />}
                      {order.paymentStatus === 'cancelado' && <Clock className="h-5 w-5 text-red-500 mr-2" />}
                      <span className="text-white font-medium">
                        {order.paymentStatus === 'pago' && `Pago em ${order.paymentDate}`}
                        {order.paymentStatus === 'pendente' && 'Pagamento pendente'}
                        {order.paymentStatus === 'cancelado' && 'Pagamento cancelado'}
                      </span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-caldeira-900 border-gold-500/10">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-400">Rastreamento</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {order.tracking ? (
                      <div className="flex flex-col">
                        <span className="text-white font-medium">{order.tracking}</span>
                        <a 
                          href={`https://www.correios.com.br/rastreamento/${order.tracking}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-gold-500 hover:underline mt-1"
                        >
                          Rastrear no site dos Correios
                        </a>
                      </div>
                    ) : (
                      <span className="text-gray-400">Não disponível</span>
                    )}
                  </CardContent>
                </Card>
              </div>
              
              <Card className="bg-caldeira-900 border-gold-500/10 mb-6">
                <CardHeader>
                  <CardTitle>Itens do Pedido</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gold-500/10">
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-400">Produto</th>
                          <th className="px-4 py-3 text-center text-sm font-medium text-gray-400">Quantidade</th>
                          <th className="px-4 py-3 text-right text-sm font-medium text-gray-400">Preço</th>
                          <th className="px-4 py-3 text-right text-sm font-medium text-gray-400">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {order.items.map((item) => (
                          <tr key={item.id} className="border-b border-gold-500/10">
                            <td className="px-4 py-4 text-sm text-white">{item.product}</td>
                            <td className="px-4 py-4 text-sm text-center text-white">{item.quantity}</td>
                            <td className="px-4 py-4 text-sm text-right text-white">{item.price}</td>
                            <td className="px-4 py-4 text-sm text-right font-medium text-white">
                              {`R$ ${parseFloat(item.price.replace('R$ ', '').replace(',', '.')) * item.quantity}`}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr>
                          <td colSpan={3} className="px-4 py-4 text-right font-medium text-white">Total</td>
                          <td className="px-4 py-4 text-right font-bold text-gold-500">{order.total}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-caldeira-900 border-gold-500/10">
                <CardHeader>
                  <CardTitle>Endereço de Entrega</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white">
                    {order.address.street}, {order.address.number}<br />
                    {order.address.neighborhood}<br />
                    {order.address.city} - {order.address.state}<br />
                    CEP: {order.address.zipCode}
                  </p>
                </CardContent>
              </Card>
            </>
          ) : (
            <div className="text-center py-10">
              <h2 className="text-xl text-white mb-2">Pedido não encontrado</h2>
              <p className="text-gray-400">O pedido solicitado não existe ou não está disponível.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default OrderDetail;
