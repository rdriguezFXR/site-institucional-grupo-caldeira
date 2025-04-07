
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, User, LogOut } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { useAuth } from '@/contexts/AuthContext'; 
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { name: 'Início', path: '/' },
  { 
    name: 'Empresas', 
    path: '#',
    submenu: [
      { name: 'Brasilian Dubai', path: '/empresas/brasilian-dubai' },
      { name: 'Bicosmético', path: '/empresas/bicosmetico' },
      { name: 'Agora Sou', path: '/empresas/agora-sou' },
      { name: 'Like', path: '/empresas/like' }
    ]
  },
  { name: 'Terceirização', path: '/terceirizacao' },
  { name: 'Revendedores', path: '/revendedores' },
  { name: 'Contato', path: '/contato' }
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const location = useLocation();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user, profile, signOut } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSubMenu = (name: string) => {
    setOpenSubMenu(openSubMenu === name ? null : name);
  };

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-gold-500/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <div className="h-10 w-10 mr-2">
              <svg viewBox="0 0 1084 1084" className="h-full w-full text-foreground">
                <path fill="currentColor" d="M542,103C800,103 1010,313 1010,571C1010,829 800,1039 542,1039C404,1039 281,982 191,891C101,800 74,677 74,571C74,313 284,103 542,103ZM542,196C336,196 167,365 167,571C167,777 336,946 542,946C748,946 917,777 917,571C917,365 748,196 542,196ZM631,515L631,788L538,788L538,515L309,515L309,422L631,422L631,515Z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold"><span className="text-gold-500">GRUPO</span> CALDEIRA</h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.submenu ? (
                  <button 
                    onClick={() => toggleSubMenu(item.name)}
                    className={cn(
                      "inline-flex items-center px-1 pt-1 text-sm font-medium text-muted-foreground hover:text-gold-500 transition-colors",
                      {
                        "text-gold-500": location.pathname === item.path || openSubMenu === item.name
                      }
                    )}
                  >
                    {item.name}
                    <ChevronDown size={16} className="ml-1" />
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    className={cn(
                      "inline-flex items-center px-1 pt-1 text-sm font-medium text-muted-foreground hover:text-gold-500 transition-colors",
                      {
                        "text-gold-500": location.pathname === item.path
                      }
                    )}
                  >
                    {item.name}
                  </Link>
                )}

                {item.submenu && (
                  <div className={cn(
                    "absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-popover ring-1 ring-black ring-opacity-5 transition-all duration-200 transform origin-top-right",
                    {
                      "opacity-100 scale-100 pointer-events-auto": openSubMenu === item.name,
                      "opacity-0 scale-95 pointer-events-none": openSubMenu !== item.name
                    }
                  )}>
                    <div className="py-1">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className="block px-4 py-2 text-sm text-popover-foreground hover:bg-accent/10 hover:text-gold-500"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Theme Toggle & Login/User Button */}
          <div className="hidden md:flex items-center space-x-2">
            <ThemeToggle />
            
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="border-gold-500">
                    <User className="h-4 w-4 mr-2 text-gold-500" />
                    <span className="text-gold-500 max-w-[100px] truncate">
                      {profile?.name || user.email}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                    Meu Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/dashboard/orcamentos')}>
                    Meus Orçamentos
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={signOut} className="text-red-500">
                    <LogOut className="h-4 w-4 mr-2" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button 
                variant="outline" 
                className="border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-background"
                onClick={handleLogin}
              >
                Acessar
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-1">
            <ThemeToggle />
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent/10 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "md:hidden transition-all duration-300 ease-in-out overflow-hidden",
        {
          "max-h-screen opacity-100": isMenuOpen,
          "max-h-0 opacity-0": !isMenuOpen
        }
      )}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card">
          {navItems.map((item) => (
            <div key={item.name}>
              {item.submenu ? (
                <>
                  <button
                    onClick={() => toggleSubMenu(item.name)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:bg-accent/10 hover:text-foreground"
                  >
                    {item.name}
                    <ChevronDown size={16} className={openSubMenu === item.name ? "transform rotate-180" : ""} />
                  </button>
                  {openSubMenu === item.name && (
                    <div className="pl-4">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className="block px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:bg-accent/10 hover:text-gold-500"
                          onClick={toggleMenu}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  className={cn(
                    "block px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:bg-accent/10 hover:text-foreground",
                    {
                      "bg-accent/10 text-gold-500": location.pathname === item.path
                    }
                  )}
                  onClick={toggleMenu}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
          <div className="pt-4 pb-3 border-t border-border">
            {user ? (
              <div className="space-y-2">
                <p className="px-3 text-sm font-medium text-muted-foreground">
                  Logado como: <span className="font-semibold text-gold-500">{profile?.name || user.email}</span>
                </p>
                <Link
                  to="/dashboard"
                  className="block px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:bg-accent/10"
                  onClick={toggleMenu}
                >
                  Meu Dashboard
                </Link>
                <Link
                  to="/dashboard/orcamentos"
                  className="block px-3 py-2 rounded-md text-base font-medium text-muted-foreground hover:bg-accent/10"
                  onClick={toggleMenu}
                >
                  Meus Orçamentos
                </Link>
                <Button 
                  variant="outline" 
                  className="w-full mt-2 border-red-500 text-red-500 hover:bg-red-500/10"
                  onClick={() => {
                    signOut();
                    toggleMenu();
                  }}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sair
                </Button>
              </div>
            ) : (
              <Button 
                variant="outline" 
                className="w-full border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-background"
                onClick={() => {
                  handleLogin();
                  toggleMenu();
                }}
              >
                Acessar
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
