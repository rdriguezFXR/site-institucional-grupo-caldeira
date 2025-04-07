
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import Sidebar from '../components/dashboard/Sidebar';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  ClipboardCheck, 
  Package, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle 
} from 'lucide-react';

const UserQuotes = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [quotes, setQuotes] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Meus Orçamentos - Grupo Caldeira';
    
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-300">Pendente</Badge>;
      case 'approved':
        return <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-emerald-300">Aprovado</Badge>;
      case 'rejected':
        return <Badge variant="outline" className="bg-rose-100 text-rose-800 border-rose-300">Rejeitado</Badge>;
      default:
        return <Badge variant="outline">Desconhecido</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-amber-500" />;
      case 'approved':
        return <CheckCircle2 className="h-5 w-5 text-emerald-500" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-rose-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-background">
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
      <div className="flex-1 overflow-auto">
        <div className="p-4 md:p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">Meus Orçamentos</h1>
              <p className="text-muted-foreground">
                Acompanhe o status dos seus orçamentos solicitados
              </p>
            </div>
            <Button 
              onClick={() => navigate('/terceirizacao')}
              className="bg-gold-500 text-black hover:bg-gold-600"
            >
              <ClipboardCheck className="mr-2 h-4 w-4" />
              Solicitar Novo Orçamento
            </Button>
          </div>

          {quotes.length === 0 ? (
            <Card>
              <CardContent className="py-10">
                <div className="text-center">
                  <Package className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <h3 className="mt-4 text-lg font-medium">Nenhum orçamento encontrado</h3>
                  <p className="mt-2 text-muted-foreground">
                    Você ainda não solicitou nenhum orçamento. Clique no botão acima para solicitar seu primeiro orçamento.
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {quotes.map((quote) => (
                <Card key={quote.id} className="overflow-hidden">
                  <CardHeader className="bg-slate-50 dark:bg-slate-900">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">Orçamento #{quote.id.split('-')[0]}</CardTitle>
                      {getStatusBadge(quote.status)}
                    </div>
                    <CardDescription>
                      Solicitado em {new Date(quote.created_at).toLocaleDateString('pt-BR')}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="flex-grow">
                          <h4 className="font-medium">Produto Solicitado</h4>
                          <p className="text-muted-foreground">{quote.product_type}</p>
                        </div>
                        <div className="flex-shrink-0 w-16 h-16 bg-slate-100 rounded flex items-center justify-center">
                          <Package className="h-6 w-6 text-slate-400" />
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <h4 className="font-medium text-sm">Frasco</h4>
                          <p className="text-muted-foreground text-sm">{quote.bottle_type}</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm">Tamanho</h4>
                          <p className="text-muted-foreground text-sm">{quote.bottle_size}</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm">Quantidade</h4>
                          <p className="text-muted-foreground text-sm">{quote.quantity}</p>
                        </div>
                      </div>
                      
                      {quote.status !== 'pending' && (
                        <>
                          <Separator />
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(quote.status)}
                            <span className="font-medium">
                              {quote.status === 'approved' ? 'Orçamento aprovado! Nossa equipe entrará em contato.' : 
                               quote.status === 'rejected' ? 'Orçamento não aprovado. Entre em contato para mais informações.' : 
                               'Status desconhecido'}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="bg-slate-50 dark:bg-slate-900 flex justify-between">
                    <Button variant="outline" onClick={() => {
                      toast({
                        title: "Detalhes do orçamento",
                        description: "Funcionalidade em desenvolvimento",
                      });
                    }}>
                      Ver Detalhes
                    </Button>
                    {quote.status === 'approved' && (
                      <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => {
                        toast({
                          title: "Prosseguir com pedido",
                          description: "Funcionalidade em desenvolvimento",
                        });
                      }}>
                        Prosseguir com Pedido
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserQuotes;
