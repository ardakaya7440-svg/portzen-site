import { describe, expect, it } from "vitest";

async function rules() {
  const mod = await import("../next.config.mjs");
  const cfg = (mod as { default: { headers: () => Promise<{ source: string; headers: { key: string; value: string }[] }[]> } }).default;
  return cfg.headers();
}

describe("statik varlik onbellek basliklari", () => {
  it("assets/videos/tarzlar icin 30 gun max-age, immutable degil", async () => {
    const r = await rules();
    for (const src of ["/assets/:path*", "/videos/:path*", "/tarzlar/:path*"]) {
      const h = r.find((x) => x.source === src)?.headers.find((x) => x.key === "Cache-Control");
      expect(h?.value).toMatch(/max-age=2592000/);
      expect(h?.value).not.toMatch(/immutable/);
    }
  });
  it("HTML (/:path*) ve /admin kurallarinda Cache-Control yok", async () => {
    const r = await rules();
    for (const x of r.filter((y) => y.source === "/:path*" || y.source.startsWith("/admin"))) {
      expect(x.headers.some((h) => h.key === "Cache-Control")).toBe(false);
    }
  });
  it("kok logo regex'i logo*.png/mark/og eslestirir, sayfa yolunu eslestirmez", async () => {
    const r = await rules();
    const src = r.find((x) => x.source.startsWith("/:file("))!.source;
    const re = new RegExp("^(" + src.slice("/:file(".length, -1) + ")$");
    for (const f of ["logo.png", "logo-h-white.png", "mark-white.png", "og-image.png"]) expect(re.test(f)).toBe(true);
    for (const f of ["fiyatlar", "logo.html", "blog"]) expect(re.test(f)).toBe(false);
  });
});
