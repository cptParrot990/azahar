export interface MenuItem {
  name: string;
  description: string;
  price: number;
  category: 'tapas-frias' | 'tapas-calientes' | 'carnes' | 'postres' | 'bebidas';
}

export interface NavLink {
  href: string;
  label: string;
}
