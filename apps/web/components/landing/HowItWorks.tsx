export function HowItWorks() {
    return (
        <section className="bg-[#f0f4f8] dark:bg-slate-900/30 py-24 px-6">
            <div className="max-w-7xl mx-auto text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-black text-[#0d141b] dark:text-white mb-4">
                    How It Works
                </h2>
                <p className="text-[#4c739a] dark:text-slate-400 max-w-xl mx-auto">
                    Getting professional financial insights is as easy as 1-2-3.
                    No complex setups or learning curves.
                </p>
            </div>
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                <div className="hidden md:block absolute top-10 left-0 w-full h-[2px] bg-brand/10 z-0"></div>
                <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full border-4 border-brand/20 flex items-center justify-center text-2xl font-black text-brand mb-6">
                        1
                    </div>
                    <h3 className="text-lg font-bold mb-2">Select a Tool</h3>
                    <p className="text-sm text-[#4c739a] dark:text-slate-400 px-4">
                        Browse calculators for finance, health, dates,
                        science, technology and education.
                    </p>
                </div>
                <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full border-4 border-brand/20 flex items-center justify-center text-2xl font-black text-brand mb-6">
                        2
                    </div>
                    <h3 className="text-lg font-bold mb-2">Enter Details</h3>
                    <p className="text-sm text-[#4c739a] dark:text-slate-400 px-4">
                        Input your specific numbers. Our algorithms handle the
                        complex math instantly.
                    </p>
                </div>
                <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full border-4 border-brand/20 flex items-center justify-center text-2xl font-black text-brand mb-6">
                        3
                    </div>
                    <h3 className="text-lg font-bold mb-2">Export Results</h3>
                    <p className="text-sm text-[#4c739a] dark:text-slate-400 px-4">
                        Download a detailed PDF report or share your
                        calculations with an advisor.
                    </p>
                </div>
            </div>
        </section>
    );
}
