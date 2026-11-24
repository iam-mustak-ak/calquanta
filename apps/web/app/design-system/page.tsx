import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DesignSystemPreview } from "./DesignSystemPreview";

// Internal design-system reference. Development only: production builds render
// the 404 page, and the route is noindex and absent from the sitemap.
export const metadata: Metadata = {
    title: "Design System Preview",
    robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
    // NODE_ENV is set by Next itself (not a deploy-time variable), so it needs no turbo.json entry.
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    if (process.env.NODE_ENV === "production") notFound();
    return <DesignSystemPreview />;
}
