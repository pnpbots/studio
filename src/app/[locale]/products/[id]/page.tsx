import Image from 'next/image';
import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import StarRating from '@/components/StarRating';
import { Separator } from '@/components/ui/separator';
import AddToCartButton from '@/components/AddToCartButton';
import RecommendedProducts from '@/components/RecommendedProducts';
import { setStaticParamsLocale } from 'next-international/server';
import { getI18n, getScopedI18n, getCurrentLocale } from '@/locales/server';

export async function generateStaticParams({ params }: { params: { locale: string }}) {
  setStaticParamsLocale(params.locale);
  const locales = ['en', 'es'];
  const productIds = products.map(product => product.id);

  const staticParams: { locale: string, id: string }[] = [];
  locales.forEach(locale => {
    productIds.forEach(id => {
      staticParams.push({ locale, id });
    });
  });

  return staticParams;
}

export default async function ProductDetailPage({ params }: { params: { id: string, locale: string } }) {
  const product = products.find(p => p.id === params.id);
  const locale = getCurrentLocale();

  if (!product) {
    notFound();
  }
  
  const averageRating = product.reviews.length > 0 
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

  const name = locale === 'es' ? product.name_es : product.name;
  const description = locale === 'es' ? product.description_es : product.description;
  const longDescription = locale === 'es' ? product.longDescription_es : product.longDescription;
  const category = locale === 'es' ? product.category_es : product.category;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <div className="aspect-video relative bg-muted rounded-lg overflow-hidden">
            <Image
              src={product.image}
              alt={name}
              fill
              className="object-cover"
              data-ai-hint={`${product.category.toLowerCase()} ${product.name.toLowerCase().split(' ')[0]}`}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm text-primary font-medium">{category}</p>
            <h1 className="text-3xl lg:text-4xl font-bold font-headline mt-1">{name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <StarRating rating={averageRating} />
              <span className="text-sm text-muted-foreground">({product.reviews.length} reviews)</span>
            </div>
          </div>

          <p className="text-lg text-muted-foreground">{description}</p>
          
          <div className="flex items-baseline gap-4">
              <span className="text-4xl font-bold text-primary">${product.price.toFixed(2)}</span>
          </div>

          <AddToCartButton product={product} />

          <div className="font-mono text-xs text-muted-foreground bg-secondary/50 p-3 rounded-md font-code">
            <h3 className="font-bold mb-2">Product Details:</h3>
            <p><strong>Format:</strong> Digital Download</p>
            <p><strong>Compatibility:</strong> Varies by product</p>
          </div>
        </div>
      </div>

      <Separator className="my-12" />

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
            <h2 className="text-2xl font-bold font-headline">About this Product</h2>
            <div className="prose prose-blue max-w-none text-foreground/90">
                <p>{longDescription}</p>
            </div>
            
            <Separator />

            <h2 className="text-2xl font-bold font-headline">Customer Reviews</h2>
             {product.reviews.length > 0 ? (
                <div className="space-y-6">
                {product.reviews.map((review, index) => (
                    <Card key={index}>
                    <CardHeader className="p-4">
                        <div className="flex justify-between items-center">
                            <CardTitle className="text-base">{review.author}</CardTitle>
                            <StarRating rating={review.rating} />
                        </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <p className="text-sm text-muted-foreground">{review.text}</p>
                    </CardContent>
                    </Card>
                ))}
                </div>
            ) : (
                <p className="text-muted-foreground">No reviews yet.</p>
            )}
        </div>
        <div className="md:col-span-1">
            <RecommendedProducts currentProductId={product.id} />
        </div>
      </div>
    </div>
  );
}
