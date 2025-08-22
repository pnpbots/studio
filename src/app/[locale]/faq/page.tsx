import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
      question: "What kind of products do you sell?",
      answer: "We sell a variety of digital products focused on Artificial Intelligence, including in-depth industry reports, ready-to-use software toolkits, online courses, and expert consulting packages. All our products are designed to help you or your business leverage the power of AI.",
    },
    {
      question: "How do I receive my digital products after purchase?",
      answer: "Once your payment is successfully processed, you will receive an email confirmation with a secure download link. You can also access your purchased products from your account dashboard on our website.",
    },
    {
      question: "What is your refund policy?",
      answer: "Due to the digital nature of our products, all sales are generally final. However, we may consider refunds in exceptional cases, such as non-delivery of the product or major verifiable defects. Please see our full Refund Policy page for details.",
    },
    {
      question: "Are the payments secure?",
      answer: "Yes, all payments are processed through a secure, third-party payment gateway. We do not store your full credit card information on our servers, ensuring your financial data is safe.",
    },
    {
      question: "Can I get a discount for bulk purchases?",
      answer: "We may offer discounts for bulk purchases or for educational institutions. Please contact our support team with your specific requirements to see if you are eligible for a discount.",
    },
];

export default function FAQPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline mb-8 text-center">
                    Frequently Asked Questions
                </h1>
                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                         <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-base text-muted-foreground">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
    );
}
