
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DashboardStats from '../components/dashboard/DashboardStats';
import RecentOrders from '../components/dashboard/RecentOrders';
import UserOrderProcess from '../components/dashboard/UserOrderProcess';
import UserPaymentInfo from '../components/dashboard/UserPaymentInfo';
import UserUpcomingProducts from '../components/dashboard/UserUpcomingProducts';
import Sidebar from '../components/dashboard/Sidebar';
import { useToast } from '@/hooks/use-toast';

// Mock data - em produção, isso viria do Supabase
const mockUserData = {
  name: 'Usuário Teste',
  email: 'usuario@teste.com',
  orders: [
    {
      id: 'ORD-1234',
      date: '15/05/2023',
      status: 'entregue',
      total: 350.99,
      items: [
        { name: 'Shampoo Dubai', quantity: 2, price: 125.50 },
        { name: 'Condicionador Dubai', quantity: 1, price: 99.99 }
      ],
      shippingDate: '20/05/2023',
      deliveryDate: '28/05/2023'
    },
    {
      id: 'ORD-1235',
      date: '10/06/2023',
      status: 'enviado',
      total: 420.50,
      items: [
        { name: 'Kit Agora Sou', quantity: 1, price: 420.50 }
      ],
      shippingDate: '15/06/2023'
    },
    {
      id: 'ORD-1236',
      date: '02/07/2023',
      status: 'processando',
      total: 550.00,
      items: [
        { name: 'Bicosmético Facial Kit', quantity: 1, price: 350.00 },
        { name: 'Sérum Like Facial', quantity: 1, price: 200.00 }
      ]
    }
  ],
  payments: [
    {
      id: 'PAY-1234',
      orderId: 'ORD-1234',
      status: 'aprovado',
      method: 'Cartão de Crédito',
      date: '15/05/2023',
      amount: 350.99
    },
    {
      id: 'PAY-1235',
      orderId: 'ORD-1235',
      status: 'aprovado',
      method: 'Boleto Bancário',
      date: '10/06/2023',
      amount: 420.50
    },
    {
      id: 'PAY-1236',
      orderId: 'ORD-1236',
      status: 'pendente',
      method: 'Pix',
      amount: 550.00
    }
  ],
  upcomingLaunches: [
    {
      id: 'LAUNCH-1',
      name: 'Nova Linha Dubai',
      description: 'Lançamento da nova linha de produtos Dubai para cabelos cacheados',
      date: '15/08/2023',
      image: '/placeholder.svg'
    },
    {
      id: 'LAUNCH-2',
      name: 'Kit Like Premium',
      description: 'Kit completo com todos os produtos da linha Like',
      date: '01/09/2023',
      image: '/placeholder.svg'
    }
  ]
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Dashboard - Grupo Caldeira';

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

    // Simular carregamento de dados do usuário
    // Em produção, isso seria uma chamada para o Supabase
    setTimeout(() => {
      setUser(mockUserData);
      setIsLoading(false);
    }, 1000);
  }, [navigate, toast]);

  if (isLoading) {
    return (
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Carregando informações...</p>
          </div>
        </div>
      </div>
    );
  }

  const latestOrder = user?.orders[0];

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-1">Bem-vindo, {user?.name}</h1>
          <p className="text-muted-foreground mb-8">
            Veja suas informações e pedidos recentes
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <DashboardStats 
              totalOrders={user?.orders.length}
              pendingOrders={user?.orders.filter(o => o.status === 'processando').length}
              totalSpent={user?.orders.reduce((sum, order) => sum + order.total, 0)}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {latestOrder && (
              <UserOrderProcess 
                status={latestOrder.status}
                orderDate={latestOrder.date}
                shippingDate={latestOrder.shippingDate}
                deliveryDate={latestOrder.deliveryDate}
              />
            )}
            
            {user?.payments[0] && (
              <UserPaymentInfo 
                status={user.payments[0].status}
                method={user.payments[0].method}
                date={user.payments[0].date}
                amount={user.payments[0].amount}
              />
            )}
          </div>

          <Tabs defaultValue="orders">
            <TabsList className="mb-6">
              <TabsTrigger value="orders">Meus Pedidos</TabsTrigger>
              <TabsTrigger value="launches">Lançamentos</TabsTrigger>
            </TabsList>
            
            <TabsContent value="orders">
              <RecentOrders 
                orders={user?.orders} 
                showDetails
                onOrderClick={(orderId) => navigate(`/dashboard/pedido/${orderId}`)}
              />
            </TabsContent>
            
            <TabsContent value="launches">
              <UserUpcomingProducts launches={user?.upcomingLaunches} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
