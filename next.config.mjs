import path from 'node:path';

// Yerel önizleme: içerik (CMS) anlık görüntüsü .data/generated/ klasöründen okunur (src/data/ değişmez). Fiyat anlık görüntüsü YOKTUR (fiyat tek kaynağı veritabanı).
const previewDataDir = process.env.PZ_PREVIEW_DATA_DIR ? path.resolve(process.env.PZ_PREVIEW_DATA_DIR) : null;

// Önizleme veri dosyalarının yerine geçecek yollar (yalnızca PZ_PREVIEW_DATA_DIR tanımlıyken).
// Next 16 varsayılan derleyicisi Turbopack: modül değişimi turbopack.resolveAlias ile yapılır;
// `next build --webpack` ile derlenirse aynı değişim webpack eklentisiyle uygulanır.
// Turbopack resolveAlias proje köküne göreli yol ister (mutlak yol "server relative" sayılır).
const rel = (f) => './' + path.relative(process.cwd(), path.join(previewDataDir, f)).split(path.sep).join('/');
const previewAliases = previewDataDir
  ? {
      '@/data/cms.snapshot.json': rel('cms.snapshot.json')
    }
  : null;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // SEO/güvenlik hijyeni (28.12): sürüm bilgisini sızdıran x-powered-by başlığını kapat.
  poweredByHeader: false,
  // Yerel geliştirmede ayrı derleme klasörü kullanılabilsin (önizleme sunucusuyla çakışmasın)
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Sunucu tarafı veritabanı/görsel paketleri paketlenmeden Node'da çalışsın
  serverExternalPackages: ['@electric-sql/pglite', 'pg', 'sharp'],
  experimental: {
    // Admin yüklemeleri: dosya sınırı 4 MB (Vercel istek sınırı ~4,5 MB)
    serverActions: { bodySizeLimit: '5mb' },
    // Kaynak sınırlı sunucu build'i: statik sayfa üretim worker sayısı NEXT_BUILD_CPUS ile sınırlanır
    // (Dockerfile builder aşamasında 2). Tanımsızsa (Vercel) Next varsayılanı kullanılır.
    ...(Number(process.env.NEXT_BUILD_CPUS) > 0 ? { cpus: Number(process.env.NEXT_BUILD_CPUS) } : {})
  },
  // Güvenlik: next/image yalnızca yerel (public/) görselleri kullanıyor; uzak host izni YOK.
  // (Eski '**' joker izni Image Optimizer'ı SSRF/RCE saldırılarına açıyordu: GHSA-2xp9-vwfh-vxw4, GHSA-2464-fhr4-w9xw, GHSA-cjq9-62q9-8jv4.)
  // Uzak görsel gerekirse yalnızca ilgili https hostunu tam adıyla ekleyin.
  images: {
    remotePatterns: [],
    localPatterns: [{ pathname: '/**', search: '' }],
    formats: ['image/webp'],
    qualities: [75],
    minimumCacheTTL: 14400,
    dangerouslyAllowSVG: false
  },
  ...(previewAliases
    ? {
        turbopack: { resolveAlias: previewAliases },
        webpack(config, { webpack }) {
          config.plugins.push(
            new webpack.NormalModuleReplacementPlugin(/cms\.snapshot\.json$/, path.join(previewDataDir, 'cms.snapshot.json'))
          );
          return config;
        }
      }
    : {}),
  async headers() {
    const STATIK_ONBELLEK = 'public, max-age=2592000, stale-while-revalidate=86400';
    const guvenlik = [
      { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ];
    // CSP ZORLAYICI (24.12): 15-24.12 arasi 1132 Report-Only ihlal kaydi incelendi (canli konteyner logu):
    //   623+8 static.cloudflareinsights.com (script-src; Cloudflare Web Analytics isaretcisi) -> script-src + connect-src'a eklendi,
    //   500 img-src portzenai.com (www.portzenai.com sayfalari mutlak portzenai.com gorselleri yukler) -> img-src'ye iki alan adi eklendi,
    //   1 script-src eval (tarayici eklentisi; unsafe-eval EKLENMEDI).
    // 'unsafe-inline' (script/style) kalir: GA/Meta Pixel/JSON-LD satir ici; nonce'a gecis ayri is (kalan risk).
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://static.cloudflareinsights.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://portzenai.com https://www.portzenai.com https://www.google-analytics.com https://www.googletagmanager.com https://www.facebook.com",
      "font-src 'self' data:",
      "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.facebook.com https://cloudflareinsights.com",
      "media-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      'report-uri /api/csp-report',
      'report-to csp-endpoint'
    ].join('; ');
    guvenlik.push(
      { key: 'Content-Security-Policy', value: csp },
      { key: 'Reporting-Endpoints', value: 'csp-endpoint="/api/csp-report"' }
    );
    const rules = [
      { source: '/:path*', headers: guvenlik },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      // Statik varlıklar (public/): dosya adı sabit olduğundan immutable DEĞİL, 30 gün + 1 gün SWR.
      // Değişen görsel/video yeni adla yayınlanmalı. HTML ve /_next/static (Next kendi immutable'ını verir) etkilenmez.
      { source: '/assets/:path*', headers: [{ key: 'Cache-Control', value: STATIK_ONBELLEK }] },
      { source: '/videos/:path*', headers: [{ key: 'Cache-Control', value: STATIK_ONBELLEK }] },
      { source: '/tarzlar/:path*', headers: [{ key: 'Cache-Control', value: STATIK_ONBELLEK }] },
      { source: '/:file(logo[\\w-]*\\.png|mark-white\\.png|og-image\\.png)', headers: [{ key: 'Cache-Control', value: STATIK_ONBELLEK }] }
    ];
    // Staging/önizleme (NEXT_PUBLIC_SITE_ENV tanımlı ve "production" değil): tüm site noindex.
    if ((process.env.NEXT_PUBLIC_SITE_ENV || 'production') !== 'production') {
      rules.push({ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] });
    }
    return rules;
  },
  async redirects() {
    return [
      { source: '/referanslar', destination: '/', permanent: true },
      { source: '/hizmetler', destination: '/', permanent: true },
      { source: '/hizmetler/web-tasarim', destination: '/web-tasarim', permanent: true },
      { source: '/hizmetler/ai-bot', destination: '/whatsapp-ai-asistani', permanent: true },
      { source: '/hizmetler/ai-video', destination: '/yapay-zeka-video-uretimi', permanent: true },
      { source: '/hizmetler/otomasyon', destination: '/crm-otomasyonu', permanent: true },
      { source: '/hizmetler/sosyal-medya', destination: '/sosyal-medya-yonetimi', permanent: true }
    ];
  }
};
export default nextConfig;
