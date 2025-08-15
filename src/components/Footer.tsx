import Link from 'next/link';
import { Bot, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-start space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Bot className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">Amplify Storefront</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              AI-powered digital products to elevate your business.
            </p>
            <div className="flex space-x-4 mt-4">
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-6 w-6 hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold tracking-wide uppercase">Shop</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/shop?category=Reports" className="text-sm hover:text-primary transition-colors">Reports</Link></li>
              <li><Link href="/shop?category=Tools" className="text-sm hover:text-primary transition-colors">Tools</Link></li>
              <li><Link href="/shop?category=Courses" className="text-sm hover:text-primary transition-colors">Courses</Link></li>
              <li><Link href="/shop?category=Consulting" className="text-sm hover:text-primary transition-colors">Consulting</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold tracking-wide uppercase">Support</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/contact" className="text-sm hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="text-sm hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold tracking-wide uppercase">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/terms" className="text-sm hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/refund-policy" className="text-sm hover:text-primary transition-colors">Refund Policy</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AmplifyInsights LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
