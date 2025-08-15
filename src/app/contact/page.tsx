import ContactForm from "@/components/ContactForm";
import { Mail, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
                Contact Us
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Have a question or want to work with us? Drop us a line!
            </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
                <h2 className="text-2xl font-bold font-headline">Get in Touch</h2>
                <p className="text-muted-foreground">
                    We'd love to hear from you. Fill out the form and we'll get back to you as soon as possible. You can also reach us via the contact details below.
                </p>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <Mail className="h-6 w-6 text-primary" />
                        <a href="mailto:support@amplifyinsights.store" className="hover:underline">support@amplifyinsights.store</a>
                    </div>
                    <div className="flex items-center gap-4">
                        <Phone className="h-6 w-6 text-primary" />
                        <span>+57 302 857 3797</span>
                    </div>
                </div>
            </div>
            <div>
                <ContactForm />
            </div>
        </div>
      </div>
    </div>
  );
}
