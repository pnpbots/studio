'use client';

import { useCart } from "@/context/CartProvider";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";
import { Separator } from "./ui/separator";
import { useCurrentLocale } from "@/locales/client";

export default function CheckoutSummary() {
    const { cartItems, cartTotal } = useCart();
    const locale = useCurrentLocale();

    return (
        <Card>
            <CardHeader>
                <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {cartItems.map(item => {
                    const name = locale === 'es' ? item.product.name_es : item.product.name;
                    return (
                        <div key={item.product.id} className="flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div className="relative h-16 w-16 rounded-md overflow-hidden border">
                                    <Image 
                                        src={item.product.image}
                                        alt={name}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={`${item.product.category.toLowerCase()} ${item.product.name.toLowerCase().split(' ')[0]}`}
                                    />
                                </div>
                                <div>
                                    <p className="font-medium">{name}</p>
                                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                </div>
                            </div>
                            <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                        </div>
                    )
                })}
            </CardContent>
            <Separator />
            <CardFooter className="flex flex-col items-stretch gap-2 pt-6">
                <div className="flex justify-between">
                    <p className="text-muted-foreground">Subtotal</p>
                    <p className="font-medium">${cartTotal.toFixed(2)}</p>
                </div>
                <div className="flex justify-between">
                    <p className="text-muted-foreground">Shipping</p>
                    <p className="font-medium">Free</p>
                </div>
                <div className="flex justify-between">
                    <p className="text-muted-foreground">Taxes</p>
                    <p className="font-medium">Calculated at next step</p>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-bold text-lg">
                    <p>Total</p>
                    <p>${cartTotal.toFixed(2)}</p>
                </div>
            </CardFooter>
        </Card>
    );
}
