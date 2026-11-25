"use client";

import { ToolHeader } from "@/components/tools/ToolUi";
import {
    calculateAge,
    getZodiacSign,
    type AgeDetails,
} from "@workspace/date-time-engines";
import {
    Cake,
    Calendar,
    CalendarClock,
    Clock,
    Copy,
    Star,
} from "@/components/content-icons";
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
        <div className="cq-tool">
            <ToolHeader
                title="Age Calculator by Date of Birth"
                intro="Determine your exact age down to the day, see your next birthday countdown, and discover your zodiac profile."
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Inputs */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="cq-tool-panel">
                        <h2 className="text-lg font-bold text-cq-text mb-6 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-brand" />
                            Birth Details
                        </h2>

                        <div className="space-y-5">
                            <div className="space-y-2">
                                <label htmlFor="age-date-of-birth" className="text-[10px] font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                    Date of Birth
                                </label>
                                <input
 id="age-date-of-birth"
                                    type="date"
                                    value={dates.birthDate}
                                    onChange={(e) =>
                                        setDates((p) => ({
                                            ...p,
                                            birthDate: e.target.value,
                                        }))
                                    }
                                    className="cq-tool-input"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="age-calculate-at-date" className="text-[10px] font-black text-cq-text-muted uppercase tracking-[0.2em]">
                                    Calculate at Date
                                </label>
                                <input
 id="age-calculate-at-date"
                                    type="date"
                                    value={dates.targetDate}
                                    onChange={(e) =>
                                        setDates((p) => ({
                                            ...p,
                                            targetDate: e.target.value,
                                        }))
                                    }
                                    className="cq-tool-input"
                                />
                                <p className="text-[10px] text-cq-text-muted font-medium">
                                    Defaults to today
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Profile Card */}
                    {zodiac && (
                        <div className="bg-brand/5 rounded-cq-lg p-6 border border-brand/10">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                    <Star className="w-6 h-6 text-brand" />
                                </div>
                                <div>
                                    <h3 className="text-[10px] font-black text-brand uppercase tracking-widest">
                                        Zodiac Sign
                                    </h3>
                                    <p className="text-xl font-black text-cq-text">
                                        {zodiac}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Results */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="cq-tool-panel">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-black text-cq-text flex items-center gap-2">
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
                                <div className="p-8 bg-slate-50 rounded-cq-lg text-center relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
                                        <Cake className="w-24 h-24" />
                                    </div>
                                    <div className="text-4xl md:text-5xl font-black text-cq-text mb-3 tracking-tighter">
                                        {ageDetails.years}{" "}
                                        <span className="text-brand">
                                            Years
                                        </span>
                                    </div>
                                    <div className="text-xl font-bold text-cq-text-muted">
                                        {ageDetails.months} months,{" "}
                                        {ageDetails.days} days
                                    </div>
                                </div>

                                {/* Birthday Countdown */}
                                <div className="cq-tool-result flex items-center justify-between relative overflow-hidden">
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
                                        <p className="text-sm text-cq-text-muted font-medium">
                                            Until you turn{" "}
                                            {ageDetails.nextBirthday.yearsOld}
                                        </p>
                                    </div>
                                    <div className="text-brand opacity-20 relative z-10">
                                        <Clock className="w-16 h-16 md:w-20 md:h-20" />
                                    </div>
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
                                            className="cq-tool-tile text-center"
                                        >
                                            <div className="text-lg md:text-xl font-black text-cq-text mb-1">
                                                {stat.value.toLocaleString()}
                                            </div>
                                            <div className="text-[10px] font-black text-cq-text-muted uppercase tracking-widest leading-none">
                                                {stat.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="h-64 flex flex-col items-center justify-center text-cq-text-muted italic">
                                <CalendarClock className="w-12 h-12 mb-4 opacity-20 text-brand" />
                                <p className="font-medium text-cq-text-muted">
                                    Provide your birth date to unlock your
                                    profile.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Informational Footer */}
                    <div className="bg-slate-50 rounded-cq-lg p-6 border border-slate-100">
                        <h3 className="font-bold text-cq-text mb-2 text-sm">
                            How we calculate age
                        </h3>
                        <p className="text-xs text-cq-text-muted leading-relaxed font-medium">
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
