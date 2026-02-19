import {
    addMonths,
    addYears,
    differenceInDays,
    differenceInHours,
    differenceInMinutes,
    differenceInMonths,
    differenceInSeconds,
    differenceInWeeks,
    differenceInYears,
    isBefore,
    setYear,
    startOfDay,
} from "date-fns";

export interface AgeDetails {
    years: number;
    months: number;
    days: number;
    totalMonths: number;
    totalWeeks: number;
    totalDays: number;
    totalHours: number;
    totalMinutes: number;
    totalSeconds: number;
    nextBirthday: {
        date: Date;
        daysRemaining: number;
        monthsRemaining: number;
        yearsOld: number;
    };
}

export function calculateAge(
    birthDate: Date,
    targetDate: Date = new Date(),
): AgeDetails {
    const birth = startOfDay(birthDate);
    const target = startOfDay(targetDate);

    // If target is before birth, return zeros
    if (isBefore(target, birth)) {
        const nextBdayDate = setYear(birth, target.getFullYear());
        const finalNextBday = isBefore(nextBdayDate, target)
            ? addYears(nextBdayDate, 1)
            : nextBdayDate;

        return {
            years: 0,
            months: 0,
            days: 0,
            totalMonths: 0,
            totalWeeks: 0,
            totalDays: 0,
            totalHours: 0,
            totalMinutes: 0,
            totalSeconds: 0,
            nextBirthday: {
                date: finalNextBday,
                daysRemaining: differenceInDays(finalNextBday, target),
                monthsRemaining: differenceInMonths(finalNextBday, target),
                yearsOld: 0,
            },
        };
    }

    const years = differenceInYears(target, birth);
    const tempDateYears = addYears(birth, years);
    const months = differenceInMonths(target, tempDateYears);
    const tempDateMonths = addMonths(tempDateYears, months);
    const days = differenceInDays(target, tempDateMonths);

    const totalMonths = differenceInMonths(target, birth);
    const totalWeeks = differenceInWeeks(target, birth);
    const totalDays = differenceInDays(target, birth);
    const totalHours = differenceInHours(target, birth);
    const totalMinutes = differenceInMinutes(target, birth);
    const totalSeconds = differenceInSeconds(target, birth);

    // Calculate next birthday
    let nextBdayDate = setYear(birth, target.getFullYear());
    if (
        isBefore(nextBdayDate, target) ||
        nextBdayDate.getTime() === target.getTime()
    ) {
        nextBdayDate = addYears(nextBdayDate, 1);
    }

    const daysRemaining = differenceInDays(nextBdayDate, target);
    const monthsRemaining = differenceInMonths(nextBdayDate, target);
    const yearsToContent = differenceInYears(nextBdayDate, birth);

    return {
        years,
        months,
        days,
        totalMonths,
        totalWeeks,
        totalDays,
        totalHours,
        totalMinutes,
        totalSeconds,
        nextBirthday: {
            date: nextBdayDate,
            daysRemaining,
            monthsRemaining,
            yearsOld: yearsToContent,
        },
    };
}

/**
 * Gets the Western zodiac sign for a given birth date.
 */
export function getZodiacSign(date: Date): string {
    const day = date.getDate();
    const month = date.getMonth() + 1;

    if ((month === 1 && day >= 20) || (month === 2 && day <= 18))
        return "Aquarius";
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20))
        return "Pisces";
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19))
        return "Aries";
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20))
        return "Taurus";
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20))
        return "Gemini";
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22))
        return "Cancer";
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "Leo";
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22))
        return "Virgo";
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22))
        return "Libra";
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21))
        return "Scorpio";
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21))
        return "Sagittarius";
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19))
        return "Capricorn";

    return "Unknown";
}
