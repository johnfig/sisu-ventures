import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://sisuventures.co",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: "https://sisuventures.co/sms", lastModified: new Date(), changeFrequency: "yearly", priority: 0.4 },
    { url: "https://sisuventures.co/privacy", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: "https://sisuventures.co/terms", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
