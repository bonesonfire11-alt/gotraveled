import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { blogArticles } from '@/lib/blog-articles';
import Newsletter from '@/components/Newsletter';

export const metadata: Metadata = {
  title: 'Travel Blog - Tips, Guides & Inspiration | GoTraveled',
  description: 'Read our travel blog for destination guides, money-saving tips, and travel inspiration from around the world.',
  keywords: 'travel blog, travel tips, destination guides, travel inspiration',
};

export default function BlogPage() {
  const articles = blogArticles;

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-ink text-white py-20">
        <div className="container-custom text-center">
          <p className="eyebrow !text-accent mb-4">Stories &amp; guides</p>
          <h1 className="text-4xl md:text-5xl font-semibold mb-4">
            The Travel Journal
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto font-light">
            Expert travel tips, destination guides, and hard-won lessons from the road
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-cream">
        <div className="container-custom">
          <Link href={`/blog/${articles[0].slug}`} className="card group overflow-hidden grid md:grid-cols-2">
            <div className="relative h-64 md:h-auto overflow-hidden">
              <Image
                src={articles[0].image}
                alt={articles[0].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-4">
                <span className="text-accent">{articles[0].category}</span>
                <span className="w-1 h-1 rounded-full bg-ink/20"></span>
                <span>{articles[0].date}</span>
                <span className="w-1 h-1 rounded-full bg-ink/20"></span>
                <span>{articles[0].readTime} read</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold font-display mb-4 group-hover:text-primary transition-colors leading-snug">
                {articles[0].title}
              </h3>
              <p className="text-ink/60 leading-relaxed line-clamp-3">{articles[0].excerpt}</p>
              <span className="mt-6 text-primary font-semibold text-sm">Read the guide →</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-cream border-t border-ink/5">
        <div className="container-custom">
          <h2 className="text-2xl font-semibold font-display mb-8">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(1).map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="card group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-3">
                    <span className="text-accent">{article.category}</span>
                    <span className="w-1 h-1 rounded-full bg-ink/20"></span>
                    <span>{article.readTime} read</span>
                  </div>
                  <h3 className="text-xl font-semibold font-display mb-2 group-hover:text-primary transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-ink/60 text-[15px] leading-relaxed line-clamp-3">{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-ink">
        <Newsletter />
      </section>
    </div>
  );
}
