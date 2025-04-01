
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import {
  BarChart3,
  Home,
  LogOut,
  Menu,
  Package,
  Settings,
  ShoppingCart,
  Users,
  X,
} from 'lucide-react';

interface SidebarProps {
  isAdmin?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isAdmin = false }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();

  const baseRoute = isAdmin ? '/admin' : '/dashboard';

  const menuItems = [
    {
      title: 'Dashboard',
      icon: <BarChart3 size={20} />,
      path: `${baseRoute}`,
    },
    ...(isAdmin
      ? [
          {
            title: 'Produtos',
            icon: <Package size={20} />,
            path: `${baseRoute}/produtos`,
          },
          {
            title: 'Vendedores',
            icon: <Users size={20} />,
            path: `${baseRoute}/vendedores`,
          },
          {
            title: 'Pedidos',
            icon: <ShoppingCart size={20} />,
            path: `${baseRoute}/pedidos`,
          },
        ]
      : [
          {
            title: 'Meus Pedidos',
            icon: <ShoppingCart size={20} />,
            path: `${baseRoute}/pedidos`,
          },
          {
            title: 'Catálogo',
            icon: <Package size={20} />,
            path: `${baseRoute}/catalogo`,
          },
        ]),
    {
      title: 'Configurações',
      icon: <Settings size={20} />,
      path: `${baseRoute}/configuracoes`,
    },
    {
      title: 'Voltar ao Site',
      icon: <Home size={20} />,
      path: '/',
    },
  ];

  const handleLogout = () => {
    // In a real app, implement actual logout logic here
    localStorage.removeItem('userRole');
    toast({
      title: "Logout realizado",
      description: "Você foi desconectado com sucesso.",
    });
    navigate('/');
  };

  return (
    <div
      className={cn(
        'h-screen bg-caldeira-950 border-r border-gold-500/20 transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gold-500/20">
          {!collapsed && (
            <h2 className="text-lg font-bold text-white">
              <span className="text-gold-500">GRUPO</span> CALDEIRA
            </h2>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-400 hover:text-white hover:bg-caldeira-800"
          >
            {collapsed ? <Menu size={20} /> : <X size={20} />}
          </Button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 py-6 overflow-y-auto">
          <nav className="px-2 space-y-1">
            {menuItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <div
                  className={cn(
                    'flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    location.pathname === item.path
                      ? 'bg-gold-500/10 text-gold-500'
                      : 'text-gray-400 hover:bg-caldeira-800 hover:text-white'
                  )}
                >
                  <span className="mr-3">{item.icon}</span>
                  {!collapsed && <span>{item.title}</span>}
                </div>
              </Link>
            ))}
          </nav>
        </div>

        {/* Logout Button */}
        <div className="p-4 border-t border-gold-500/20">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className={cn(
              'flex items-center w-full text-gray-400 hover:bg-caldeira-800 hover:text-white',
              collapsed ? 'justify-center' : 'justify-start'
            )}
          >
            <LogOut size={20} className="mr-2" />
            {!collapsed && <span>Sair</span>}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
