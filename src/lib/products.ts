import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'AI Chatbot for WhatsApp / Website',
    description: 'Pre-trained to answer FAQs, take orders, and book appointments.',
    longDescription:
      'A ready-to-use AI Chatbot for your WhatsApp or website, pre-trained to handle frequently asked questions, take customer orders, and book appointments. This tool helps you automate customer interactions and improve response times. Delivery Time: 3–5 days.',
    price: 149.99,
    image: 'https://picsum.photos/600/400',
    category: 'Automation Tools',
    reviews: [],
    includes: [
        "Full setup and integration",
        "Custom branding to match your business",
        "1-month of support"
    ],
    notIncludes: [
        "WhatsApp API subscription fees",
        "Advanced custom conversational flows"
    ]
  },
  {
    id: '2',
    name: 'Landing Page + Lead Capture Form',
    description: 'A one-page website with business info, contact form, and Google Maps.',
    longDescription:
      'Get a professional one-page website to showcase your business. It includes your business information, a lead capture contact form, and an integrated Google Map. Perfect for establishing your online presence quickly. Delivery Time: 5–7 days.',
    price: 199.99,
    image: 'https://picsum.photos/600/400',
    category: 'Marketing Tools',
    reviews: [],
    includes: [
        "Mobile-optimized design",
        "Custom domain setup assistance",
        "Email notifications for new leads"
    ],
    notIncludes: [
        "Domain name and hosting costs",
        "E-commerce functionality"
    ]
  },
  {
    id: '3',
    name: 'AI Social Media Content Kit',
    description: '30 ready-made branded posts with captions, hashtags, and images.',
    longDescription:
      'Kickstart your social media presence with a kit of 30 ready-made, professionally branded posts. Each post comes complete with engaging captions, relevant hashtags, and high-quality images, all tailored to your business. Delivery Time: 3–5 days.',
    price: 99.99,
    image: 'https://picsum.photos/600/400',
    category: 'Marketing Tools',
    reviews: [],
    includes: [
        "30 ready-to-publish social media posts",
        "Editable Canva templates for future use",
        "A content publishing calendar"
    ],
    notIncludes: [
        "Social media account management",
        "Scheduling or posting services"
    ]
  },
  {
    id: '4',
    name: 'Automated Email & WhatsApp Campaign',
    description: 'Automatic messages for promotions, birthdays, and reminders.',
    longDescription:
      'Engage your customers with automated email and WhatsApp campaigns. We will set up automatic messages for special promotions, customer birthdays, and appointment reminders to keep your audience engaged and informed. Delivery Time: 5–7 days.',
    price: 179.99,
    image: 'https://picsum.photos/600/400',
    category: 'Automation Tools',
    reviews: [],
    includes: [
        "Setup in Mailchimp or WhatsApp Business API",
        "3 ready-to-use campaign templates (e.g., welcome, promo, birthday)",
        "Audience segmentation for targeted messages"
    ],
    notIncludes: [
        "Cost of Mailchimp subscription or WhatsApp API fees",
        "Content creation for additional campaigns"
    ]
  },
    {
    id: '5',
    name: 'AI Review & Reputation Manager',
    description: 'Monitors and responds to reviews on Google/Facebook.',
    longDescription:
      "Protect your online reputation with our AI-powered review manager. The system actively monitors reviews on Google and Facebook and can generate draft responses, helping you stay on top of customer feedback effortlessly. Delivery Time: 2 days.",
    price: 89.99,
    image: 'https://picsum.photos/600/400',
    category: 'Reputation Management',
    reviews: [],
    includes: [
        "Initial setup and connection to your accounts",
        "1-month of automated review tracking",
        "A weekly summary report"
    ],
    notIncludes: [
        "Manual posting of responses",
        "Handling of customer disputes"
    ]
  },
  {
    id: '6',
    name: 'Digital Menu / Catalog with QR Code',
    description: 'An interactive online menu or product catalog in multiple languages.',
    longDescription:
      "Modernize your business with a digital menu or product catalog, accessible via a QR code. Features support for multiple languages and easy updates. We provide hosting and QR code stickers to get you started. Delivery Time: 3 days.",
    price: 79.99,
    image: 'https://picsum.photos/600/400',
    category: 'Business Tools',
    reviews: [],
    includes: [
        "1-year of free hosting",
        "Physical QR code stickers for your premises",
        "Basic SEO optimization to help customers find you"
    ],
    notIncludes: [
        "Product photography",
        "Manual data entry of all menu/catalog items"
    ]
  },
  {
    id: '7',
    name: 'AI Blog & SEO Writer',
    description: '4 blog articles optimized for local search keywords.',
    longDescription:
      "Boost your website's search engine ranking with 4 professionally written blog articles. Our AI-assisted process identifies relevant local keywords and creates high-quality, optimized content to attract more customers. Delivery Time: 5 days.",
    price: 159.99,
    image: 'https://picsum.photos/600/400',
    category: 'Marketing Tools',
    reviews: [],
    includes: [
        "Initial keyword research for your business area",
        "4 SEO-optimized blog articles (500-800 words each)",
        "SEO-friendly titles and meta descriptions"
    ],
    notIncludes: [
        "Blog posting and formatting on your website",
        "Ongoing SEO performance tracking"
    ]
  },
  {
    id: '8',
    name: 'Quote & Invoice Generator',
    description: 'Automatic PDF quotes and invoices sent by email.',
    longDescription:
      'Streamline your billing process with an automated quote and invoice generator. Create and send professional, branded PDF documents to your clients via email, with all your data stored securely in the cloud. Delivery Time: 3 days.',
    price: 129.99,
    image: 'https://picsum.photos/600/400',
    category: 'Business Tools',
    reviews: [],
    includes: [
        "Custom branding with your logo",
        "Customizable templates for quotes and invoices",
        "Cloud storage for your documents"
    ],
    notIncludes: [
        "Integration with accounting software (e.g., QuickBooks)",
        "Payment processing gateway"
    ]
  },
  {
    id: '9',
    name: 'Starter Visibility Pack',
    description: 'For cafes, local shops, and barbers. Includes Landing page, QR menu/catalog, and Google Maps setup.',
    longDescription: 'The perfect package for new businesses or those needing an online presence. Includes a landing page, a QR-accessible digital menu or catalog, and a professional Google Maps setup to get you noticed. Ideal for cafes, local shops, and barbers.',
    price: 129,
    image: 'https://picsum.photos/600/400',
    category: 'Bundled Packages',
    reviews: [],
    includes: ['Landing Page + Lead Capture Form', 'Digital Menu / Catalog with QR Code', 'Google Maps professional setup'],
    notIncludes: ['Domain and hosting costs', 'Social media setup']
  },
  {
    id: '10',
    name: 'Customer Magnet Pack',
    description: 'For clinics, salons, and real estate. Includes Chatbot, Email/WhatsApp automation, and 30 social posts.',
    longDescription: 'Attract and retain more customers with this powerful automation and content package. Includes an AI chatbot, automated marketing campaigns via Email/WhatsApp, and a full month of social media content. Ideal for service-based businesses like clinics, salons, and real estate agencies.',
    price: 229,
    image: 'https://picsum.photos/600/400',
    category: 'Bundled Packages',
    reviews: [],
    includes: ['AI Chatbot for WhatsApp / Website', 'Automated Email & WhatsApp Campaign', 'AI Social Media Content Kit'],
    notIncludes: ['Ad spend for campaigns', 'Platform subscription fees (e.g. Mailchimp)']
  },
  {
    id: '11',
    name: 'Local Authority Pack',
    description: 'For hotels, lawyers, and gyms. Includes SEO blog articles, Review manager, and a Social media kit.',
    longDescription: 'Establish your business as a leader in your local area. This package combines content marketing, reputation management, and social media presence to build trust and authority. Perfect for hotels, lawyers, gyms, and other professional services.',
    price: 199,
    image: 'https://picsum.photos/600/400',
    category: 'Bundled Packages',
    reviews: [],
    includes: ['AI Blog & SEO Writer', 'AI Review & Reputation Manager', 'AI Social Media Content Kit'],
    notIncludes: ['Website hosting', 'Ongoing SEO monitoring']
  },
  {
    id: '12',
    name: 'Full Digital Makeover',
    description: 'For restaurants, e-commerce, and agencies. Includes all 8 tools and 2 months of automation support.',
    longDescription: 'The ultimate all-in-one solution for a complete digital transformation. This package includes all 8 of our powerful AI tools, plus two months of dedicated support for our automation services to ensure a smooth and successful implementation. Ideal for established businesses like restaurants, e-commerce stores, and agencies.',
    price: 449,
    image: 'https://picsum.photos/600/400',
    category: 'Bundled Packages',
    reviews: [],
    includes: ['All 8 individual AI tools', '2 months of premium automation support', 'Priority service queue'],
    notIncludes: ['Third-party software subscription costs', 'Custom development work']
  }
];
