
import { useState } from 'react';
import NavigationItem from './NavigationItem';
import { navItems } from './navigationData';

const DesktopNavigation = () => {
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  const toggleSubMenu = (name: string) => {
    setOpenSubMenu(openSubMenu === name ? null : name);
  };

  return (
    <nav className="hidden md:flex space-x-6">
      {navItems.map((item) => (
        <NavigationItem
          key={item.name}
          name={item.name}
          path={item.path}
          submenu={item.submenu}
          openSubMenu={openSubMenu}
          toggleSubMenu={toggleSubMenu}
        />
      ))}
    </nav>
  );
};

export default DesktopNavigation;
