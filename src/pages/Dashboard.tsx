
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DashboardStats from '../components/dashboard/DashboardStats';
import RecentOrders from '../components/dashboard/orders/RecentOrders';
import UserOrderProcess from '../components/dashboard/UserOrderProcess';
import UserPaymentInfo from '../components/dashboard/UserPaymentInfo';
import UserUpcomingProducts from '../components/dashboard/UserUpcomingProducts';
import Sidebar from '../components/dashboard/Sidebar';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Order, OrderStatus, PaymentStatus } from '@/types/database';

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, profile } = useAuth();
  const [quotes, setQuotes] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Dashboard - Grupo Caldeira';
    
    // Buscar orçamentos do usuário
    const fetchQuotes = async () => {
      try {
        if (user) {
          const { data, error } = await supabase
            .from('quotes')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });
          
          if (error) throw error;
          
          setQuotes(data || []);
        }
      } catch (error) {
        console.error('Error fetching quotes:', error);
        toast({
          title: "Erro ao carregar dados",
          description: "Não foi possível carregar seus orçamentos.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuotes();
  }, [navigate, toast, user]);

  if (isLoading) {
    return <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Carregando informações...</p>
          </div>
        </div>
      </div>;
  }

  // Mock data for now - would be replaced with real data from backend
  const mockUserData = {
    orders: [{
      id: 'ORD-1234',
      date: '15/05/2023',
      status: 'entregue' as OrderStatus,
      total: 350.99,
      items: [{
        name: 'Shampoo Dubai',
        quantity: 2,
        price: 125.50
      }, {
        name: 'Condicionador Dubai',
        quantity: 1,
        price: 99.99
      }],
      shippingDate: '20/05/2023',
      deliveryDate: '28/05/2023'
    }, {
      id: 'ORD-1235',
      date: '10/06/2023',
      status: 'enviado' as OrderStatus,
      total: 420.50,
      items: [{
        name: 'Kit Agora Sou',
        quantity: 1,
        price: 420.50
      }],
      shippingDate: '15/06/2023'
    }, {
      id: 'ORD-1236',
      date: '02/07/2023',
      status: 'processando' as OrderStatus,
      total: 550.00,
      items: [{
        name: 'Bicosmético Facial Kit',
        quantity: 1,
        price: 350.00
      }, {
        name: 'Sérum Like Facial',
        quantity: 1,
        price: 200.00
      }]
    }],
    payments: [{
      id: 'PAY-1234',
      orderId: 'ORD-1234',
      status: 'aprovado' as PaymentStatus,
      method: 'Cartão de Crédito',
      date: '15/05/2023',
      amount: 350.99
    }],
    upcomingLaunches: [{
      id: 'LAUNCH-1',
      name: 'Nova Linha Dubai',
      description: 'Lançamento da nova linha de produtos Dubai para cabelos cacheados',
      date: '15/08/2023',
      image: '/placeholder.svg'
    }, {
      id: 'LAUNCH-2',
      name: 'Kit Like Premium',
      description: 'Kit completo com todos os produtos da linha Like',
      date: '01/09/2023',
      image: '/placeholder.svg'
    }]
  };

  const latestOrder = mockUserData?.orders[0];
  
  // Transform quotes to match orders format for UI
  const quotesAsOrders: Order[] = quotes.map(quote => ({
    id: quote.id,
    date: new Date(quote.created_at).toLocaleDateString('pt-BR'),
    status: quote.status as OrderStatus,
    total: 0, // Price would be determined later
    items: [{
      name: `Orçamento: ${quote.product_type}`,
      quantity: 1,
      price: 0
    }]
  }));

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-4 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-1 text-foreground">Bem-vindo, {profile?.name || 'Usuário'}</h1>
          <p className="text-muted-foreground mb-4 md:mb-8">
            Veja suas informações e orçamentos recentes
          </p>

          <div className="grid grid-cols-1 gap-4 md:gap-6 mb-4 md:mb-8">
            <DashboardStats 
              totalOrders={quotes.length} 
              pendingOrders={quotes.filter(q => q.status === 'pending').length} 
              totalSpent={0} // Would be calculated from actual orders
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-8">
            {latestOrder && (
              <UserOrderProcess 
                status={latestOrder.status} 
                orderDate={latestOrder.date} 
                shippingDate={latestOrder.shippingDate} 
                deliveryDate={latestOrder.deliveryDate} 
              />
            )}
            
            {mockUserData?.payments[0] && (
              <UserPaymentInfo 
                status={mockUserData.payments[0].status} 
                method={mockUserData.payments[0].method} 
                date={mockUserData.payments[0].date} 
                amount={mockUserData.payments[0].amount} 
              />
            )}
          </div>

          <Tabs defaultValue="quotes">
            <TabsList className="mb-4 md:mb-6 w-full md:w-auto">
              <TabsTrigger value="quotes" className="flex-1 md:flex-none">Meus Orçamentos</TabsTrigger>
              <TabsTrigger value="orders" className="flex-1 md:flex-none">Meus Pedidos</TabsTrigger>
              <TabsTrigger value="launches" className="flex-1 md:flex-none">Lançamentos</TabsTrigger>
            </TabsList>
            
            <TabsContent value="quotes">
              <RecentOrders 
                orders={quotesAsOrders} 
                showDetails 
                onOrderClick={quoteId => navigate(`/dashboard/orcamentos/${quoteId}`)} 
              />
            </TabsContent>
            
            <TabsContent value="orders">
              <RecentOrders 
                orders={mockUserData?.orders} 
                showDetails 
                onOrderClick={orderId => navigate(`/dashboard/pedido/${orderId}`)} 
              />
            </TabsContent>
            
            <TabsContent value="launches">
              <UserUpcomingProducts launches={mockUserData?.upcomingLaunches} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
