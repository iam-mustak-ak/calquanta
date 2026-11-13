import { toolsData } from "@/data/tools";

export function TrustStats() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-12">
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <li className="group p-8 bg-white dark:bg-slate-800/50 border border-[#cfdbe7] dark:border-white/5 rounded-xl hover:border-brand/30 transition-all">
                    <p className="text-[#4c739a] text-sm font-bold uppercase tracking-wider mb-2">
                        Access
                    </p>
                    <p className="text-4xl font-black text-[#0d141b] dark:text-white group-hover:text-brand transition-colors">
                        Free
                    </p>
                    <p className="mt-2 text-xs text-[#4c739a]">
                        No account required to calculate
                    </p>
                </li>
                <li className="group p-8 bg-white dark:bg-slate-800/50 border border-[#cfdbe7] dark:border-white/5 rounded-xl hover:border-brand/30 transition-all">
                    <p className="text-[#4c739a] text-sm font-bold uppercase tracking-wider mb-2">
                        Tools Available
                    </p>
                    <p className="text-4xl font-black text-[#0d141b] dark:text-white group-hover:text-brand transition-colors">
                        {toolsData.length}
                    </p>
                    <p className="mt-2 text-xs text-[#4c739a]">
                        From mortgages to tax planning
                    </p>
                </li>
                <li className="group p-8 bg-white dark:bg-slate-800/50 border border-[#cfdbe7] dark:border-white/5 rounded-xl hover:border-brand/30 transition-all">
                    <p className="text-[#4c739a] text-sm font-bold uppercase tracking-wider mb-2">
                        Everyday Planning
                    </p>
                    <p className="text-4xl font-black text-[#0d141b] dark:text-white group-hover:text-brand transition-colors">
                        Plan Smarter
                    </p>
                    <p className="mt-2 text-xs text-[#4c739a]">
                        Compare payments, savings and everyday costs
                    </p>
                </li>
            </ul>
        </section>
    );
}
