export interface DateRange {
  from?: Date;
  to?: Date;
}

export function getPeriodFilter(monthParam?: string, yearParam?: string): {
  selectedMonth: string;
  selectedYear: string;
  range?: DateRange;
  monthOnlyIndex?: number;
} {
  const now = new Date();
  const currentYear = now.getUTCFullYear();
  const currentMonth = now.getUTCMonth() + 1;

  const yearIsAll = yearParam === "all";
  const monthIsAll = monthParam === "all";

  const parsedYear = Number(yearParam);
  const year = !yearIsAll && Number.isInteger(parsedYear) && parsedYear >= 2000
    ? parsedYear
    : yearIsAll
      ? undefined
      : currentYear;

  const parsedMonth = Number(monthParam);
  const month = !monthIsAll && parsedMonth >= 1 && parsedMonth <= 12
    ? parsedMonth
    : monthIsAll
      ? undefined
      : currentMonth;

  const selectedMonth = month ? String(month).padStart(2, "0") : "all";
  const selectedYear = year ? String(year) : "all";

  if (year && month) {
    return {
      selectedMonth,
      selectedYear,
      range: {
        from: new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0)),
        to: new Date(Date.UTC(year, month, 1, 0, 0, 0, 0)),
      },
    };
  }

  if (year && !month) {
    return {
      selectedMonth,
      selectedYear,
      range: {
        from: new Date(Date.UTC(year, 0, 1, 0, 0, 0, 0)),
        to: new Date(Date.UTC(year + 1, 0, 1, 0, 0, 0, 0)),
      },
    };
  }

  if (!year && month) {
    return {
      selectedMonth,
      selectedYear,
      monthOnlyIndex: month - 1,
    };
  }

  return { selectedMonth, selectedYear };
}