"use client";

import {
    ArrowLeft,
    BookOpen,
    PlusCircle,
    RefreshCw,
    Trash2,
} from "@/components/content-icons";
import Link from "next/link";
import { useMemo, useState } from "react";

type GradeScale = "4.0" | "4.33" | "percentage";

interface Course {
    id: string;
    name: string;
    grade: string;
    credits: string;
}

const LETTER_TO_4_0: Record<string, number> = {
    "A+": 4.0,
    A: 4.0,
    "A-": 3.7,
    "B+": 3.3,
    B: 3.0,
    "B-": 2.7,
    "C+": 2.3,
    C: 2.0,
    "C-": 1.7,
    "D+": 1.3,
    D: 1.0,
    "D-": 0.7,
    F: 0.0,
};

const LETTER_TO_4_33: Record<string, number> = {
    "A+": 4.33,
    A: 4.0,
    "A-": 3.67,
    "B+": 3.33,
    B: 3.0,
    "B-": 2.67,
    "C+": 2.33,
    C: 2.0,
    "C-": 1.67,
    "D+": 1.33,
    D: 1.0,
    "D-": 0.67,
    F: 0.0,
};

const LETTER_GRADES = [
    "A+",
    "A",
    "A-",
    "B+",
    "B",
    "B-",
    "C+",
    "C",
    "C-",
    "D+",
    "D",
    "D-",
    "F",
];

let courseId = 0;
const newCourse = (name = "", grade = "A", credits = "3"): Course => ({
    id: String(++courseId),
    name,
    grade,
    credits,
});

function getGpaColor(gpa: number, max: number) {
    const ratio = gpa / max;
    if (ratio >= 0.9) return "text-green-500";
    if (ratio >= 0.75) return "text-brand";
    if (ratio >= 0.6) return "text-yellow-500";
    return "text-red-500";
}

function getGpaLabel(gpa: number, max: number) {
    const ratio = gpa / max;
    if (ratio >= 0.97) return "Summa Cum Laude";
    if (ratio >= 0.93) return "Magna Cum Laude";
    if (ratio >= 0.87) return "Cum Laude";
    if (ratio >= 0.75) return "Good Standing";
    if (ratio >= 0.6) return "Satisfactory";
    return "Needs Improvement";
}

export function GpaCalculator() {
    const [courses, setCourses] = useState<Course[]>([
        newCourse("Calculus I", "A", "4"),
        newCourse("English Composition", "B+", "3"),
        newCourse("Introduction to CS", "A-", "3"),
        newCourse("Physics I", "B", "4"),
    ]);
    const [scale, setScale] = useState<GradeScale>("4.0");

    const maxGpa = scale === "4.0" ? 4.0 : scale === "4.33" ? 4.33 : 100;

    const result = useMemo(() => {
        let totalPoints = 0;
        let totalCredits = 0;

        for (const c of courses) {
            const credits = parseFloat(c.credits) || 0;
            let points = 0;

            if (scale === "percentage") {
                points = parseFloat(c.grade) || 0;
            } else {
                const map = scale === "4.0" ? LETTER_TO_4_0 : LETTER_TO_4_33;
                points = map[c.grade] ?? 0;
            }

            totalPoints += points * credits;
            totalCredits += credits;
        }

        const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
        return { gpa, totalCredits };
    }, [courses, scale]);

    const addCourse = () => setCourses((prev) => [...prev, newCourse()]);

    const removeCourse = (id: string) =>
        setCourses((prev) => prev.filter((c) => c.id !== id));

    const updateCourse = (id: string, field: keyof Course, value: string) =>
        setCourses((prev) =>
            prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
        );

    const handleReset = () => {
        setCourses([
            newCourse("Calculus I", "A", "4"),
            newCourse("English Composition", "B+", "3"),
            newCourse("Introduction to CS", "A-", "3"),
            newCourse("Physics I", "B", "4"),
        ]);
        setScale("4.0");
    };

    const gpaDisplay = result.gpa.toFixed(2);
    const gpaColor = getGpaColor(result.gpa, maxGpa);
    const gpaLabel = getGpaLabel(result.gpa, maxGpa);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-10 text-center md:text-left">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-brand mb-4 print:hidden"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d141b] dark:text-white mb-3">
                            Credit-Weighted GPA Calculator
                        </h1>
                        <p className="text-[#4c739a] dark:text-slate-400 max-w-2xl">
                            Calculate your weighted GPA from multiple courses
                            with support for 4.0, 4.33, and percentage scales.
                        </p>
                    </div>
                    <button
                        onClick={handleReset}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-500 hover:text-brand border border-slate-200 dark:border-slate-700 rounded-lg hover:border-brand transition-all print:hidden"
                    >
                        <RefreshCw className="w-4 h-4" /> Reset
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Courses Panel */}
                <div className="lg:col-span-7 space-y-5">
                    {/* Scale Toggle */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-4">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                            Grade Scale
                        </p>
                        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                            {(
                                ["4.0", "4.33", "percentage"] as GradeScale[]
                            ).map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setScale(s)}
                                    className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${
                                        scale === s
                                            ? "bg-white dark:bg-slate-700 text-brand shadow-sm"
                                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                                    }`}
                                >
                                    {s === "percentage"
                                        ? "Percentage"
                                        : `${s} Scale`}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Course List */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 overflow-hidden">
                        <div className="grid grid-cols-12 gap-2 px-5 py-3 bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
                            <div className="col-span-5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                                Course Name
                            </div>
                            <div className="col-span-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                                Grade
                            </div>
                            <div className="col-span-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
                                Credits
                            </div>
                            <div className="col-span-1"></div>
                        </div>
                        <div className="divide-y divide-slate-50 dark:divide-slate-800">
                            {courses.map((course) => (
                                <div
                                    key={course.id}
                                    className="grid grid-cols-12 gap-2 px-5 py-3 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                                >
                                    <div className="col-span-5">
                                        <input
                                            type="text"
                                            value={course.name}
                                            onChange={(e) =>
                                                updateCourse(
                                                    course.id,
                                                    "name",
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full bg-transparent text-sm font-medium text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-brand rounded px-2 py-1"
                                            placeholder="Course name..."
                                        />
                                    </div>
                                    <div className="col-span-3">
                                        {scale === "percentage" ? (
                                            <input
                                                type="number"
                                                value={course.grade}
                                                onChange={(e) =>
                                                    updateCourse(
                                                        course.id,
                                                        "grade",
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-900 dark:text-white rounded-lg px-2 py-1.5 outline-none focus:ring-2 focus:ring-brand"
                                                min="0"
                                                max="100"
                                                placeholder="85"
                                            />
                                        ) : (
                                            <select
                                                value={course.grade}
                                                onChange={(e) =>
                                                    updateCourse(
                                                        course.id,
                                                        "grade",
                                                        e.target.value,
                                                    )
                                                }
                                                className="w-full bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-900 dark:text-white rounded-lg px-2 py-1.5 outline-none focus:ring-2 focus:ring-brand cursor-pointer"
                                            >
                                                {LETTER_GRADES.map((g) => (
                                                    <option key={g} value={g}>
                                                        {g}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    </div>
                                    <div className="col-span-3">
                                        <input
                                            type="number"
                                            value={course.credits}
                                            onChange={(e) =>
                                                updateCourse(
                                                    course.id,
                                                    "credits",
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-900 dark:text-white rounded-lg px-2 py-1.5 outline-none focus:ring-2 focus:ring-brand"
                                            min="0"
                                            placeholder="3"
                                        />
                                    </div>
                                    <div className="col-span-1 flex justify-center">
                                        <button
                                            onClick={() =>
                                                removeCourse(course.id)
                                            }
                                            className="text-slate-300 hover:text-red-500 dark:text-slate-600 dark:hover:text-red-400 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-700">
                            <button
                                onClick={addCourse}
                                className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:opacity-80 transition-opacity"
                            >
                                <PlusCircle className="w-4 h-4" /> Add Course
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="lg:col-span-5 space-y-5">
                    {/* GPA Score */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-brand/10 p-8 text-center">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                            Your Cumulative GPA
                        </p>
                        <p className={`text-7xl font-black mb-2 ${gpaColor}`}>
                            {gpaDisplay}
                        </p>
                        <p className="text-slate-400 text-sm mb-4">
                            out of {maxGpa.toFixed(2)}
                        </p>
                        <span
                            className={`inline-block px-4  py-1.5 rounded-full text-sm font-bold uppercase tracking-wide ${gpaColor.replace("text-", "bg-").replace("500", "100")} ${gpaColor} dark:bg-opacity-20`}
                        >
                            {gpaLabel}
                        </span>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-brand/10 p-5 shadow-sm">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                Total Credits
                            </p>
                            <p className="text-3xl font-black text-slate-900 dark:text-white">
                                {result.totalCredits}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-brand/10 p-5 shadow-sm">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                                Courses
                            </p>
                            <p className="text-3xl font-black text-slate-900 dark:text-white">
                                {courses.length}
                            </p>
                        </div>
                    </div>

                    {/* Honor Roll Reference */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-brand/10 p-6 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <BookOpen className="w-4 h-4" /> Latin Honors
                            Reference
                        </h3>
                        <div className="space-y-2 text-sm">
                            {[
                                { label: "Summa Cum Laude", range: "≥ 3.9" },
                                { label: "Magna Cum Laude", range: "≥ 3.7" },
                                { label: "Cum Laude", range: "≥ 3.5" },
                                {
                                    label: "Dean's List",
                                    range: "≥ 3.5 (varies)",
                                },
                            ].map((h) => (
                                <div
                                    key={h.label}
                                    className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800 last:border-0"
                                >
                                    <span className="font-bold text-slate-700 dark:text-slate-200">
                                        {h.label}
                                    </span>
                                    <span className="text-slate-400 font-mono">
                                        {h.range}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
