import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'AI-Powered E-commerce Report Q3 2024',
    description: 'An in-depth report on the impact of AI in the e-commerce sector for Q3 2024.',
    longDescription:
      'This comprehensive report provides a detailed analysis of how artificial intelligence is shaping the e-commerce landscape in the third quarter of 2024. It covers emerging trends, investment opportunities, and case studies of successful AI implementation in online retail. A must-read for business owners, investors, and marketers.',
    price: 199.99,
    image: 'https://res.cloudinary.com/dt1gjkpyn/image/upload/v1755299856/image_5_pvmkv6.jpg',
    category: 'Reports',
    reviews: [
      { rating: 5, text: 'Incredibly insightful. A must-read for anyone in e-commerce.', author: 'Jane D.' },
      { rating: 4, text: 'Great data, well presented.', author: 'John S.' },
    ],
    includes: [
        "In-depth PDF report (80+ pages)",
        "Executive summary with key findings",
        "High-quality data visualizations and charts",
        "Case studies of leading e-commerce companies"
    ],
    notIncludes: [
        "Raw data files used for the analysis",
        "A personal consultation session",
        "Future quarterly report updates"
    ]
  },
  {
    id: '2',
    name: 'Python Sentiment Analysis Toolkit',
    description: 'A pre-built Python script to analyze customer feedback from any text source.',
    longDescription:
      'A ready-to-use Python toolkit utilizing NLTK and Scikit-learn to perform sentiment analysis on text data. Perfect for analyzing product reviews, social media comments, or survey responses. Comes with full documentation, example datasets, and a Jupyter notebook for easy experimentation.',
    price: 79.0,
    image: 'https://res.cloudinary.com/dt1gjkpyn/image/upload/v1755299852/image_10_cdjoky.jpg',
    category: 'Tools',
    reviews: [
      { rating: 5, text: 'Saved my team weeks of work. Easy to implement and very accurate.', author: 'Alex R.' },
      { rating: 5, text: 'Fantastic tool for a reasonable price.', author: 'Samantha B.' },
    ],
    includes: [
        "Well-documented Python script",
        "Jupyter Notebook with examples",
        "Sample datasets for testing",
        "Requirements.txt file for dependencies"
    ],
    notIncludes: [
        "Python installation and environment setup support",
        "Customization of the script for specific needs",
        "Live technical support"
    ]
  },
  {
    id: '3',
    name: 'Intro to Generative AI Course',
    description: 'Master the fundamentals of generative AI and large language models.',
    longDescription:
      'This online course covers the core concepts of generative AI, from foundational models to advanced prompt engineering techniques. Includes 10 hours of video content, hands-on projects, and access to a private community forum. Suitable for beginners and intermediates.',
    price: 249.0,
    image: 'https://res.cloudinary.com/dt1gjkpyn/image/upload/v1755299848/image_18_n9tulk.jpg',
    category: 'Courses',
    reviews: [
      { rating: 5, text: 'The best course I have taken on this topic. Highly recommended.', author: 'Michael T.' },
      { rating: 4, text: 'Good content, but I wish there were more advanced modules.', author: 'Emily C.' },
    ],
    includes: [
        "10 hours of high-quality video lectures",
        "Downloadable code samples and projects",
        "Lifetime access to course materials",
        "Access to a private student community forum"
    ],
    notIncludes: [
        "One-on-one mentorship",
        "Certificate of completion",
        "Software or API access costs for projects"
    ]
  },
  {
    id: '4',
    name: 'AI Strategy Consulting Package',
    description: 'A 2-hour one-on-one consulting session with an AI expert.',
    longDescription:
      'Book a 2-hour strategic consulting session with one of our senior AI experts. We will help you identify opportunities for AI in your business, create a roadmap for implementation, and answer your most pressing questions. Ideal for startups and small businesses looking to leverage AI.',
    price: 499.0,
    image: 'https://res.cloudinary.com/dt1gjkpyn/image/upload/v1755300318/image_29_rbvebc.jpg',
    category: 'Consulting',
    reviews: [
      { rating: 5, text: 'The session was invaluable. We now have a clear path forward.', author: 'David L.' },
    ],
    includes: [
        "A pre-session questionnaire to tailor the discussion",
        "A 2-hour video call with a senior AI consultant",
        "A summary document of the discussion and recommendations",
        "A recording of the session"
    ],
    notIncludes: [
        "Implementation of the recommendations",
        "Custom software development",
        "Follow-up sessions (must be purchased separately)"
    ]
  },
    {
    id: '5',
    name: 'Predictive Analytics Model Template',
    description: 'A ready-to-use template for building predictive models with TensorFlow.',
    longDescription:
      'Jumpstart your predictive analytics projects with our pre-built TensorFlow template. This package includes a well-structured codebase for data preprocessing, model training, and evaluation. Suitable for predicting customer churn, sales forecasting, and more. Full documentation included.',
    price: 129.0,
    image: 'https://res.cloudinary.com/dt1gjkpyn/image/upload/v1755299846/image_22_ra8m7p.jpg',
    category: 'Tools',
    reviews: [
      { rating: 4, text: 'A great starting point for our project.', author: 'Chris G.' },
      { rating: 5, text: 'Very well-documented and easy to adapt.', author: 'Maria P.' },
    ],
    includes: [
        "TensorFlow model template file",
        "Data preprocessing scripts",
        "Model evaluation notebook",
        "Comprehensive documentation"
    ],
    notIncludes: [
        "Support for model deployment",
        "Custom feature engineering",
        "Cloud infrastructure setup"
    ]
  },
  {
    id: '6',
    name: 'Advanced Prompt Engineering Guide',
    description: 'An e-book covering advanced techniques for interacting with LLMs.',
    longDescription:
      "Take your prompt engineering skills to the next level. This e-book delves into advanced strategies like chain-of-thought, few-shot prompting, and function calling to get the most out of models like Gemini and GPT-4. Includes practical examples and a library of reusable prompts.",
    price: 49.99,
    image: 'https://res.cloudinary.com/dt1gjkpyn/image/upload/v1755300338/image_30_jw0mja.jpg',
    category: 'Reports',
    reviews: [
      { rating: 5, text: 'This e-book completely changed how I interact with AI.', author: 'Ben K.' },
    ],
    includes: [
        "PDF e-book (120+ pages)",
        "A library of reusable prompt templates",
        "Examples for various LLMs (Gemini, GPT-4, etc.)",
        "Free updates with new techniques"
    ],
    notIncludes: [
        "Access to paid AI models or APIs",
        "Personalized prompt review or creation",
        "Video content"
    ]
  },
];
