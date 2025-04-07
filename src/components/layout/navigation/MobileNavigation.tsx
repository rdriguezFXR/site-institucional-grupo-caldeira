
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { navItems } from './navigationData';
import { useAuth } from '@/contexts/AuthContext';

interface MobileNavigationProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
}

const MobileNavigation = ({ isMenuOpen, toggleMenu }: MobileNavigationProps) => {
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const location = useLocation();
  const { user, profile, signOut } = useAuth();

  const toggleSubMenu = (name: string) => {
    setOpenSubMenu(openSubMenu === name ? null : name);
  };

  const handleLogin = () => {
    toggleMenu();
    // Navigation happens via Button onClick
  };

  return (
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
              onClick={handleLogin}
            >
              Acessar
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileNavigation;
