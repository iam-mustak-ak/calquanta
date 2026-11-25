import { blogPosts } from "@/data/posts";
import { toolsData } from "@/data/tools";
import { statesData } from "@/data/states";
import { MetadataRoute } from "next";

const baseUrl = "https://www.calquanta.com";

/**
 * Last substantive content change for pages that have one on record (Phase 5 rewrote or created these).
 * Pages without a reliable date are listed without <lastmod> rather than given a build or invented date.
 */
const pageLastModified: Record<string, string> = {
    "/about": "2026-11-25",
    "/privacy-policy": "2026-11-25",
    "/terms-of-service": "2026-11-25",
    "/editorial-policy": "2026-11-25",
    "/content-review-policy": "2026-11-25",
    "/disclaimer": "2026-11-25",
    "/contact": "2026-11-25",
};

// Phase 6: changefreq and priority removed. Google ignores both, and the previous values ("daily" for every
// calculator) did not describe how often pages change. URLs are unchanged.
export default function sitemap(): MetadataRoute.Sitemap {
    const newestPost = blogPosts.map((post) => post.updatedAt ?? post.date).sort().at(-1);

    const staticRoutes = [
        "",
        "/tools",
        "/about",
        "/privacy-policy",
        "/terms-of-service",
        "/blog",
        "/editorial-policy",
        "/content-review-policy",
        "/disclaimer",
        "/contact",
    ].map((route) => {
        const lastModified = route === "/blog" ? newestPost : pageLastModified[route];
        return { url: `${baseUrl}${route}`, ...(lastModified ? { lastModified } : {}) };
    });

    const toolRoutes = toolsData.map((tool) => ({ url: `${baseUrl}${tool.href}` }));

    const blogRoutes = blogPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.updatedAt ?? post.date,
    }));

    const stateMortgageRoutes = statesData.map((state) => ({
        url: `${baseUrl}/tools/mortgage-calculator/${state.slug}`,
    }));

    return [...staticRoutes, ...toolRoutes, ...blogRoutes, ...stateMortgageRoutes];
}
