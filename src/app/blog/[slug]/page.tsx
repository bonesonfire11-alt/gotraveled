import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaCalendar, FaClock } from 'react-icons/fa';
import { blogArticles, getArticleBySlug } from '@/lib/blog-articles';

const baseUrl = 'https://gotraveled.com';

function renderLinkedText(text: string): ReactNode {
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));

    const label = match[1];
    const href = match[2];
    const key = `${match.index}-${label}`;
    const className = 'text-primary font-semibold hover:underline';

    nodes.push(
      href.startsWith('http') ? (
        <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={className}>
          {label}
        </a>
      ) : (
        <Link key={key} href={href} className={className}>
          {label}
        </Link>
      )
    );
    lastIndex = match.index + match[0].length;
  }

  if (nodes.length === 0) return text;
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  return {
    title: `${article.title} | GoTraveled`,
    description: article.excerpt,
    keywords: article.keywords?.join(', '),
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.image],
      type: 'article',
    },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const related = blogArticles
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .concat(blogArticles.filter((a) => a.slug !== article.slug && a.category !== article.category))
    .slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    mainEntityOfPage: `${baseUrl}/blog/${article.slug}`,
    publisher: {
      '@type': 'Organization',
      name: 'GoTraveled',
      url: baseUrl,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section className="relative h-80 md:h-96">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-10 text-white">
            <span className="bg-primary px-3 py-1 rounded-full text-sm font-semibold">
              {article.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold mt-4 max-w-3xl">{article.title}</h1>
            <div className="flex items-center gap-4 text-sm mt-4 text-gray-200">
              <div className="flex items-center gap-1">
                <FaCalendar />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <FaClock />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-12 bg-white">
        <div className="container-custom max-w-3xl">
          <p className="text-xl text-gray-700 leading-relaxed mb-10">{article.excerpt}</p>

          {article.sections?.map((section, i) => (
            <div key={i} className="mb-10">
              <h2 className="text-2xl font-bold mb-4">{section.heading}</h2>
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-gray-700 leading-relaxed mb-4">{renderLinkedText(p)}</p>
              ))}
              {section.list && (
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mt-2">
                  {section.list.map((item, k) => (
                    <li key={k}>{renderLinkedText(item)}</li>
                  ))}
                </ul>
              )}
              {section.afterList?.map((p, j) => (
                <p key={`after-${j}`} className="text-gray-700 leading-relaxed mt-4 mb-4">{renderLinkedText(p)}</p>
              ))}
            </div>
          ))}

          {article.bottomLine && (
            <div className="bg-blue-50 border-l-4 border-primary p-6 rounded-r-lg mt-8">
              <h2 className="text-lg font-bold mb-2">The bottom line</h2>
              <p className="text-gray-700">{article.bottomLine}</p>
            </div>
          )}

          <div className="mt-12 pt-8 border-t">
            <Link href="/blog" className="text-primary font-semibold hover:underline">
              &larr; Back to all articles
            </Link>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <h2 className="text-2xl font-bold mb-8">Keep reading</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((rel) => (
                <Link key={rel.slug} href={`/blog/${rel.slug}`} className="card group">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={rel.image}
                      alt={rel.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <span className="bg-blue-50 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                      {rel.category}
                    </span>
                    <h3 className="text-xl font-bold mt-3 mb-2 group-hover:text-primary transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-gray-600 line-clamp-2">{rel.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
