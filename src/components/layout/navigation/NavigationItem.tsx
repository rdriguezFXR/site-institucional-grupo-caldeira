
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SubMenuItem {
  name: string;
  path: string;
}

interface NavigationItemProps {
  name: string;
  path: string;
  submenu?: SubMenuItem[];
  openSubMenu: string | null;
  toggleSubMenu: (name: string) => void;
  onClickLink?: () => void;
}

const NavigationItem = ({ 
  name, 
  path, 
  submenu, 
  openSubMenu, 
  toggleSubMenu,
  onClickLink 
}: NavigationItemProps) => {
  const location = useLocation();
  
  return (
    <div className="relative group">
      {submenu ? (
        <button 
          onClick={() => toggleSubMenu(name)}
          className={cn(
            "inline-flex items-center px-1 pt-1 text-sm font-medium text-muted-foreground hover:text-gold-500 transition-colors",
            {
              "text-gold-500": location.pathname === path || openSubMenu === name
            }
          )}
        >
          {name}
          <ChevronDown size={16} className="ml-1" />
        </button>
      ) : (
        <Link
          to={path}
          className={cn(
            "inline-flex items-center px-1 pt-1 text-sm font-medium text-muted-foreground hover:text-gold-500 transition-colors",
            {
              "text-gold-500": location.pathname === path
            }
          )}
          onClick={onClickLink}
          aria-current={location.pathname === path ? "page" : undefined}
        >
          {name}
        </Link>
      )}

      {submenu && (
        <div className={cn(
          "absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-popover ring-1 ring-black ring-opacity-5 transition-all duration-200 transform origin-top-right",
          {
            "opacity-100 scale-100 pointer-events-auto": openSubMenu === name,
            "opacity-0 scale-95 pointer-events-none": openSubMenu !== name
          }
        )}>
          <div className="py-1">
            {submenu.map((subItem) => (
              <Link
                key={subItem.name}
                to={subItem.path}
                className="block px-4 py-2 text-sm text-popover-foreground hover:bg-accent/10 hover:text-gold-500"
                onClick={onClickLink}
              >
                {subItem.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NavigationItem;
