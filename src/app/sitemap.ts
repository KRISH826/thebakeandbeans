import type { MetadataRoute } from "next";
import { MENU_ITEMS } from "@/data/menu";

export default function sitemap(): MetadataRoute.Sitemap {
  const productUrls: MetadataRoute.Sitemap = MENU_ITEMS.map((item) => ({
    url: `https://thebakeandbeans.com/cakes/${item.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: "https://thebakeandbeans.com",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://thebakeandbeans.com/cakes",
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...productUrls,
  ];
}
