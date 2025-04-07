
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { navItems } from './navigationData';
import NavigationItem from './NavigationItem';

const DesktopNavigation = () => {
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  
  const toggleSubMenu = (name: string) => {
    if (openSubMenu === name) {
      setOpenSubMenu(null);
    } else {
      setOpenSubMenu(name);
    }
  };
  
  const handleClickLink = () => {
    setOpenSubMenu(null);
  };

  return (
    <nav className="hidden lg:flex items-center space-x-8">
      {navItems.map((item) => (
        <NavigationItem 
          key={item.name} 
          name={item.name} 
          path={item.path} 
          submenu={item.submenu} 
          openSubMenu={openSubMenu}
          toggleSubMenu={toggleSubMenu}
          onClickLink={handleClickLink}
        />
      ))}
    </nav>
  );
};

export default DesktopNavigation;
