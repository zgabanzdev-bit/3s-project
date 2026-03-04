import { useState } from 'react';

export const useMonthNavigation = () => {
    const [startIndex, setStartIndex] = useState(new Date().getMonth());

    const handlePrevious = () =>
        setStartIndex((prev) => (prev - 1 + 12) % 12);

    const handleNext = () =>
        setStartIndex((prev) => (prev + 1) % 12);

    const visibleIndexes = Array.from(
        { length: 6 },
        (_, i) => (startIndex + i) % 12
    );

    return {
        startIndex,
        visibleIndexes,
        handlePrevious,
        handleNext,
    };
};
