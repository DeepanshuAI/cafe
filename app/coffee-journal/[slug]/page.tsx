import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import {
  COFFEE_JOURNAL_ARTICLES,
  getJournalArticle,
} from "@/lib/coffee-journal-data";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildJournalArticleSchema,
  serializeJsonLd,
} from "@/lib/schema";
import { EditorialLinkButton } from "@/components/ui/EditorialButton";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return COFFEE_JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested coffee guide could not be found.",
      path: `/coffee-journal/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/coffee-journal/${article.slug}`,
    image: article.image,
    imageAlt: article.imageAlt,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function CoffeeJournalArticlePage({
  params,
}: ArticlePageProps) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) {
    notFound();
  }

  const articleJsonLd = serializeJsonLd(buildJournalArticleSchema(article));
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Coffee Journal", path: "/coffee-journal" },
      { name: article.shortTitle, path: `/coffee-journal/${article.slug}` },
    ])
  );

  return (
    <article className="bg-cream pt-28 pb-24 text-espresso md:pt-36 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: articleJsonLd }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-taupe-dark"
        >
          <Link href="/" className="hover:text-espresso">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/coffee-journal" className="hover:text-espresso">
            Coffee Journal
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-espresso">
            {article.shortTitle}
          </span>
        </nav>

        <header className="mt-8 border-b border-espresso/14 pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="editorial-label text-caramel-dark">
              {article.category}
            </span>
            <span className="text-taupe-dark">· {article.readTime}</span>
            <span className="text-taupe-dark">
              · Updated {article.updatedAt}
            </span>
          </div>
          <h1
            style={{ fontSize: "var(--type-display)" }}
            className="mt-4 font-display-serif font-light leading-[1.03]"
          >
            {article.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-espresso/80 sm:text-lg">
            {article.excerpt}
          </p>
        </header>

        <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden bg-cream-muted">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        {article.comparisonTable ? (
          <section className="mt-12">
            <h2 className="font-display-serif text-3xl font-light text-espresso">
              Quick Comparison at a Glance
            </h2>
            <div className="mt-5 overflow-x-auto border border-espresso/14">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-cream-muted/70 text-[10px] uppercase tracking-[0.16em] text-espresso/80">
                  <tr>
                    <th className="p-3.5 font-medium">Drink</th>
                    <th className="p-3.5 font-medium">Espresso &amp; Milk Ratio</th>
                    <th className="p-3.5 font-medium">Milk Texture</th>
                    <th className="p-3.5 font-medium">Flavour Balance</th>
                    <th className="p-3.5 font-medium">Typical Cup</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-espresso/10">
                  {article.comparisonTable.map((row) => (
                    <tr key={row.drink} className="align-top">
                      <td className="p-3.5 font-medium text-espresso">
                        {row.drink}
                      </td>
                      <td className="p-3.5 text-espresso/80">{row.ratio}</td>
                      <td className="p-3.5 text-espresso/80">
                        {row.milkTexture}
                      </td>
                      <td className="p-3.5 text-espresso/80">
                        {row.flavourProfile}
                      </td>
                      <td className="p-3.5 text-taupe-dark">{row.cupSize}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        <div className="mt-12 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display-serif text-3xl font-light text-espresso">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-espresso/82">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {section.bullets ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-espresso/80">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {article.faqs.length > 0 ? (
          <section className="mt-16 border-t border-espresso/14 pt-12">
            <p className="editorial-label text-caramel-dark">Common questions</p>
            <h2 className="mt-2 font-display-serif text-3xl font-light text-espresso">
              Frequently Asked
            </h2>
            <div className="mt-6 divide-y divide-espresso/14 border-y border-espresso/14">
              {article.faqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display-serif text-2xl text-espresso marker:hidden">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-caramel-dark transition-transform duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-espresso/78">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-16 border-t border-espresso/14 pt-12">
          <p className="editorial-label text-caramel-dark">Next step</p>
          <h2 className="mt-2 font-display-serif text-3xl font-light text-espresso">
            Continue exploring
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {article.relatedLinks.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="group flex flex-col justify-between border border-espresso/14 bg-cream-muted/40 p-6 transition-colors hover:border-espresso"
              >
                <div>
                  <h3 className="font-display-serif text-2xl text-espresso group-hover:text-caramel-dark">
                    {rel.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-espresso/75">
                    {rel.note}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-espresso">
                  Explore <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <EditorialLinkButton href="/menu" variant="primary-light" withArrow>
              Browse Full Café Menu
            </EditorialLinkButton>
            <EditorialLinkButton href="/visit" variant="outline-light">
              Plan Your Visit
            </EditorialLinkButton>
          </div>
        </section>
      </div>
    </article>
  );
}
