export const getLastFiveYears = (): number[] => {
    const currentYear = new Date().getFullYear();

    return Array.from(
        { length: 5 },
        (_, index) => currentYear - index
    );
};