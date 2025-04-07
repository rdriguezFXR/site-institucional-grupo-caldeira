
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import AuthForm from '../components/auth/AuthForm';
import Chatbot from '../components/chatbot/Chatbot';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Login - Grupo Caldeira';
    
    // Verificar se já está logado
    if (!isLoading && user) {
      // Se já estiver logado, redirecionar para dashboard
      navigate('/dashboard');
      toast({
        title: "Já logado",
        description: "Você já está logado no sistema.",
      });
    }
  }, [navigate, toast, user, isLoading]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow py-8 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-md mx-auto text-center mb-6 md:mb-10">
            <h1 className="text-2xl md:text-3xl font-bold text-caldeira-800 mb-2 md:mb-4">
              <span className="text-gold-500">Acesse</span> sua conta
            </h1>
            <p className="text-gray-600">
              Entre na sua conta para acessar o dashboard de vendas 
              ou cadastre-se como revendedor.
            </p>
          </div>
          
          <div className="flex justify-center">
            <AuthForm mode="login" redirectTo="/dashboard" />
          </div>
        </div>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Login;
