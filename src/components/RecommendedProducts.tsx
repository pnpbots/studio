import { personalizedProductRecommendations } from '@/ai/flows/personalized-product-recommendations';
import { products } from '@/lib/products';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { getCurrentLocale } from '@/locales/server';
import type { Product } from '@/lib/types';

async function getRecommendations(currentProductId: string): Promise<Product[]> {
    const locale = getCurrentLocale();
    const currentProduct = products.find(p => p.id === currentProductId);
    if (!currentProduct) return [];

    const fallbackRecommendations = products
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 3);

    try {
        const browsingHistory = `User is currently viewing "${currentProduct.name}". They have also shown interest in products related to ${currentProduct.category}.`;
        const purchaseBehavior = `User has not made any purchases yet.`;

        const result = await personalizedProductRecommendations({
            browsingHistory,
            purchaseBehavior,
            numberOfRecommendations: 3,
        });

        const recommendedProducts = result.recommendations.map(recName => 
            products.find(p => p.name.toLowerCase() === recName.toLowerCase())
        ).filter((p): p is Product => p !== undefined && p.id !== currentProductId);


        if (recommendedProducts.length > 0) {
            return recommendedProducts.slice(0, 3);
        }

    } catch (error) {
        console.error("Failed to get AI recommendations, falling back to simple recommendations:", error);
        return fallbackRecommendations;
    }
    
    return fallbackRecommendations;
}

export default async function RecommendedProducts({ currentProductId }: { currentProductId: string }) {
    const locale = getCurrentLocale();
    const recommendedProducts = await getRecommendations(currentProductId);

    if (recommendedProducts.length === 0) {
        return null;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">You Might Also Like</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {recommendedProducts.map(product => {
                    const name = locale === 'es' ? product.name_es : product.name;
                    return (
                        <Link href={`/${locale}/products/${product.id}`} key={product.id} className="flex items-center space-x-4 group">
                            <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md">
                                <Image src={product.image} alt={name || product.name} fill className="object-cover" data-ai-hint={`${product.category.toLowerCase()} ${product.name.toLowerCase().split(' ')[0]}`} />
                            </div>
                            <div>
                                <p className="font-medium text-sm group-hover:text-primary transition-colors">{name || product.name}</p>
                                <p className="text-sm text-primary font-semibold">${product.price.toFixed(2)}</p>
                            </div>
                        </Link>
                    )
                })}
            </CardContent>
        </Card>
    )
}
