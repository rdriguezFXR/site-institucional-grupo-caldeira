
import React from 'react';
import { Link } from 'react-router-dom';
import { navigationData } from './navigationData';
import NavigationItem from './NavigationItem';

const DesktopNavigation = () => {
  return (
    <nav className="hidden lg:flex items-center space-x-8">
      {navigationData.map((item) => (
        <NavigationItem key={item.id} {...item} />
      ))}
    </nav>
  );
};

export default DesktopNavigation;
