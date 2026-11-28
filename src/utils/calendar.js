// Helper utilities for Google Calendar links and downloadable .ics calendar files

function formatIcsDate(isoLocal) {
  // Expected format: YYYY-MM-DDTHH:mm
  return isoLocal.replace(/[-:]/g, '') + '00';
}

export function getGoogleCalendarUrl({ title, startIso, endIso, location, description }) {
  const start = formatIcsDate(startIso);
  const end = formatIcsDate(endIso);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details: description,
    location: location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile({ title, startIso, endIso, location, description, filename }) {
  const start = formatIcsDate(startIso);
  const end = formatIcsDate(endIso);
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Veena & Gopal Wedding//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `DTSTART;TZID=Asia/Kolkata:${start}`,
    `DTEND;TZID=Asia/Kolkata:${end}`,
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description.replace(/\n/g, '\\n')}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename || 'veena-gopal-event'}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
