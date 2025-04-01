
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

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

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSubMenu = (name: string) => {
    setOpenSubMenu(openSubMenu === name ? null : name);
  };

  const handleLogin = () => {
    // Will be implemented with authentication later
    window.location.href = '/login';
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-black border-b border-gold-500/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <h1 className="text-2xl font-bold text-white"><span className="text-gold-500">GRUPO</span> CALDEIRA</h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.submenu ? (
                  <button 
                    onClick={() => toggleSubMenu(item.name)}
                    className={cn(
                      "inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-300 hover:text-gold-500 transition-colors",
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
                      "inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-300 hover:text-gold-500 transition-colors",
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
                    "absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-caldeira-800 ring-1 ring-black ring-opacity-5 transition-all duration-200 transform origin-top-right",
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
                          className="block px-4 py-2 text-sm text-gray-200 hover:bg-caldeira-700 hover:text-gold-500"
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

          {/* Login Button */}
          <div className="hidden md:flex items-center">
            <Button 
              variant="outline" 
              className="border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black"
              onClick={handleLogin}
            >
              Acessar
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-caldeira-700 focus:outline-none"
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
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-caldeira-900">
          {navItems.map((item) => (
            <div key={item.name}>
              {item.submenu ? (
                <>
                  <button
                    onClick={() => toggleSubMenu(item.name)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-caldeira-800 hover:text-white"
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
                          className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:bg-caldeira-700 hover:text-gold-500"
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
                    "block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-caldeira-800 hover:text-white",
                    {
                      "bg-caldeira-800 text-gold-500": location.pathname === item.path
                    }
                  )}
                  onClick={toggleMenu}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
          <div className="pt-4 pb-3 border-t border-gray-700">
            <Button 
              variant="outline" 
              className="w-full border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black"
              onClick={handleLogin}
            >
              Acessar
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
