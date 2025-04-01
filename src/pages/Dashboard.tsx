
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar';
import DashboardStats from '../components/dashboard/DashboardStats';
import RecentOrders from '../components/dashboard/RecentOrders';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';

const Dashboard = () => {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('Revendedor');
  const [lastLogin, setLastLogin] = useState<Date>(new Date());
  
  useEffect(() => {
    // In a real application, this would come from an authentication context
    const role = localStorage.getItem('userRole');
    setUserRole(role);
    document.title = 'Dashboard - Grupo Caldeira';
    
    // Simulando dados do usuário
    setUserName('Maria Silva');
    setLastLogin(new Date());
  }, []);

  // Redirect if not logged in
  if (userRole === null) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="flex h-screen bg-black">
      <Sidebar isAdmin={false} />
      
      <main className="flex-1 overflow-y-auto bg-caldeira-950 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Olá, {userName}</h1>
              <p className="text-gray-400">
                Último acesso: {format(lastLogin, "dd/MM/yyyy 'às' HH:mm")}
              </p>
            </div>
            
            <Card className="mt-4 md:mt-0 bg-caldeira-900 border-gold-500/10 w-full md:w-auto">
              <CardContent className="p-4">
                <p className="text-sm text-gray-400">Seu ID de Revendedor</p>
                <p className="text-xl font-bold text-gold-500">#RV-5421</p>
              </CardContent>
            </Card>
          </div>
          
          <DashboardStats isAdmin={false} />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
            <Card className="bg-caldeira-900 border-gold-500/10 lg:col-span-2">
              <CardHeader>
                <CardTitle>Status de Pagamentos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-caldeira-800 rounded-md">
                    <div>
                      <p className="font-medium text-white">Pagamento de Abril</p>
                      <p className="text-sm text-gray-400">Fatura #INV-2023-04</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gold-500">R$ 1.250,00</p>
                      <p className="text-sm text-green-500">Pago em 05/04/2023</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-caldeira-800 rounded-md">
                    <div>
                      <p className="font-medium text-white">Pagamento de Maio</p>
                      <p className="text-sm text-gray-400">Fatura #INV-2023-05</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gold-500">R$ 1.450,00</p>
                      <p className="text-sm text-yellow-500">Pendente - Vencimento 15/05/2023</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-caldeira-800 rounded-md">
                    <div>
                      <p className="font-medium text-white">Pagamento de Junho</p>
                      <p className="text-sm text-gray-400">Fatura #INV-2023-06</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gold-500">R$ 1.350,00</p>
                      <p className="text-sm text-gray-400">Aguardando - Vencimento 15/06/2023</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-caldeira-900 border-gold-500/10">
              <CardHeader>
                <CardTitle>Próximos Lançamentos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-caldeira-800 rounded-md">
                    <p className="font-medium text-white">Shampoo Nutritivo</p>
                    <p className="text-sm text-gray-400 mt-1">Lançamento em 20/05/2023</p>
                    <div className="mt-2 flex items-center">
                      <div className="bg-gold-500/20 text-gold-500 text-xs px-2 py-1 rounded">
                        Pré-venda disponível
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-caldeira-800 rounded-md">
                    <p className="font-medium text-white">Kit Rejuvenescedor</p>
                    <p className="text-sm text-gray-400 mt-1">Lançamento em 10/06/2023</p>
                    <div className="mt-2 flex items-center">
                      <div className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
                        Em breve
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-8">
            <RecentOrders isAdmin={false} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
