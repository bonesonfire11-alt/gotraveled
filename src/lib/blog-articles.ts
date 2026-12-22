export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  keywords?: string[];
  sections?: ArticleSection[];
  bottomLine?: string;
}

export const blogArticles: BlogArticle[] = [
  {
    title: 'Best Hotels in Bali: Luxury to Budget Options',
    excerpt: 'Discover the most amazing hotels and resorts in Bali for an unforgettable tropical vacation. From luxury beachfront villas to budget-friendly hostels.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    category: 'Hotels',
    date: 'March 5, 2026',
    readTime: '8 min',
    slug: 'best-hotels-in-bali',
  },
  {
    title: 'How to Find Cheap Flights from India to Dubai',
    excerpt: 'Find the best deals on flights from India to Dubai and save money on your next trip with these expert tips and booking strategies.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    category: 'Flights',
    date: 'March 4, 2026',
    readTime: '6 min',
    slug: 'cheap-flights-india-dubai',
  },
  {
    title: 'Top 10 Things to Do in Paris',
    excerpt: 'Experience the magic of Paris with our guide to the city must-see attractions, hidden gems, and insider tips for first-time visitors.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    category: 'Destinations',
    date: 'March 3, 2026',
    readTime: '10 min',
    slug: 'top-10-things-paris',
  },
  {
    title: 'Thailand Travel Guide: Complete 2-Week Itinerary',
    excerpt: 'Plan the perfect Thailand adventure with our comprehensive 2-week itinerary covering Bangkok, Chiang Mai, and the best Thai islands.',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80',
    category: 'Destinations',
    date: 'March 2, 2026',
    readTime: '12 min',
    slug: 'thailand-travel-guide',
  },
  {
    title: 'Best Time to Visit Japan: Cherry Blossoms & More',
    excerpt: 'Learn about the best seasons to visit Japan, from cherry blossom season to autumn foliage, and plan your perfect Japanese adventure.',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    category: 'Travel Tips',
    date: 'March 1, 2026',
    readTime: '7 min',
    slug: 'best-time-visit-japan',
  },
  {
    title: '15 Money-Saving Tips for Budget Travelers',
    excerpt: 'Travel more for less with these proven money-saving strategies. Learn how to find deals, cut costs, and maximize your travel budget.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&q=80',
    category: 'Travel Tips',
    date: 'February 28, 2026',
    readTime: '9 min',
    slug: 'money-saving-tips-budget-travelers',
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((a) => a.slug === slug);
}
