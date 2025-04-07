
import React from 'react';
import { navigationItems } from './navigationData';
import NavigationItem from './NavigationItem';

const DesktopNavigation = () => {
  return (
    <nav className="hidden md:flex space-x-6 text-lg">
      {navigationItems.map((item) => (
        <NavigationItem key={item.path} item={item} />
      ))}
    </nav>
  );
};

export default DesktopNavigation;
