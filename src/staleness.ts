/** Kolik celých měsíců uplynulo od data revize (ISO yyyy-mm-dd) do `now`. */
export function monthsSince(isoDate: string, now: Date): number {
  const [year = 0, month = 1, day = 1] = isoDate.split("-").map(Number);
  let months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month);
  if (now.getDate() < day) {
    months -= 1;
  }
  return months;
}

export function isStale(isoDate: string, now: Date, limitMonths: number): boolean {
  return monthsSince(isoDate, now) >= limitMonths;
}
