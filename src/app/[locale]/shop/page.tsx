'use client';

import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useI18n, useCurrentLocale } from '@/locales/client';
import { useRouter, useSearchParams } from 'next/navigation';

export default function ShopPage() {
  const t = useI18n();
  const locale = useCurrentLocale();
  const router = useRouter();
  const searchParams = useSearchParams();

  let filteredProducts = [...products];

  const category = searchParams.get('category');
  const search = searchParams.get('search');
  const sort = searchParams.get('sort');

  // Category filtering
  if (category && category !== 'all') {
    filteredProducts = filteredProducts.filter(p => 
      (locale === 'es' ? p.category_es : p.category) === category
    );
  }

  // Search filtering
  if (search) {
    const searchTerm = search.toLowerCase();
    filteredProducts = filteredProducts.filter(
      p =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.name_es?.toLowerCase().includes(searchTerm) ||
        p.description_es?.toLowerCase().includes(searchTerm)
    );
  }

  // Sorting
  if (sort) {
    switch (sort) {
      case 'price-asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filteredProducts.sort((a, b) => {
            const nameA = locale === 'es' ? a.name_es : a.name;
            const nameB = locale === 'es' ? b.name_es : b.name;
            return nameA.localeCompare(nameB)
        });
        break;
    }
  }
  
  const handleFilterChange = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newParams = new URLSearchParams(searchParams.toString());
    
    // Set values from form, deleting if empty
    (formData.get('search') ? newParams.set('search', formData.get('search') as string) : newParams.delete('search'));
    (formData.get('category') ? newParams.set('category', formData.get('category') as string) : newParams.delete('category'));
    (formData.get('sort') ? newParams.set('sort', formData.get('sort') as string) : newParams.delete('sort'));
    
    router.push(`?${newParams.toString()}`);
  }

  const handleSelectChange = (name: string, value: string) => {
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set(name, value);
    router.push(`?${newParams.toString()}`);
  }

  const categories = [...new Set(products.map(p => locale === 'es' ? p.category_es : p.category))];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
          {t('shop.title')}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          {t('shop.description')}
        </p>
      </div>

      <div className="mb-8 flex flex-col md:flex-row gap-4">
        <form onChange={handleFilterChange} className="flex-1">
          <Input
            type="search"
            name="search"
            placeholder={t('shop.search_placeholder')}
            defaultValue={search || ''}
            className="w-full"
          />
        </form>

        <div className="flex gap-4">
          <Select name="category" defaultValue={category || 'all'} onValueChange={(value) => handleSelectChange('category', value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={t('shop.all_categories')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('shop.all_categories')}</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select name="sort" defaultValue={sort || 'relevance'} onValueChange={(value) => handleSelectChange('sort', value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={t('shop.sort_by')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance">{t('shop.relevance')}</SelectItem>
              <SelectItem value="price-asc">{t('shop.price_low_high')}</SelectItem>
              <SelectItem value="price-desc">{t('shop.price_high_low')}</SelectItem>
              <SelectItem value="name-asc">{t('shop.name')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <h2 className="text-2xl font-semibold">{t('shop.no_products_found')}</h2>
            <p className="text-muted-foreground mt-2">{t('shop.no_products_description')}</p>
        </div>
      )}
    </div>
  );
}
