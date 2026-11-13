import { ArrowLeft, Construction } from "@/components/content-icons";
import Link from "next/link";

export function ComingSoonTool({ title }: { title: string }) {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
            <Link
                href="/tools"
                className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-8"
            >
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
            </Link>
            <div className="w-20 h-20 bg-brand/10 text-brand rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Construction className="w-10 h-10" />
            </div>
            <h1 className="text-4xl font-extrabold text-[#0d141b] dark:text-white mb-4">
                {title}
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-lg mx-auto mb-8">
                We are currently building this calculator. It will be available
                very soon!
            </p>
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 max-w-md mx-auto">
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                    Status: In Development
                </p>
            </div>
        </div>
    );
}
