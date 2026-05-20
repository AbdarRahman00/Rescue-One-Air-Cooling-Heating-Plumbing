import { MetadataRoute } from "next";
import { servicesData } from "@/data/services";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "http://rescueoneair.com";

  // Standard Static Core Pages
  const staticPages = [
    "",
    "/about",
    "/financing",
    "/membership",
    "/reviews",
    "/service-areas",
    "/blog",
    "/contact",
    "/services",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? (1.0 as const) : (0.8 as const),
  }));

  // Dynamic Service Pages sitemap index
  const dynamicServices = Object.keys(servicesData).map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9 as const,
  }));

  // Dynamic Blog Posts sitemap index
  const dynamicBlogs = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7 as const,
  }));

  return [...staticPages, ...dynamicServices, ...dynamicBlogs];
}
