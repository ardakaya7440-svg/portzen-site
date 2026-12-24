import { describe, expect, it } from "vitest";

async function tumSayfaBasliklari() {
  const mod = await import("../next.config.mjs");
  const cfg = (mod as { default: { headers: () => Promise<{ source: string; headers: { key: string; value: string }[] }[]> } }).default;
  const r = await cfg.headers();
  return r.find((x) => x.source === "/:path*")!.headers;
}

describe("CSP zorlayici mod", () => {
  it("Content-Security-Policy var, Report-Only yok", async () => {
    const h = await tumSayfaBasliklari();
    expect(h.some((x) => x.key === "Content-Security-Policy")).toBe(true);
    expect(h.some((x) => x.key === "Content-Security-Policy-Report-Only")).toBe(false);
  });
  it("Report-Only ihlallerinden cikan kaynaklar izinli, tehlikeli kaynaklar degil", async () => {
    const v = (await tumSayfaBasliklari()).find((x) => x.key === "Content-Security-Policy")!.value;
    const dir = (n: string) => v.split("; ").find((d) => d.startsWith(n + " "))!;
    expect(dir("script-src")).toContain("https://static.cloudflareinsights.com");
    expect(dir("connect-src")).toContain("https://cloudflareinsights.com");
    expect(dir("img-src")).toContain("https://portzenai.com");
    expect(dir("img-src")).toContain("https://www.portzenai.com");
    expect(dir("script-src")).not.toContain("unsafe-eval");
    expect(dir("object-src")).toBe("object-src 'none'");
    expect(dir("frame-ancestors")).toBe("frame-ancestors 'self'");
    expect(v).toContain("report-uri /api/csp-report");
  });
});
