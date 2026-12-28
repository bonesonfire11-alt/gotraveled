import Link from 'next/link';
import ProductCard from '@/components/store/ProductCard';
import { byCategory } from '@/data/store-products';

interface GuideTip {
  title: string;
  body: string;
}

interface CategoryPageProps {
  title: string;
  subtitle: string;
  category: string;
  guideTitle?: string;
  guideTips?: GuideTip[];
}

export default function CategoryPage({ title, subtitle, category, guideTitle, guideTips }: CategoryPageProps) {
  const products = byCategory(category);

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="container-custom">
          <Link href="/store" className="text-blue-100 hover:text-white mb-4 inline-block">
            ← Back to Store
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{title}</h1>
          <p className="text-xl text-blue-100">{subtitle}</p>
        </div>
      </section>

      {/* Buying Guide */}
      {guideTitle && guideTips && (
        <section className="py-8 bg-blue-50">
          <div className="container-custom">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h2 className="text-2xl font-bold mb-4">🎯 {guideTitle}</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {guideTips.map((tip) => (
                  <div key={tip.title}>
                    <h3 className="font-bold text-primary mb-2">{tip.title}</h3>
                    <p className="text-sm text-gray-600">{tip.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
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
