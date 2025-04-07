
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar';
import RecentOrders from '../components/dashboard/RecentOrders';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Order, OrderStatus } from '@/types/database';

const UserQuotes = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [quotes, setQuotes] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = 'Meus Orçamentos - Grupo Caldeira';
    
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
  }, [user, toast]);

  // Transform quotes to display in the orders format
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

  if (isLoading) {
    return (
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Carregando orçamentos...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 p-4 md:p-8">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">Meus Orçamentos</h1>
          <p className="text-muted-foreground">
            Veja todos os seus orçamentos solicitados
          </p>
        </div>

        {quotes.length > 0 ? (
          <RecentOrders 
            orders={quotesAsOrders} 
            showStatus={true} 
            showDetails={true} 
            onOrderClick={(orderId) => navigate(`/dashboard/orcamento/${orderId}`)} 
          />
        ) : (
          <div className="bg-card p-8 rounded-lg border border-border text-center">
            <h3 className="text-xl font-medium mb-2">Nenhum orçamento encontrado</h3>
            <p className="text-muted-foreground mb-4">
              Você ainda não solicitou nenhum orçamento conosco.
            </p>
            <button 
              onClick={() => navigate('/terceirizacao')} 
              className="bg-gold-500 text-black px-4 py-2 rounded hover:bg-gold-600 transition-colors"
            >
              Solicitar Orçamento
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserQuotes;
