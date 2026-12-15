import { MetadataRoute } from "next";
import { blogPosts } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://jaipurcardiaccentre.com";

  const staticPages = [
    { url: baseUrl, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${baseUrl}/services`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${baseUrl}/services/ecg-test`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/services/2d-echo`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/services/tmt-test`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/services/holter-monitoring`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/physiotherapy`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/testimonials`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: "yearly" as const, priority: 0.8 },
  ];

  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.id}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
