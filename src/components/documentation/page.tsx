import { products } from '@/lib/products';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { getCurrentLocale } from '@/locales/server';

export default function DocumentationPage() {
  const locale = getCurrentLocale();
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
            Product Documentation
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Detailed information about what's included with each of our products.
          </p>
        </div>

        <div className="space-y-16">
          {products.map((product) => {
            const name = locale === 'es' ? product.name_es : product.name;
            const longDescription = locale === 'es' ? product.longDescription_es : product.longDescription;
            const includes = locale === 'es' ? product.includes_es : product.includes;
            const notIncludes = locale === 'es' ? product.notIncludes_es : product.notIncludes;

            return (
              <Card key={product.id} id={`product-${product.id}`} className="scroll-mt-24">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold font-headline">{name}</CardTitle>
                  <CardDescription>{longDescription}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg flex items-center">
                          <Check className="h-5 w-5 mr-2 text-green-500" />
                          What's Included
                      </h3>
                      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        {includes.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg flex items-center">
                          <X className="h-5 w-5 mr-2 text-red-500" />
                          What's Not Included
                      </h3>
                      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        {notIncludes.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  );
}
