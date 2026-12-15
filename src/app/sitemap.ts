import type { MetadataRoute } from "next";
import { treatments } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dubai-beauty-center.vercel.app";
  const pages = ["", "/zabiegi", "/efekty", "/o-nas", "/szkolenia", "/cennik", "/kontakt", "/poznan", "/wagrowiec", "/en", "/en/training"];
  return [
    ...pages.map((p) => ({ url: base + p, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...treatments.map((t) => ({ url: `${base}/zabiegi/${t.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
