import Link from 'next/link';
import { Linkedin, Facebook } from 'lucide-react';

const Logo = () => (
    <svg width="32" height="32" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 w-8">
        <g clipPath="url(#clip0_1_2)">
            <path d="M93.3333 60.1867V48H117.5V72.1867H105.413L93.3333 60.1867Z" fill="hsl(var(--primary))"/>
            <path d="M93.3333 89.8133V102H117.5V77.8133H105.413L93.3333 89.8133Z" fill="hsl(var(--primary))"/>
            <path d="M57.1667 60.1867L45 48H20.8333V72.1867H32.92L57.1667 60.1867Z" fill="hsl(var(--primary))"/>
            <path d="M57.1667 89.8133L45 102H20.8333V77.8133H32.92L57.1667 89.8133Z" fill="hsl(var(--primary))"/>
            <path d="M99.5833 75L87.5 63H62.5L75 75L62.5 87H87.5L99.5833 75Z" fill="hsl(var(--primary))"/>
        </g>
        <defs>
            <clipPath id="clip0_1_2">
                <rect width="100" height="100" fill="white" transform="translate(20.8333 25)"/>
            </clipPath>
        </defs>
    </svg>
);

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-start space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Logo />
              <span className="text-xl font-bold font-headline">Amplify Insights</span>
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
          <p>&copy; {new Date().getFullYear()} Amplify Insights LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
