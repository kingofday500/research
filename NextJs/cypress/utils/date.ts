export function convertPersianDigits(str: string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/[۰-۹]/g, (match: string) =>
    persianDigits.indexOf(match).toString()
  );
}

export function shamsiToTimestamp(shamsiDate: string): number {
  // Convert Persian digits to Western digits
  shamsiDate = convertPersianDigits(shamsiDate);

  // Function to convert Shamsi date to Gregorian (same as you already have)
  function shamsiToGregorian(year: number, month: number, day: number): Date {
    const jd = 1948440.5 + 365.25 * (year - 1) + 30.6 * (month - 1) + day;
    const z = jd + 0.5;
    const a = Math.floor(z);
    const b = a + 1524;
    const c = Math.floor((b - 122.1) / 365.25);
    const d = Math.floor(365.25 * c);
    const e = Math.floor((b - d) / 30.6);
    const dayOfMonth = b - d - Math.floor(30.6 * e);
    const monthOfYear = e - 1;
    const yearOfGregorian = c - 4716;

    return new Date(yearOfGregorian, monthOfYear, dayOfMonth);
  }

  const [year, month, day] = shamsiDate
    .split('/')
    .map((num: string) => parseInt(num, 10));
  const gregorianDate = shamsiToGregorian(year, month, day);

  return gregorianDate.getTime();
}
export function subtractDateForTest({
  startDate,
  offset,
  type,
}: {
  startDate: Date;
  offset: number;
  type: 'month' | 'year';
}): Date {
  const date = new Date(startDate);
  if (type === 'month') {
    date.setMonth(date.getMonth() - offset);
  } else if (type === 'year') {
    date.setFullYear(date.getFullYear() - offset);
  }
  return date;
}

export function isSameDay(d1: Date, d2: Date): boolean {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

export function normalizeToMidnight(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
