import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://eventgurus.com.au", lastModified: new Date() }];
}
