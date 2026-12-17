// Builds an .ics file as a data link, so "Add to calendar" works with Apple,
// Google and Outlook calendars without a server. Times are Pacific.

type CalendarEvent = {
  title: string;
  date: string; // "2027-01-01"
  start: string; // "18:00"
  end: string; // "20:00"
  venue: string;
  address: string;
  url: string;
};

const stamp = (date: string, time: string) => date.replaceAll("-", "") + "T" + time.replace(":", "") + "00";
const esc = (s: string) => s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");

export function icsText(e: CalendarEvent): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Center for Black Excellence//CBE Hub//EN",
    "BEGIN:VEVENT",
    `UID:${e.url}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART;TZID=America/Los_Angeles:${stamp(e.date, e.start)}`,
    `DTEND;TZID=America/Los_Angeles:${stamp(e.date, e.end)}`,
    `SUMMARY:${esc(e.title)}`,
    `LOCATION:${esc(`${e.venue}, ${e.address}`)}`,
    `URL:${e.url}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function icsHref(e: CalendarEvent): string {
  return "data:text/calendar;charset=utf-8," + encodeURIComponent(icsText(e));
}
