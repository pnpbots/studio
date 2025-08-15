'use server';

/**
 * @fileOverview Implements the IntelligentCheckoutValidation flow.
 *
 * - intelligentCheckoutValidation - A function that validates a transaction
 *   against the Terms of Service and Refund Policy.
 * - IntelligentCheckoutValidationInput - The input type for the
 *   intelligentCheckoutValidation function.
 * - IntelligentCheckoutValidationOutput - The return type for the
 *   intelligentCheckoutValidation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentCheckoutValidationInputSchema = z.object({
  termsOfService: z
    .string()
    .describe('The complete Terms of Service content.'),
  refundPolicy: z.string().describe('The complete Refund Policy content.'),
  productDescription: z.string().describe('Description of the product being purchased.'),
  purchaseAmount: z.number().describe('The amount of the purchase.'),
  userAgreedToTerms: z.boolean().describe('Whether the user agreed to the terms.'),
});
export type IntelligentCheckoutValidationInput =
  z.infer<typeof IntelligentCheckoutValidationInputSchema>;

const IntelligentCheckoutValidationOutputSchema = z.object({
  isValidTransaction: z
    .boolean()
    .describe(
      'Whether the transaction is valid based on the provided information.'
    ),
  validationReason: z
    .string()
    .describe('The reason for the transaction being valid or invalid.'),
});
export type IntelligentCheckoutValidationOutput =
  z.infer<typeof IntelligentCheckoutValidationOutputSchema>;

export async function intelligentCheckoutValidation(
  input: IntelligentCheckoutValidationInput
): Promise<IntelligentCheckoutValidationOutput> {
  return intelligentCheckoutValidationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentCheckoutValidationPrompt',
  input: {schema: IntelligentCheckoutValidationInputSchema},
  output: {schema: IntelligentCheckoutValidationOutputSchema},
  prompt: `You are an expert in e-commerce transaction validation.

You are provided with the Terms of Service, Refund Policy, product description, purchase amount, and whether the user agreed to the terms.

Based on this information, determine whether the transaction is valid. Consider factors such as:
- Whether the product description aligns with the Terms of Service.
- Whether the purchase amount is reasonable.
- Whether the user agreed to the terms.
- Whether the refund policy covers the product being purchased.

Terms of Service: {{{termsOfService}}}
Refund Policy: {{{refundPolicy}}}
Product Description: {{{productDescription}}}
Purchase Amount: {{{purchaseAmount}}}
User Agreed to Terms: {{{userAgreedToTerms}}}

Return a JSON object with the following format:
{
  "isValidTransaction": boolean,
  "validationReason": string
}

Example 1:
Input:
Terms of Service: ... (Terms allowing digital product sales)
Refund Policy: ... (No refunds on digital products)
Product Description: Digital AI ebook
Purchase Amount: 29.99
User Agreed to Terms: true
Output:
{
  "isValidTransaction": true,
  "validationReason": "Transaction is valid as the product is a digital ebook, the user agreed to the terms, and the refund policy states no refunds on digital products."
}

Example 2:
Input:
Terms of Service: ... (Terms allowing digital product sales)
Refund Policy: ... (Refunds allowed within 30 days)
Product Description: Digital AI ebook
Purchase Amount: 29.99
User Agreed to Terms: false
Output:
{
  "isValidTransaction": false,
  "validationReason": "Transaction is invalid as the user did not agree to the terms of service."
}

Example 3:
Input:
Terms of Service: ... (Terms allowing digital product sales)
Refund Policy: ... (No refunds on digital products)
Product Description: Digital AI ebook
Purchase Amount: 29.99
User Agreed to Terms: true
Output:
{
  "isValidTransaction": true,
  "validationReason": "Transaction is valid as the product is a digital ebook, the user agreed to the terms, and the refund policy states no refunds on digital products."
}

Output:

```json
{
  "isValidTransaction": true,
  "validationReason": "Reason for validation"
}
```




`,
});

const intelligentCheckoutValidationFlow = ai.defineFlow(
  {
    name: 'intelligentCheckoutValidationFlow',
    inputSchema: IntelligentCheckoutValidationInputSchema,
    outputSchema: IntelligentCheckoutValidationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
