'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import type { Product } from '@/lib/types';
import { useCart } from '@/context/CartProvider';
import { ShoppingCart, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useI18n } from '@/locales/client';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const t = useI18n();

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: t('product_card.added_to_cart_title'),
      description: t('product_card.added_to_cart_description', { productName: product.name }),
    });
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`} className="block">
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={400}
            className="object-cover w-full h-48"
            data-ai-hint={`${product.category.toLowerCase()} ${product.name.toLowerCase().split(' ')[0]}`}
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <p className="text-sm text-muted-foreground mb-1">{product.category}</p>
        <CardTitle className="text-lg leading-snug">
          <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </CardTitle>
        <p className="text-sm text-muted-foreground mt-2">{product.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
        <div className="flex items-center gap-2">
            <Button asChild variant="outline" size="icon">
                <Link href={`/documentation#product-${product.id}`} aria-label={t('product_card.view_documentation')}>
                    <Info className="h-4 w-4" />
                </Link>
            </Button>
            <Button onClick={handleAddToCart} size="sm">
            <ShoppingCart className="mr-2 h-4 w-4" />
            {t('product_card.add_to_cart')}
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
