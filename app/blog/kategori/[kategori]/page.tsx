import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Calendar, ChevronRight, Clock } from "lucide-react";
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  type BlogCategory,
  getActiveCategories,
  getPostsByCategory
} from "@/lib/blog";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { OG_GORSEL } from "@/lib/og-gorsel";

interface Props {
  params: Promise<{ kategori: string }>;
}

export async function generateStaticParams() {
  return getActiveCategories().map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const cat = ALL_CATEGORIES.find((c) => c.slug === params.kategori);
  if (!cat) return { title: "Kategori bulunamadı" };
  return {
    title: `${cat.label} — Blog`,
    description: `${cat.label} kategorisindeki tüm PORTZEN blog yazıları. KOBİ'ler için pratik rehberler.`,
    alternates: { canonical: `https://portzenai.com/blog/kategori/${cat.slug}` },
    openGraph: {
      images: OG_GORSEL,
      title: `${cat.label} — PORTZEN Blog`,
      description: `${cat.label} kategorisindeki tüm rehberler.`,
      type: "website",
      url: `https://portzenai.com/blog/kategori/${cat.slug}`
    }
  };
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" });
  } catch {
    return iso;
  }
}

export default async function CategoryPage(props: Props) {
  const params = await props.params;
  const cat = ALL_CATEGORIES.find((c) => c.slug === params.kategori);
  if (!cat) notFound();

  const posts = getPostsByCategory(cat.slug as BlogCategory);
  // Henüz yazısı olmayan kategori: boş sayfa göstermek yerine blog ana sayfasına gönder
  if (posts.length === 0) redirect("/blog");
  const meta = CATEGORY_META[cat.slug as BlogCategory];

  return (
    <>
      <section className="border-b-3 border-ink/15 bg-white">
        <div className="mx-auto max-w-container px-6 pt-10 pb-12 md:pt-16 md:pb-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink/70 flex items-center gap-1.5 flex-wrap">
            <Link href="/" className="hover:underline">Anasayfa</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blog" className="hover:underline">Blog</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-bold text-ink">{cat.label}</span>
          </nav>

          <Reveal>
            <div className={cn("inline-block border-3 border-ink/15 px-3 py-1 text-xs font-black tracking-wider shadow-brutal-sm mb-6 rounded-full", meta.bg, meta.text)}>
              Kategori
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="font-display text-h1 font-black leading-[1] text-ink max-w-4xl mb-6">
              {cat.label}
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-body text-ink/80 max-w-prose">
              {posts.length > 0
                ? `${cat.label} kategorisinde ${posts.length} yazı var. Aşağıdan başla.`
                : "Bu kategoride henüz yazı yok. Yakında geliyor."}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-section">
        <div className="mx-auto max-w-container px-6">
          {posts.length === 0 ? (
            <div className="border-3 border-ink/15 bg-paper p-12 text-center rounded-2xl">
              <p className="text-ink/70">Yazı yok.</p>
              <Link
                href="/blog"
                className="mt-6 inline-flex items-center gap-2 border-3 border-ink/15 bg-slate px-4 py-2 text-sm font-bold text-white shadow-brutal rounded-full"
              >
                <ArrowLeft className="h-4 w-4" />
                Blog&apos;a Dön
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <Reveal key={post.slug} delay={i * 50}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block border-3 border-ink/15 bg-paper p-6 shadow-brutal hover:shadow-brutal-lg transition-all h-full rounded-2xl"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <span className={cn("border-3 border-ink/15 px-2 py-0.5 text-xs font-black tracking-wider shadow-brutal-sm rounded-full", meta.bg, meta.text)}>
                        {cat.label}
                      </span>
                      <ArrowUpRight className="h-5 w-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="font-display text-xl font-black leading-tight mb-2 text-ink group-hover:underline decoration-3 underline-offset-4">
                      {post.title}
                    </h3>
                    <p className="text-sm text-ink/70 mb-4 line-clamp-3">{post.description}</p>
                    <div className="flex items-center gap-3 text-xs text-ink/60 mt-auto">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {formatDate(post.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {post.readingTime}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
