export const getDaysInterval = (range: Date[]): Date[] => {
    const [rangeStart, rangeEnd] = range;
  
    if (rangeStart.toDateString() === rangeEnd.toDateString()) return range;
  
    return Array.from(
      { length: Math.ceil((rangeEnd.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24)) + 1 },
      (_, i) => {
        const date = new Date(rangeStart);
        date.setDate(date.getDate() + i);
        return date;
      }
    ).map((date, index, arr) => {
      if (index === 0) date.setHours(rangeStart.getHours());
      if (index === arr.length - 1) date.setHours(rangeEnd.getHours());
      return date;
    });
  };
  