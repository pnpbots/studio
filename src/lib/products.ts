import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'AI-Powered E-commerce Report Q3 2024',
    description: 'An in-depth report on the impact of AI in the e-commerce sector for Q3 2024.',
    longDescription:
      'This comprehensive report provides a detailed analysis of how artificial intelligence is shaping the e-commerce landscape in the third quarter of 2024. It covers emerging trends, investment opportunities, and case studies of successful AI implementation in online retail. A must-read for business owners, investors, and marketers.',
    price: 199.99,
    image: 'https://placehold.co/600x400.png',
    category: 'Reports',
    reviews: [
      { rating: 5, text: 'Incredibly insightful. A must-read for anyone in e-commerce.', author: 'Jane D.' },
      { rating: 4, text: 'Great data, well presented.', author: 'John S.' },
    ],
  },
  {
    id: '2',
    name: 'Python Sentiment Analysis Toolkit',
    description: 'A pre-built Python script to analyze customer feedback from any text source.',
    longDescription:
      'A ready-to-use Python toolkit utilizing NLTK and Scikit-learn to perform sentiment analysis on text data. Perfect for analyzing product reviews, social media comments, or survey responses. Comes with full documentation, example datasets, and a Jupyter notebook for easy experimentation.',
    price: 79.0,
    image: 'https://placehold.co/600x400.png',
    category: 'Tools',
    reviews: [
      { rating: 5, text: 'Saved my team weeks of work. Easy to implement and very accurate.', author: 'Alex R.' },
      { rating: 5, text: 'Fantastic tool for a reasonable price.', author: 'Samantha B.' },
    ],
  },
  {
    id: '3',
    name: 'Intro to Generative AI Course',
    description: 'Master the fundamentals of generative AI and large language models.',
    longDescription:
      'This online course covers the core concepts of generative AI, from foundational models to advanced prompt engineering techniques. Includes 10 hours of video content, hands-on projects, and access to a private community forum. Suitable for beginners and intermediates.',
    price: 249.0,
    image: 'https://placehold.co/600x400.png',
    category: 'Courses',
    reviews: [
      { rating: 5, text: 'The best course I have taken on this topic. Highly recommended.', author: 'Michael T.' },
      { rating: 4, text: 'Good content, but I wish there were more advanced modules.', author: 'Emily C.' },
    ],
  },
  {
    id: '4',
    name: 'AI Strategy Consulting Package',
    description: 'A 2-hour one-on-one consulting session with an AI expert.',
    longDescription:
      'Book a 2-hour strategic consulting session with one of our senior AI experts. We will help you identify opportunities for AI in your business, create a roadmap for implementation, and answer your most pressing questions. Ideal for startups and small businesses looking to leverage AI.',
    price: 499.0,
    image: 'https://placehold.co/600x400.png',
    category: 'Consulting',
    reviews: [
      { rating: 5, text: 'The session was invaluable. We now have a clear path forward.', author: 'David L.' },
    ],
  },
    {
    id: '5',
    name: 'Predictive Analytics Model Template',
    description: 'A ready-to-use template for building predictive models with TensorFlow.',
    longDescription:
      'Jumpstart your predictive analytics projects with our pre-built TensorFlow template. This package includes a well-structured codebase for data preprocessing, model training, and evaluation. Suitable for predicting customer churn, sales forecasting, and more. Full documentation included.',
    price: 129.0,
    image: 'https://placehold.co/600x400.png',
    category: 'Tools',
    reviews: [
      { rating: 4, text: 'A great starting point for our project.', author: 'Chris G.' },
      { rating: 5, text: 'Very well-documented and easy to adapt.', author: 'Maria P.' },
    ],
  },
  {
    id: '6',
    name: 'Advanced Prompt Engineering Guide',
    description: 'An e-book covering advanced techniques for interacting with LLMs.',
    longDescription:
      "Take your prompt engineering skills to the next level. This e-book delves into advanced strategies like chain-of-thought, few-shot prompting, and function calling to get the most out of models like Gemini and GPT-4. Includes practical examples and a library of reusable prompts.",
    price: 49.99,
    image: 'https://placehold.co/600x400.png',
    category: 'Reports',
    reviews: [
      { rating: 5, text: 'This e-book completely changed how I interact with AI.', author: 'Ben K.' },
    ],
  },
];
