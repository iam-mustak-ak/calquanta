export function TrustStats() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="group p-8 bg-white dark:bg-slate-800/50 border border-[#cfdbe7] dark:border-white/5 rounded-xl hover:border-brand/30 transition-all">
                    <p className="text-[#4c739a] text-sm font-bold uppercase tracking-wider mb-2">
                        Trusted Users
                    </p>
                    <p className="text-4xl font-black text-[#0d141b] dark:text-white group-hover:text-brand transition-colors">
                        50,000+
                    </p>
                    <p className="mt-2 text-xs text-[#4c739a]">
                        Individuals & financial advisors
                    </p>
                </div>
                <div className="group p-8 bg-white dark:bg-slate-800/50 border border-[#cfdbe7] dark:border-white/5 rounded-xl hover:border-brand/30 transition-all">
                    <p className="text-[#4c739a] text-sm font-bold uppercase tracking-wider mb-2">
                        Tools Available
                    </p>
                    <p className="text-4xl font-black text-[#0d141b] dark:text-white group-hover:text-brand transition-colors">
                        40+
                    </p>
                    <p className="mt-2 text-xs text-[#4c739a]">
                        From mortgages to tax planning
                    </p>
                </div>
                <div className="group p-8 bg-white dark:bg-slate-800/50 border border-[#cfdbe7] dark:border-white/5 rounded-xl hover:border-brand/30 transition-all">
                    <p className="text-[#4c739a] text-sm font-bold uppercase tracking-wider mb-2">
                        Calculations Made
                    </p>
                    <p className="text-4xl font-black text-[#0d141b] dark:text-white group-hover:text-brand transition-colors">
                        1.2M+
                    </p>
                    <p className="mt-2 text-xs text-[#4c739a]">
                        Accurate reports generated
                    </p>
                </div>
            </div>
        </section>
    );
}
