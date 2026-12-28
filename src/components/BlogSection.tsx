import Image from 'next/image';
import Link from 'next/link';
import { blogArticles } from '@/lib/blog-articles';

const BlogSection = () => {
  const articles = blogArticles.slice(0, 3);

  return (
    <div className="container-custom">
      <div className="text-center mb-12">
        <p className="eyebrow mb-3">Stories &amp; guides</p>
        <h2 className="section-title">From the Journal</h2>
        <p className="section-subtitle">
          Travel tips, destination guides, and insider knowledge
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((article) => (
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
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-3">
                <span>{article.date}</span>
                <span className="w-1 h-1 rounded-full bg-accent"></span>
                <span>{article.readTime} read</span>
              </div>
              <h3 className="text-xl font-semibold font-display mb-2 group-hover:text-primary transition-colors leading-snug">
                {article.title}
              </h3>
              <p className="text-ink/60 text-[15px] leading-relaxed">{article.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link href="/blog" className="btn-primary">
          View All Articles
        </Link>
      </div>
    </div>
  );
};

export default BlogSection;
