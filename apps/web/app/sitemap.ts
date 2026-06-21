import { blogPosts } from "@/data/posts";
import { toolsData } from "@/data/tools";
import { statesData } from "@/data/states";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://www.calquanta.com";

    const staticRoutes = [
        "",
        "/tools",
        "/about",
        "/privacy-policy",
        "/terms-of-service",
        "/blog",
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: route === "" ? 1 : 0.8,
    }));

    const toolRoutes = toolsData.map((tool) => ({
        url: `${baseUrl}${tool.href}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.9,
    }));

    const blogRoutes = blogPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    const stateMortgageRoutes = statesData.map((state) => ({
        url: `${baseUrl}/tools/mortgage-calculator/${state.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
    }));

    return [...staticRoutes, ...toolRoutes, ...blogRoutes, ...stateMortgageRoutes];
}

