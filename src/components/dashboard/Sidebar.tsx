
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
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
        'h-screen bg-sidebar transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          {!collapsed && (
            <div className="flex items-center">
              <img 
                src="https://github.com/rdriguezFXR/AgoraSou---Assets/blob/main/Icon%20AgoraSou/Post%20para%20Instagram%20Feliz%20dia%20das%20Mulheres%20(1920%20x%20500%20px)%20(1080%20x%201080%20px)%20(1).png?raw=true" 
                alt="Dia das Mulheres" 
                className="h-6 w-6 mr-1 rounded-full"
              />
              <div className="h-6 w-6 mr-2">
                <svg viewBox="0 0 1084 1084" className="h-full w-full text-sidebar-foreground">
                  <path fill="currentColor" d="M542,103C800,103 1010,313 1010,571C1010,829 800,1039 542,1039C404,1039 281,982 191,891C101,800 74,677 74,571C74,313 284,103 542,103ZM542,196C336,196 167,365 167,571C167,777 336,946 542,946C748,946 917,777 917,571C917,365 748,196 542,196ZM631,515L631,788L538,788L538,515L309,515L309,422L631,422L631,515Z" />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-sidebar-foreground">
                <span className="text-sidebar-primary">GRUPO</span> CALDEIRA
              </h2>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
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
                      ? 'bg-sidebar-primary/10 text-sidebar-primary'
                      : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
                  )}
                >
                  <span className="mr-3">{item.icon}</span>
                  {!collapsed && <span>{item.title}</span>}
                </div>
              </Link>
            ))}
          </nav>
        </div>

        {/* Theme Toggle and Logout Button */}
        <div className="p-4 border-t border-sidebar-border">
          {!collapsed && (
            <div className="mb-4 flex justify-center">
              <ThemeToggle />
            </div>
          )}
          <Button
            variant="ghost"
            onClick={handleLogout}
            className={cn(
              'flex items-center w-full text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground',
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
