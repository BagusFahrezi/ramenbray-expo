export interface MenuItem {
  id: number;
  name: string;
  category: 'ramen' | 'snack' | 'drink';
  price: number;
  desc: string;
  icon: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type Category = 'all' | 'ramen' | 'snack' | 'drink' | 'favorit';
