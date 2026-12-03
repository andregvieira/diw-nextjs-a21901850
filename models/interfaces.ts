export interface Tecnologia {
  title: string;
  image: string;
  description: string;
  rating: number;
}

export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}