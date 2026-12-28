import type { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/store/ProductCard';
import { storeProducts } from '@/data/store-products';

export const metadata: Metadata = {
  title: 'All Travel Products | GoTraveled Store',
  description: 'Browse our complete collection of best-selling travel gear, luggage, electronics, accessories, and travel essentials.',
};

export default function AllProductsPage() {
  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="container-custom">
          <Link href="/store" className="text-blue-100 hover:text-white mb-4 inline-block">
            ← Back to Store
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">All Travel Products</h1>
          <p className="text-xl text-blue-100">
            Our complete collection of {storeProducts.length} best-selling travel essentials
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {storeProducts.map((product) => (
              <ProductCard key={product.asin} product={product} />
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-10">
            Prices and availability shown are as of our last update and may differ on Amazon. As an Amazon Associate, GoTraveled earns from qualifying purchases.
          </p>
        </div>
      </section>
    </div>
  );
}
