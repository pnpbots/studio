import type { Metadata } from 'next';
import '../globals.css';
import { Toaster } from '@/components/ui/toaster';
import { CartProvider } from '@/context/CartProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { I18nProviderClient } from '@/locales/client';

export const metadata: Metadata = {
  title: 'Amplify Insights',
  description: 'AI-powered digital products store',
  icons: [],
};

export default function LocaleLayout({
  children,
  params: { locale }
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  return (
    <I18nProviderClient locale={locale}>
      <CartProvider>
        <body suppressHydrationWarning>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </body>
      </CartProvider>
    </I18nProviderClient>
  );
}
