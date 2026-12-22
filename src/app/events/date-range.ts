interface MonthDay {
  readonly month: number;
  readonly day: number;
}

const toNumber = ({ month, day }: MonthDay): number => month * 100 + day;

export const yearly = (from: MonthDay, to: MonthDay) => {
  const start = toNumber(from);
  const end = toNumber(to);
  return (date: Date): boolean => {
    const current = toNumber({ month: date.getMonth() + 1, day: date.getDate() });
    return start <= end ? current >= start && current <= end : current >= start || current <= end;
  };
};
