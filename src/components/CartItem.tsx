'use client';

import Image from 'next/image';
import type { CartItem as CartItemType } from '@/lib/types';
import { useCart } from '@/context/CartProvider';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { X } from 'lucide-react';
import Link from 'next/link';
import { useCurrentLocale } from '@/locales/client';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const locale = useCurrentLocale();
  const name = locale === 'es' ? item.product.name_es : item.product.name;


  return (
    <div className="flex items-start space-x-4">
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
        <Image
          src={item.product.image}
          alt={name}
          fill
          className="object-cover"
          data-ai-hint={`${item.product.category.toLowerCase()} ${item.product.name.toLowerCase().split(' ')[0]}`}
        />
      </div>
      <div className="flex-1">
        <Link href={`/products/${item.product.id}`} className="font-medium hover:underline">
          {name}
        </Link>
        <p className="text-sm text-muted-foreground">
          ${item.product.price.toFixed(2)}
        </p>
        <div className="flex items-center space-x-2 mt-2">
          <label htmlFor={`quantity-${item.product.id}`} className="sr-only">Quantity</label>
          <Input
            id={`quantity-${item.product.id}`}
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value, 10))}
            className="h-8 w-16"
          />
        </div>
      </div>
      <div className="flex flex-col items-end space-y-2">
         <p className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
         <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => removeFromCart(item.product.id)}>
          <X className="h-4 w-4" />
          <span className="sr-only">Remove item</span>
        </Button>
      </div>
    </div>
  );
}
