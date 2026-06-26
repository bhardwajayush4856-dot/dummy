export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  image?: string;
}
