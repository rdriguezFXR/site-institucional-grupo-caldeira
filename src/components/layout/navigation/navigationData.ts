
export interface SubMenuItem {
  name: string;
  path: string;
}

export interface NavItem {
  name: string;
  path: string;
  submenu?: SubMenuItem[];
}

export const navItems: NavItem[] = [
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
