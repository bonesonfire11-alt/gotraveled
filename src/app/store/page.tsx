import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaShoppingCart, FaAmazon } from 'react-icons/fa';
import ProductCard from '@/components/store/ProductCard';
import { featuredProducts, categoryCounts, storeProducts } from '@/data/store-products';

export const metadata: Metadata = {
  title: 'Travel Store - Best Travel Gear & Accessories | GoTraveled',
  description: 'Shop the best travel products, luggage, backpacks, accessories, and travel essentials. Curated selection of top-rated travel gear with Amazon prices.',
  keywords: 'travel store, travel gear, luggage, backpacks, travel accessories, travel products',
};

export const dynamic = 'force-dynamic';

export default function StorePage() {
  const categories = [
    { name: 'Luggage & Bags', href: '/store/luggage', icon: '🎒', key: 'luggage' },
    { name: 'Electronics', href: '/store/electronics', icon: '📱', key: 'electronics' },
    { name: 'Travel Accessories', href: '/store/accessories', icon: '✈️', key: 'accessories' },
    { name: 'Outdoor Gear', href: '/store/outdoor', icon: '🏕️', key: 'outdoor' },
    { name: 'Health & Safety', href: '/store/health', icon: '🏥', key: 'health' },
    { name: 'Comfort & Sleep', href: '/store/comfort', icon: '😴', key: 'comfort' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative text-white py-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&q=80"
            alt="Travel Store"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-secondary/85 to-accent/90"></div>
        </div>
        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <FaShoppingCart className="text-6xl mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Travel Store
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Curated selection of best-selling travel gear, luggage, and accessories
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <FaAmazon className="text-2xl" />
                <span>Amazon Prices</span>
              </div>
              <span className="text-blue-300">•</span>
              <div>⭐ Top Rated Products</div>
              <span className="text-blue-300">•</span>
              <div>🚚 Fast Shipping</div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-8">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-200 text-center group hover:bg-blue-50"
              >
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-2 text-base">{category.name}</h3>
                <p className="text-sm text-gray-500 font-medium">{categoryCounts[category.key] || 0} products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="section-title text-center">Featured Travel Essentials</h2>
          <p className="section-subtitle text-center">
            Best-selling products loved by travelers worldwide
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.asin} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/store/all" className="btn-primary inline-block">
              View All {storeProducts.length} Products →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title text-center">Why Shop Our Travel Store?</h2>

          <div className="grid md:grid-cols-3 gap-8 mt-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Curated Selection</h3>
              <p className="text-gray-600">
                Every product is hand-picked from Amazon&apos;s best sellers with thousands of verified reviews. We only recommend what travelers actually buy.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Best Prices</h3>
              <p className="text-gray-600">
                Shop directly on Amazon for competitive prices, fast shipping, and easy returns. No markup, just great deals.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Top Rated</h3>
              <p className="text-gray-600">
                All products are highly rated with thousands of verified reviews. Travel with confidence knowing you have the best gear.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Tips CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help Choosing?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Check out our comprehensive travel gear guides and packing lists to find exactly what you need for your trip.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/blog" className="bg-white text-primary font-bold py-3 px-8 rounded-lg hover:shadow-xl transform hover:scale-105 transition-all">
              Travel Guides
            </Link>
            <Link href="/blog" className="bg-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-primary transform hover:scale-105 transition-all">
              Packing Lists
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
