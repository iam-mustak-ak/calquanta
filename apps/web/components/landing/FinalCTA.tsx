export function FinalCTA() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="relative rounded-3xl bg-brand px-8 py-12 md:py-16 text-center text-white overflow-hidden">
                {/* Abstract Pattern Overlays */}
                <div className="absolute inset-0 bg-linear-to-br from-brand via-brand to-blue-600"></div>
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>
                <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black mb-6">
                        Ready to take control of your finances?
                    </h2>
                    <p className="text-blue-100 text-lg mb-10">
                        Join 50,000+ users making smarter financial decisions
                        every day with CalQuanta.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 bg-white text-brand font-black rounded-xl hover:bg-blue-50 transition-all shadow-xl shadow-black/10">
                            Get Started for Free
                        </button>
                        <button className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-black rounded-xl hover:bg-white/10 transition-all">
                            Talk to an Expert
                        </button>
                    </div>
                    <p className="mt-8 text-sm text-blue-200">
                        No credit card required. Cancel anytime.
                    </p>
                </div>
            </div>
        </section>
    );
}
