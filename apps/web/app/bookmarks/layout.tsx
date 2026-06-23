import { Metadata } from "next";

export const metadata: Metadata = {
    title: "My Bookmarks | CalQuanta",
    description: "Access your bookmarked calculators and tools on CalQuanta.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function BookmarksLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
