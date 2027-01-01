import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Calendar, ChevronRight, Clock, Tag, User } from "lucide-react";
import { CATEGORY_META, extractFaq, getAllPostSlugs, getAllPostsMeta, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { getInfraService, infraHref, infraWhatsAppText } from "@/data/infra-services";
import { InfraCta } from "@/components/infra/InfraCta";
import { getPrices } from "@/server/price-source";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Yazı bulunamadı" };

  const url = `https://portzenai.com/blog/${post.slug}`;
  const og = post.ogImage ? `https://portzenai.com${post.ogImage}` : "https://portzenai.com/og-image.png";

  return {
    // seoTitle yalnızca yeni yazılarda var. SEO 28.12: kök şablon "%s — PORTZEN" eki eklediği için
    // seoTitle yoksa yalnız yazı başlığı verilir (eskiden "… — PORTZEN Blog — PORTZEN": çift marka).
    title: post.seoTitle ? { absolute: `${post.seoTitle} — PORTZEN Blog` } : post.title,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [post.author],
      images: [{ url: og, width: 1200, height: 630, alt: post.title }],
      siteName: "PORTZEN"
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [og]
    },
    alternates: { canonical: url }
  };
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" });
  } catch {
    return iso;
  }
}

export default async function BlogPostPage(props: Props) {
  const params = await props.params;
  // Yazıdaki {{fiyat…}} yer tutucuları fiyat kaynağından (veritabanı) çözülür
  const book = await getPrices();
  const post = await getPostBySlug(params.slug, book.resolvePriceTokens);
  if (!post) notFound();

  const related = getRelatedPosts(post, 3);
  // Altyapı yazıları: ilgili hizmet sayfası + "Detayları Konuşalım" (fiyat yok)
  const infraServices = (post.relatedServices ?? [])
    .map((s) => getInfraService(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const catMeta = CATEGORY_META[post.category];

  // Schema.org Article markup
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.ogImage ? `https://portzenai.com${post.ogImage}` : undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    inLanguage: "tr-TR",
    author:
      post.author === "Arda Kaya"
        ? {
            "@type": "Person",
            name: "Arda Kaya",
            url: "https://ardakayaa.com",
            jobTitle: "PORTZEN Kurucusu",
            sameAs: ["https://www.instagram.com/ardakaya.ai/", "https://www.linkedin.com/in/arda-kaya-011861269/"]
          }
        : { "@type": "Person", name: post.author, url: "https://portzenai.com" },
    publisher: {
      "@type": "Organization",
      name: "PORTZEN",
      logo: { "@type": "ImageObject", url: "https://portzenai.com/logo.png" }
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://portzenai.com/blog/${post.slug}` },
    keywords: post.keywords.join(", "),
    articleSection: catMeta.label,
    wordCount: post.wordCount
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Anasayfa", item: "https://portzenai.com" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://portzenai.com/blog" },
      {
        "@type": "ListItem",
        position: 3,
        name: catMeta.label,
        item: `https://portzenai.com/blog/kategori/${post.category}`
      },
      { "@type": "ListItem", position: 4, name: post.title, item: `https://portzenai.com/blog/${post.slug}` }
    ]
  };

  const faq = extractFaq(post.contentMd);
  const faqSchema =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer }
          }))
        }
      : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <article className="bg-paper">
        {/* HEADER */}
        <section className="border-b-3 border-ink/15">
          <div className="mx-auto max-w-container px-6 pt-10 pb-12 md:pt-16 md:pb-16">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink/70 flex items-center gap-1.5 flex-wrap">
              <Link href="/" className="hover:underline">
                Anasayfa
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/blog" className="hover:underline">
                Blog
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href={`/blog/kategori/${post.category}`} className="hover:underline">
                {catMeta.label}
              </Link>
            </nav>

            <Reveal>
              <Link
                href={`/blog/kategori/${post.category}`}
                className={cn(
                  "inline-block border-3 border-ink/15 px-3 py-1 text-xs font-black tracking-wider shadow-brutal-sm mb-6 transition-transform rounded-full",
                  catMeta.bg,
                  catMeta.text
                )}
              >
                {catMeta.label}
              </Link>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="font-display text-h1 font-black leading-[1] text-ink max-w-4xl mb-6">
                {post.title}
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="text-body text-ink/80 max-w-prose mb-6">{post.description}</p>
            </Reveal>

            <Reveal delay={300}>
              <div className="flex flex-wrap items-center gap-4 text-sm text-ink/70 border-t-3 border-ink/10 pt-6">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  <strong className="text-ink">{post.author}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </span>
                {post.updatedAt && post.updatedAt !== post.publishedAt && (
                  <span className="inline-flex items-center gap-1.5">
                    Güncellendi: <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {post.readingTime}
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* BODY */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-prose px-6">
            <div
              className="prose-portzen"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />

            {/* Keywords */}
            {post.keywords.length > 0 && (
              <div className="mt-12 border-t-3 border-ink/10 pt-6">
                <div className="flex items-start gap-2 text-sm text-ink/60">
                  <Tag className="h-4 w-4 mt-0.5" />
                  <div className="flex flex-wrap gap-2">
                    {post.keywords.map((k) => (
                      <span key={k} className="border border-ink/20 px-2 py-0.5 text-xs">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* BLOG'A DÖN CTA */}
        <section className="bg-white pb-12">
          <div className="mx-auto max-w-container px-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 border-3 border-ink/15 bg-paper px-4 py-2 text-sm font-bold shadow-brutal-sm hover:shadow-brutal transition-all rounded-full"
            >
              <ArrowLeft className="h-4 w-4" />
              Tüm Yazılar
            </Link>
          </div>
        </section>

        {/* RELATED */}
        {related.length > 0 && (
          <section className="bg-white text-ink py-section">
            <div className="mx-auto max-w-container px-6">
              <Reveal>
                <div className="mb-10 max-w-2xl">
                  <div className="inline-block border-3 border-ink/10 bg-slate px-3 py-1 text-white text-xs font-black tracking-wider mb-3 rounded-full">
                    Devamı
                  </div>
                  <h2 className="font-display text-h2 font-black leading-tight">İlgili yazılar</h2>
                </div>
              </Reveal>

              <div className="grid gap-6 md:grid-cols-3">
                {related.map((r, i) => (
                  <Reveal key={r.slug} delay={i * 80}>
                    <Link
                      href={`/blog/${r.slug}`}
                      className="group block border-3 border-ink/10 bg-paper text-ink p-6 transition-all h-full rounded-2xl"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <span
                          className={cn(
                            "border-3 border-ink/15 px-2 py-0.5 text-xs font-black tracking-wider shadow-brutal-sm rounded-full",
                            CATEGORY_META[r.category].bg,
                            CATEGORY_META[r.category].text
                          )}
                        >
                          {CATEGORY_META[r.category].label}
                        </span>
                        <ArrowUpRight className="h-5 w-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <h3 className="font-display text-lg font-black leading-tight mb-2 group-hover:underline decoration-3 underline-offset-4">
                        {r.title}
                      </h3>
                      <p className="text-sm opacity-70 line-clamp-2 mb-4">{r.description}</p>
                      <div className="text-xs opacity-60">{r.readingTime}</div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ALT CTA — altyapı yazıları: ilgili hizmet + Detayları Konuşalım */}
        {infraServices.length > 0 ? (
          <section className="py-section">
            <div className="mx-auto max-w-container px-6">
              <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-ink/70">
                <span className="font-bold text-ink">İlgili hizmet:</span>
                {infraServices.map((s) => (
                  <Link
                    key={s.slug}
                    href={infraHref(s.slug)}
                    className="inline-flex rounded-full border-3 border-ink/15 bg-light px-4 py-1.5 font-bold text-ink hover:bg-lime"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
              <InfraCta
                serviceTitle={infraServices[0].title}
                message={infraWhatsAppText(infraServices[0])}
                source={`blog-${post.slug}`}
              />
            </div>
          </section>
        ) : (
        <section className="py-section">
          <div className="mx-auto max-w-container px-6">
            <Reveal>
              <div className="border-3 border-ink/15 bg-light p-8 md:p-16 shadow-brutal-lg rounded-2xl">
                <div className="max-w-2xl">
                  <h2 className="font-display text-h2 font-black leading-tight text-ink">
                    Bu yazıyı sisteme dönüştürmek ister misin?
                  </h2>
                  <p className="mt-3 text-body text-ink/80">
                    PORTZEN olarak işletmeler için AI asistanları, otomasyon ve dijital büyüme sistemleri kuruyoruz. Ücretsiz keşif görüşmesinde sana özel yapıyı netleştirelim.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/iletisim"
                      className="inline-flex items-center gap-2 border-3 border-ink/15 bg-slate px-5 py-3 text-sm font-bold text-white shadow-brutal hover:shadow-brutal-lg transition-all rounded-full"
                    >
                      Projeni Konuşalım
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/#hizmetler"
                      className="inline-flex items-center gap-2 border-3 border-ink/15 bg-paper px-5 py-3 text-sm font-bold text-ink shadow-brutal-sm hover:shadow-brutal transition-all rounded-full"
                    >
                      Hizmetleri Gör
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        )}
      </article>
    </>
  );
}
