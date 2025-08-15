'use server';

import { intelligentCheckoutValidation } from '@/ai/flows/intelligent-checkout-validation';
import type { IntelligentCheckoutValidationInput } from '@/ai/flows/intelligent-checkout-validation';
import { z } from 'zod';

const checkoutSchema = z.object({
    termsOfService: z.string(),
    refundPolicy: z.string(),
    productDescription: z.string(),
    purchaseAmount: z.number(),
    userAgreedToTerms: z.boolean(),
});

export async function handleCheckout(input: IntelligentCheckoutValidationInput) {
    const parsedInput = checkoutSchema.safeParse(input);

    if (!parsedInput.success) {
        return {
            isValidTransaction: false,
            validationReason: "Invalid input provided to checkout.",
        };
    }
    
    try {
        const result = await intelligentCheckoutValidation(parsedInput.data);
        return result;
    } catch (error) {
        console.error("Error during intelligent checkout validation:", error);
        return {
            isValidTransaction: false,
            validationReason: "An unexpected error occurred during validation. Please try again.",
        }
    }
}
