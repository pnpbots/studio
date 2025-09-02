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
  name_es: string;
  description_es: string;
  longDescription_es: string;
  category_es: string;
  includes_es: string[];
  notIncludes_es: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
