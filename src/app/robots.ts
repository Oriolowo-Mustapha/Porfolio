import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://oriolowomustapha.me/sitemap.xml",
    host: "https://oriolowomustapha.me",
  };
}
