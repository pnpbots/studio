export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  image: string;
  category: string;
  reviews: {
    rating: number;
    text: string;
    author: string;
  }[];
  includes: string[];
  notIncludes: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
