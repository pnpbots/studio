import CheckoutForm from "@/components/CheckoutForm";
import CheckoutSummary from "@/components/CheckoutSummary";

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
          Secure Checkout
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Complete your purchase in just a few steps.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="md:order-2">
            <CheckoutSummary />
        </div>
        <div className="md:order-1">
            <CheckoutForm />
        </div>
      </div>
    </div>
  );
}
