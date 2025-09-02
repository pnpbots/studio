'use client';

import Link from 'next/link';
import { ShoppingCart, Languages, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '@/context/CartProvider';
import CartSheet from './CartSheet';
import { useState } from 'react';
import { useI18n, useCurrentLocale } from '@/locales/client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter, usePathname } from 'next/navigation';


const Logo = () => (
    <svg width="32" height="32" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 w-8">
        <g clipPath="url(#clip0_1_2)">
            <path d="M93.3333 60.1867V48H117.5V72.1867H105.413L93.3333 60.1867Z" fill="hsl(var(--primary))"/>
            <path d="M93.3333 89.8133V102H117.5V77.8133H105.413L93.3333 89.8133Z" fill="hsl(var(--primary))"/>
            <path d="M57.1667 60.1867L45 48H20.8333V72.1867H32.92L57.1667 60.1867Z" fill="hsl(var(--primary))"/>
            <path d="M57.1667 89.8133L45 102H20.8333V77.8133H32.92L57.1667 89.8133Z" fill="hsl(var(--primary))"/>
            <path d="M99.5833 75L87.5 63H62.5L75 75L62.5 87H87.5L99.5833 75Z" fill="hsl(var(--primary))"/>
        </g>
        <defs>
            <clipPath id="clip0_1_2">
                <rect width="100" height="100" fill="white" transform="translate(20.8333 25)"/>
            </clipPath>
        </defs>
    </svg>
);


export default function Header() {
  const { cartCount, isClient } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const t = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useCurrentLocale();

  const changeLocale = (newLocale: 'en' | 'es') => {
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
          <Link href={`/${currentLocale}/shop`} className="mr-6 flex items-center space-x-2">
            <Logo />
            <span className="font-bold sm:inline-block font-headline">
              Amplify Insights
            </span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link href={`/${currentLocale}/shop`}>{t('header.shop')}</Link>
            <Link href={`/${currentLocale}/documentation`}>{t('header.documentation')}</Link>
            <Link href={`/${currentLocale}/contact`}>{t('header.contact_us')}</Link>
          </nav>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Languages className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onSelect={() => changeLocale('en')}>English</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => changeLocale('es')}>Español</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <ShoppingCart className="h-5 w-5" />
              {isClient && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>
      <CartSheet isOpen={isCartOpen} onOpenChange={setIsCartOpen} />
    </>
  );
}
