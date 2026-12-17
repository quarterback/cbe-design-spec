// Dates and times in AP style: Jan. 1, 2027; 6 p.m.; 10 a.m. to noon.

const MONTHS = ["Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** "Jan. 1, 2027" from "2027-01-01" or a full ISO time. */
export function formatApDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** "Friday, Jan. 1, 2027" */
export function formatApDay(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  const day = DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${day}, ${formatApDate(iso)}`;
}

/** "6 p.m.", "10:30 a.m.", "noon", "midnight" from "18:00" or "10:30". */
export function formatApTime(hhmm: string): string {
  const [h, min] = hhmm.split(":").map(Number);
  if (min === 0 && h === 12) return "noon";
  if (min === 0 && h === 0) return "midnight";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${min ? ":" + String(min).padStart(2, "0") : ""} ${h < 12 ? "a.m." : "p.m."}`;
}

/** "6 to 8 p.m." or "10 a.m. to noon" */
export function formatApTimeRange(start: string, end: string): string {
  const a = formatApTime(start);
  const b = formatApTime(end);
  const sameHalf = a.slice(-4) === b.slice(-4) && /[ap]\.m\.$/.test(a) && /[ap]\.m\.$/.test(b);
  return sameHalf ? `${a.replace(/ [ap]\.m\.$/, "")} to ${b}` : `${a} to ${b}`;
}
