const ymd = (iso, plusDays = 0) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + plusDays);
  return d.toISOString().slice(0, 10).replace(/-/g, '');
};

// Builds a Google Calendar "add event" link (all-day event).
export const calendarUrl = (event) =>
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(event.name)}` +
  `&dates=${ymd(event.isoDate)}/${ymd(event.isoDate, 1)}` +
  `&location=${encodeURIComponent(event.venue)}` +
  `&details=${encodeURIComponent(`Organisé par ${event.host}`)}`;
