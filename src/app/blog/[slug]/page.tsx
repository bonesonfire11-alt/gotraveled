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
        <a key={key} href={href} target="_blank" rel="noopener noreferrer sponsored" className={className}>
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
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink/80" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-10 text-white">
            <span className="bg-accent text-ink px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest">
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
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-3">
            <article className="lg:col-span-2">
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
              {section.table && (
                <div className="mt-5 overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                  <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <thead className="bg-cream">
                      <tr>
                        {section.table.headers.map((header, h) => (
                          <th key={h} className="px-4 py-3 text-left font-bold text-gray-900">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      {section.table.rows.map((row, r) => (
                        <tr key={r}>
                          {row.map((cell, c) => (
                            <td key={c} className="px-4 py-3 align-top text-gray-700">
                              {renderLinkedText(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.afterList?.map((p, j) => (
                <p key={`after-${j}`} className="text-gray-700 leading-relaxed mt-4 mb-4">{renderLinkedText(p)}</p>
              ))}
            </div>
          ))}

          {article.bottomLine && (
            <div className="bg-sand border-l-4 border-accent p-6 rounded-r-lg mt-8">
              <h2 className="text-lg font-bold mb-2">The bottom line</h2>
              <p className="text-gray-700">{article.bottomLine}</p>
            </div>
          )}

          {/* End-of-article CTA */}
          <div className="mt-12 rounded-2xl bg-ink p-8 md:p-10 text-white">
            <h2 className="text-2xl font-bold">Ready to plan this trip?</h2>
            <p className="mt-2 text-white/70">
              Compare flights, hotels, and car rentals in one place — or call us and a real travel specialist will help you build the itinerary.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/flights" className="px-6 py-3 bg-white text-ink font-semibold rounded-full hover:shadow-lg transition-all">
                Search flights
              </Link>
              <Link href="/hotels" className="px-6 py-3 bg-white/10 text-white font-semibold rounded-full border border-white/25 hover:bg-white/20 transition-all">
                Search hotels
              </Link>
              <a href="tel:+18449667866" className="px-6 py-3 bg-white/10 text-white font-semibold rounded-full border border-white/25 hover:bg-white/20 transition-all">
                Call +1 (844) 966-7866
              </a>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t">
            <Link href="/blog" className="text-primary font-semibold hover:underline">
              &larr; Back to all articles
            </Link>
          </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                <div className="rounded-2xl bg-ink p-6 text-white">
                  <h2 className="text-lg font-bold">Plan your trip</h2>
                  <p className="mt-2 text-sm text-white/70">
                    Flights, hotels, cars and tours — compare everything in one place.
                  </p>
                  <div className="mt-4 space-y-2">
                    <Link href="/flights" className="block rounded-full bg-white px-4 py-2.5 text-center text-sm font-semibold text-ink hover:shadow-lg transition-all">
                      Search flights
                    </Link>
                    <Link href="/hotels" className="block rounded-full bg-white/10 px-4 py-2.5 text-center text-sm font-semibold text-white border border-white/25 hover:bg-white/20 transition-all">
                      Search hotels
                    </Link>
                    <Link href="/cars" className="block rounded-full bg-white/10 px-4 py-2.5 text-center text-sm font-semibold text-white border border-white/25 hover:bg-white/20 transition-all">
                      Rent a car
                    </Link>
                  </div>
                  <a href="tel:+18449667866" className="mt-4 block text-center text-sm font-semibold text-white hover:text-white/70 transition-colors">
                    Prefer a human? Call +1 (844) 966-7866
                  </a>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-cream p-6">
                  <h2 className="text-lg font-bold">Keep reading</h2>
                  <ul className="mt-4 space-y-4">
                    {related.map((rel) => (
                      <li key={rel.slug}>
                        <Link href={`/blog/${rel.slug}`} className="group block">
                          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{rel.category}</p>
                          <p className="mt-1 font-semibold leading-snug text-gray-800 group-hover:text-primary transition-colors">
                            {rel.title}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">{rel.readTime}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/blog" className="mt-5 inline-block text-sm font-semibold text-primary hover:underline">
                    All articles &rarr;
                  </Link>
                </div>

                <div className="rounded-2xl border border-gray-200 p-6">
                  <h2 className="text-lg font-bold">Travel services</h2>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li><Link href="/tours" className="text-gray-700 hover:text-primary transition-colors">Tours &amp; experiences</Link></li>
                    <li><Link href="/transfers" className="text-gray-700 hover:text-primary transition-colors">Airport transfers</Link></li>
                    <li><Link href="/destinations" className="text-gray-700 hover:text-primary transition-colors">Destinations</Link></li>
                    <li><Link href="/store" className="text-gray-700 hover:text-primary transition-colors">Travel store</Link></li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 bg-cream">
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
                    <span className="bg-sand text-primary px-3 py-1 rounded-full text-sm font-semibold">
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
