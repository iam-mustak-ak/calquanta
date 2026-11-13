import { Calculator } from "@/components/content-icons";
import Link from "next/link";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-bg-dark/80 backdrop-blur-md border-b border-[#e7edf3] dark:border-white/10 px-6 lg:px-20 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <div className="bg-brand p-1.5 rounded-lg text-white">
                        <Calculator className="w-6 h-6" />
                    </div>
                    <span className="text-xl font-extrabold tracking-tight text-[#0d141b] dark:text-white">
                        CalQuanta
                    </span>
                </Link>
                <nav className="hidden md:flex items-center gap-10">
                    <Link
                        href="/tools"
                        className="text-sm font-semibold hover:text-brand transition-colors"
                    >
                        Calculators
                    </Link>
                    <Link
                        className="text-sm font-semibold hover:text-brand transition-colors"
                        href="/about"
                    >
                        About
                    </Link>
                    <Link
                        className="text-sm font-semibold hover:text-brand transition-colors"
                        href="/blog"
                    >
                        Blog
                    </Link>
                    <Link
                        className="text-sm font-semibold hover:text-yellow-500 transition-colors flex items-center gap-1"
                        href="/bookmarks"
                    >
                        Bookmarks
                    </Link>
                </nav>
                <div className="flex items-center gap-3">
                    <Link
                        href="/tools"
                        className="px-5 py-2 text-sm font-bold bg-brand text-white rounded-lg shadow-lg shadow-brand/20 hover:bg-brand/90 transition-all"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </header>
    );
}
