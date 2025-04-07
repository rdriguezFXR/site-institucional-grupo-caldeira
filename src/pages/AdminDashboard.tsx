
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar';
import DashboardStats from '../components/dashboard/DashboardStats';
import RecentOrders from '../components/dashboard/orders/RecentOrders';

const AdminDashboard = () => {
  const [userRole, setUserRole] = useState<string | null>(null);
  
  useEffect(() => {
    // In a real application, this would come from an authentication context
    const role = localStorage.getItem('userRole');
    setUserRole(role);
    document.title = 'Admin Dashboard - Grupo Caldeira';
  }, []);

  // Redirect if not logged in as admin
  if (userRole !== 'admin') {
    return <Navigate to="/admin/login" />;
  }

  return (
    <div className="flex h-screen bg-black">
      <Sidebar isAdmin={true} />
      
      <main className="flex-1 overflow-y-auto bg-caldeira-950 p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-white mb-6">Painel Administrativo</h1>
          
          <DashboardStats isAdmin={true} />
          
          <div className="mt-8">
            <RecentOrders isAdmin={true} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
