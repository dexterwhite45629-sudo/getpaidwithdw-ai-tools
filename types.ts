export interface Product {
  id: string;
  name: string;
  url: string;
  description: string;
  price: string;
  category: string;
}

export enum RoutePath {
  HOME = '/',
  STORE = '/store',
  ABOUT = '/about',
}