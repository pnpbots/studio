import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ConfirmationPage() {
    return (
        <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[60vh]">
            <Card className="w-full max-w-lg text-center">
                <CardHeader>
                    <div className="mx-auto bg-green-100 dark:bg-green-900 rounded-full p-3 w-fit">
                        <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
                    </div>
                    <CardTitle className="mt-4 text-2xl font-bold font-headline">
                        Thank you for your order!
                    </CardTitle>
                    <CardDescription>
                        Your payment was successful and your order is complete. You will receive an email confirmation shortly.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <p className="text-muted-foreground">Your digital products are now available for download.</p>
                    <Button asChild>
                        <Link href="/shop">Continue Shopping</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
