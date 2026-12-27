// Appointment times are shown in Sri Lanka time, whatever the visitor's device is set to.
export const TIME_ZONE = "Asia/Colombo";

export function formatDateTime(value: string | Date) {
  return new Date(value).toLocaleString("en-GB", {
    timeZone: TIME_ZONE,
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatTime(value: string | Date) {
  return new Date(value).toLocaleTimeString("en-GB", { timeZone: TIME_ZONE, hour: "2-digit", minute: "2-digit" });
}

const googleDate = (value: string | Date) => new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

// "Add to my Google Calendar" link for the customer's own calendar
export function googleCalendarLink(a: { subject: string; reference: string; startAt: string; endAt: string; mode?: string }) {
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: `Denula: ${a.subject}`,
    dates: `${googleDate(a.startAt)}/${googleDate(a.endAt)}`,
    details: `Appointment with Denula International.\nReference: ${a.reference}`,
    location: a.mode == "IN_PERSON" || !a.mode ? "Denula International, 147/B Welivita, Kaduwela" : "",
    ctz: TIME_ZONE,
  });
  return `https://calendar.google.com/calendar/render?${query}`;
}

// Next open days (Monday - Saturday) as YYYY-MM-DD in Sri Lanka time
export function upcomingDays(count = 30) {
  const days: { value: string; day: string; date: string; month: string }[] = [];
  const cursor = new Date();
  while (days.length < count) {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" }).formatToParts(cursor);
    const get = (type: string) => parts.find((p) => p.type == type)!.value;
    if (get("weekday") != "Sun") {
      days.push({
        value: `${get("year")}-${get("month")}-${get("day")}`,
        day: get("weekday"),
        date: String(Number(get("day"))),
        month: cursor.toLocaleDateString("en-GB", { timeZone: TIME_ZONE, month: "short" }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

// Free start times from the backend. Throws when they can't be loaded - never
// guess, or visitors would pick times that are already taken.
export async function fetchSlots(division: string, day: string): Promise<string[]> {
  const response = await fetch(`/api/appointments/slots?division=${division}&date=${day}`);
  const body = await response.json().catch(() => null);
  if (!response.ok || !Array.isArray(body?.data?.slots)) {
    throw new Error("We couldn't load the free times. Please try again.");
  }
  return body.data.slots;
}

// What customers see for each appointment status
export const APPOINTMENT_STATUS: Record<string, string> = {
  REQUESTED: "Pending",
  CONFIRMED: "Approved",
  REJECTED: "Rejected",
  CANCELLED: "Cancelled",
  COMPLETED: "Completed",
  NO_SHOW: "Missed",
};
