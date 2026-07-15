import { Calculator } from "lucide-react";
import Link from "next/link";
import { AdsterraResponsive } from "@/components/ads/AdsterraResponsive";

export function Footer() {
    return (
        <footer className="bg-white dark:bg-bg-dark border-t border-[#e7edf3] dark:border-white/5 py-16 px-6">
            <div className="max-w-4xl mx-auto px-6 mb-12">
                <AdsterraResponsive />
            </div>
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
                <div className="col-span-2">
                    <Link href="/" className="flex items-center gap-3 mb-6">
                        <div className="bg-brand p-1.5 rounded-lg text-white">
                            <Calculator className="w-6 h-6" />
                        </div>
                        <h1 className="text-xl font-extrabold tracking-tight text-[#0d141b] dark:text-white">
                            CalQuanta
                        </h1>
                    </Link>
                    <p className="text-[#4c739a] dark:text-slate-400 text-sm leading-relaxed mb-6">
                        Professional-grade financial tools for individuals,
                        homeowners, and planning professionals. Accurate,
                        simple, and free.
                    </p>
                </div>
                <div>
                    <h4 className="font-black text-[#0d141b] dark:text-white mb-6 text-sm uppercase tracking-widest">
                        Calculators
                    </h4>
                    <ul className="space-y-4 text-sm text-[#4c739a] dark:text-slate-400 font-medium">
                        <li>
                            <Link
                                className="hover:text-brand"
                                href="/tools/mortgage-calculator"
                            >
                                Mortgage
                            </Link>
                        </li>
                        <li>
                            <Link
                                className="hover:text-brand"
                                href="/tools/amortization-schedule"
                            >
                                Amortization
                            </Link>
                        </li>
                        <li>
                            <Link
                                className="hover:text-brand"
                                href="/tools/auto-loan-estimator"
                            >
                                Auto Loan
                            </Link>
                        </li>
                        <li>
                            <Link
                                className="hover:text-brand"
                                href="/tools/compound-interest-calculator"
                            >
                                Compound Interest
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-black text-[#0d141b] dark:text-white mb-6 text-sm uppercase tracking-widest">
                        Company
                    </h4>
                    <ul className="space-y-4 text-sm text-[#4c739a] dark:text-slate-400 font-medium">
                        <li>
                            <Link className="hover:text-brand" href="/about">
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link
                                className="hover:text-brand"
                                href="/terms-of-service"
                            >
                                Legal
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto border-t border-[#e7edf3] dark:border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-xs text-[#4c739a] font-medium">
                    © 2026 CalQuanta Systems Inc. All rights reserved.
                </p>
                <div className="flex gap-8 text-xs text-[#4c739a] font-medium">
                    <Link className="hover:text-brand" href="/privacy-policy">
                        Privacy Policy
                    </Link>
                    <Link className="hover:text-brand" href="/terms-of-service">
                        Terms of Service
                    </Link>
                </div>
            </div>
        </footer>
    );
}
