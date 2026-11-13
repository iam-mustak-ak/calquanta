"use client";

import {
    calculateAge,
    getZodiacSign,
    type AgeDetails,
} from "@workspace/date-time-engines";
import {
    ArrowLeft,
    Cake,
    Calendar,
    CalendarClock,
    Clock,
    Copy,
    Star,
} from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

export function AgeCalculator() {
    const today = new Date().toISOString().split("T")[0];

    const [dates, setDates] = useState({
        birthDate: "1990-01-01",
        targetDate: today,
    });

    const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

    const ageDetails = useMemo<AgeDetails | null>(() => {
        if (!dates.birthDate || !dates.targetDate) return null;
        try {
            return calculateAge(
                new Date(dates.birthDate),
                new Date(dates.targetDate),
            );
        } catch {
            return null;
        }
    }, [dates]);

    const zodiac = useMemo(() => {
        if (!dates.birthDate) return null;
        try {
            return getZodiacSign(new Date(dates.birthDate));
        } catch {
            return null;
        }
    }, [dates.birthDate]);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedLabel("copied");
        setTimeout(() => setCopiedLabel(null), 2000);
    };

    const formatAgeString = (age: AgeDetails) => {
        const parts = [];
        if (age.years > 0)
            parts.push(`${age.years} year${age.years > 1 ? "s" : ""}`);
        if (age.months > 0)
            parts.push(`${age.months} month${age.months > 1 ? "s" : ""}`);
        if (age.days > 0)
            parts.push(`${age.days} day${age.days > 1 ? "s" : ""}`);

        if (parts.length === 0) return "Newborn";
        return parts.join(", ");
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d141b] dark:text-white mb-3 tracking-tight">
                    Age Calculator by Date of Birth
                </h1>
                <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl font-medium">
                    Determine your exact age down to the day, see your next
                    birthday countdown, and discover your zodiac profile.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Inputs */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-brand/5 p-6">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-brand" />
                            Birth Details
                        </h2>

                        <div className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                    Date of Birth
                                </label>
                                <input
                                    type="date"
                                    value={dates.birthDate}
                                    onChange={(e) =>
                                        setDates((p) => ({
                                            ...p,
                                            birthDate: e.target.value,
                                        }))
                                    }
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none font-bold"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                                    Calculate at Date
                                </label>
                                <input
                                    type="date"
                                    value={dates.targetDate}
                                    onChange={(e) =>
                                        setDates((p) => ({
                                            ...p,
                                            targetDate: e.target.value,
                                        }))
                                    }
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-brand text-slate-900 dark:text-white outline-none font-bold"
                                />
                                <p className="text-[10px] text-slate-400 font-medium">
                                    Defaults to today
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Profile Card */}
                    {zodiac && (
                        <div className="bg-brand/5 dark:bg-brand/10 rounded-2xl p-6 border border-brand/10">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
                                    <Star className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <h3 className="text-[10px] font-black text-brand uppercase tracking-widest">
                                        Zodiac Sign
                                    </h3>
                                    <p className="text-xl font-black text-slate-900 dark:text-white">
                                        {zodiac}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Results */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-brand/5 p-6 md:p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                                <Cake className="w-6 h-6 text-brand" />
                                Your Age
                            </h2>
                            {ageDetails && (
                                <button
                                    onClick={() =>
                                        copyToClipboard(
                                            formatAgeString(ageDetails),
                                        )
                                    }
                                    className="text-brand hover:text-brand/80 flex items-center gap-1.5 text-[10px] font-black bg-brand/5 px-4 py-2 rounded-full transition-all hover:scale-105 active:scale-95"
                                >
                                    {copiedLabel ? (
                                        "COPIED!"
                                    ) : (
                                        <>
                                            <Copy className="w-3.5 h-3.5" />{" "}
                                            COPY RESULT
                                        </>
                                    )}
                                </button>
                            )}
                        </div>

                        {ageDetails ? (
                            <div className="space-y-10">
                                {/* Primary Display */}
                                <div className="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl text-center relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
                                        <Cake className="w-24 h-24" />
                                    </div>
                                    <div className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-3 tracking-tighter">
                                        {ageDetails.years}{" "}
                                        <span className="text-brand">
                                            Years
                                        </span>
                                    </div>
                                    <div className="text-xl font-bold text-slate-500 dark:text-slate-400">
                                        {ageDetails.months} months,{" "}
                                        {ageDetails.days} days
                                    </div>
                                </div>

                                {/* Birthday Countdown */}
                                <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 flex items-center justify-between relative overflow-hidden">
                                    <div className="relative z-10">
                                        <h3 className="text-[10px] font-black text-brand uppercase tracking-[0.2em] mb-2">
                                            Next Birthday
                                        </h3>
                                        <div className="text-2xl md:text-3xl font-black mb-1">
                                            {
                                                ageDetails.nextBirthday
                                                    .daysRemaining
                                            }{" "}
                                            Days
                                        </div>
                                        <p className="text-sm text-slate-400 font-medium">
                                            Until you turn{" "}
                                            {ageDetails.nextBirthday.yearsOld}
                                        </p>
                                    </div>
                                    <div className="text-brand opacity-20 relative z-10">
                                        <Clock className="w-16 h-16 md:w-20 md:h-20" />
                                    </div>
                                    <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900 to-brand/20"></div>
                                </div>

                                {/* Statistics Cards */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {[
                                        {
                                            label: "Months",
                                            value: ageDetails.totalMonths,
                                        },
                                        {
                                            label: "Weeks",
                                            value: ageDetails.totalWeeks,
                                        },
                                        {
                                            label: "Days",
                                            value: ageDetails.totalDays,
                                        },
                                        {
                                            label: "Hours",
                                            value: ageDetails.totalHours,
                                        },
                                    ].map((stat) => (
                                        <div
                                            key={stat.label}
                                            className="p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl text-center shadow-sm hover:border-brand/20 transition-colors"
                                        >
                                            <div className="text-lg md:text-xl font-black text-slate-900 dark:text-white mb-1">
                                                {stat.value.toLocaleString()}
                                            </div>
                                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                                                {stat.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="h-64 flex flex-col items-center justify-center text-slate-400 italic">
                                <CalendarClock className="w-12 h-12 mb-4 opacity-20 text-brand" />
                                <p className="font-medium text-slate-500">
                                    Provide your birth date to unlock your
                                    profile.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Informational Footer */}
                    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-800">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-sm">
                            How we calculate age
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                            Our Age Calculator uses standard time-difference
                            algorithms to account for leap years and varying
                            month lengths. The next birthday countdown uses your
                            local timezone settings for the most accurate
                            prediction of your upcoming milestone.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
