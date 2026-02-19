import { Calculator, Globe, Mail } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-white dark:bg-bg-dark border-t border-[#e7edf3] dark:border-white/5 py-16 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12">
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
                    <div className="flex gap-4">
                        <Link
                            className="text-[#4c739a] hover:text-brand"
                            href="#"
                        >
                            <Globe className="w-5 h-5" />
                        </Link>
                        <Link
                            className="text-[#4c739a] hover:text-brand"
                            href="#"
                        >
                            <Globe className="w-5 h-5" />
                        </Link>
                        <Link
                            className="text-[#4c739a] hover:text-brand"
                            href="#"
                        >
                            <Mail className="w-5 h-5" />
                        </Link>
                    </div>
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
                            <Link className="hover:text-brand" href="#">
                                Personal Loan
                            </Link>
                        </li>
                        <li>
                            <Link className="hover:text-brand" href="#">
                                Car Loan
                            </Link>
                        </li>
                        <li>
                            <Link className="hover:text-brand" href="#">
                                Investment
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
                            <Link className="hover:text-brand" href="#">
                                Careers
                            </Link>
                        </li>
                        <li>
                            <Link className="hover:text-brand" href="#">
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link className="hover:text-brand" href="#">
                                Legal
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-black text-[#0d141b] dark:text-white mb-6 text-sm uppercase tracking-widest">
                        Resources
                    </h4>
                    <ul className="space-y-4 text-sm text-[#4c739a] dark:text-slate-400 font-medium">
                        <li>
                            <Link className="hover:text-brand" href="#">
                                Blog
                            </Link>
                        </li>
                        <li>
                            <Link className="hover:text-brand" href="#">
                                API Docs
                            </Link>
                        </li>
                        <li>
                            <Link className="hover:text-brand" href="#">
                                Help Center
                            </Link>
                        </li>
                        <li>
                            <Link className="hover:text-brand" href="#">
                                Guidebook
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto border-t border-[#e7edf3] dark:border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-xs text-[#4c739a] font-medium">
                    © 2024 CalQuanta Systems Inc. All rights reserved.
                </p>
                <div className="flex gap-8 text-xs text-[#4c739a] font-medium">
                    <Link className="hover:text-brand" href="/privacy-policy">
                        Privacy Policy
                    </Link>
                    <Link className="hover:text-brand" href="#">
                        Terms of Service
                    </Link>
                    <Link className="hover:text-brand" href="#">
                        Cookie Settings
                    </Link>
                </div>
            </div>
        </footer>
    );
}
