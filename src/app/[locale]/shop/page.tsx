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
import { getI18n } from '@/locales/server';

export default async function ShopPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const t = await getI18n();
  let filteredProducts = [...products];

  // Category filtering
  if (searchParams.category && typeof searchParams.category === 'string' && searchParams.category !== 'all') {
    filteredProducts = filteredProducts.filter(
      p => p.category === searchParams.category
    );
  }

  // Search filtering
  if (searchParams.search && typeof searchParams.search === 'string') {
    const searchTerm = searchParams.search.toLowerCase();
    filteredProducts = filteredProducts.filter(
      p =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm)
    );
  }

  // Sorting
  if (searchParams.sort) {
    switch (searchParams.sort) {
      case 'price-asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
  }

  const categories = [...new Set(products.map(p => p.category))];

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
        <form className="flex-1">
          <Input
            type="search"
            name="search"
            placeholder={t('shop.search_placeholder')}
            defaultValue={searchParams.search}
            className="w-full"
          />
        </form>

        <form className="flex gap-4">
          <Select name="category" defaultValue={(searchParams.category as string) || 'all'}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={t('shop.all_categories')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('shop.all_categories')}</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select name="sort" defaultValue={searchParams.sort as string}>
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
          
          <button type="submit" className="hidden">{t('shop.apply')}</button>
        </form>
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
