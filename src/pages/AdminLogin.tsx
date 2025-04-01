
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import AuthForm from '../components/auth/AuthForm';
import { useToast } from '@/hooks/use-toast';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Admin Login - Grupo Caldeira';
    
    // Verificar se já está logado como admin
    const userRole = localStorage.getItem('userRole');
    if (userRole === 'admin') {
      navigate('/admin/dashboard');
      toast({
        title: "Já logado",
        description: "Você já está logado como administrador.",
      });
    }
  }, [navigate, toast]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-grow py-8 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-md mx-auto text-center mb-6 md:mb-10">
            <h1 className="text-2xl md:text-3xl font-bold text-caldeira-800 mb-2 md:mb-4">
              <span className="text-gold-500">Administração</span>
            </h1>
            <p className="text-gray-600">
              Área restrita. Por favor, faça login para acessar o painel administrativo.
            </p>
          </div>
          
          <div className="flex justify-center">
            <AuthForm mode="login" redirectTo="/admin/dashboard" isAdmin={true} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminLogin;
