/**
 * Calendar and Sharing utilities for TURFZONE
 */

export const generateGoogleCalendarUrl = (booking, turf) => {
  if (!booking) return '#';
  const startDateTime = new Date(`${booking.date}T${booking.startTime}:00`).toISOString().replace(/-|:|\.\d\d\d/g, '');
  const endDateTime = new Date(`${booking.date}T${booking.endTime}:00`).toISOString().replace(/-|:|\.\d\d\d/g, '');
  
  const title = encodeURIComponent(`${booking.sportType === 'cricket' ? '🏏 Cricket' : '⚽ Football'} Match @ TURFZONE Arena`);
  const details = encodeURIComponent(`Booking Ref: ${booking.confirmationCode}\nGround: ${turf?.name || 'TURFZONE'}\nSport: ${booking.sportType.toUpperCase()}\nSlot: ${booking.slotId}\nCustomer: ${booking.customerName}\n\nVenue Rules: Please arrive 10 mins early with flat turf shoes/rubber studs.`);
  const location = encodeURIComponent(turf?.location || 'TURFZONE Sports Arena, Outer Ring Road');

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDateTime}/${endDateTime}&details=${details}&location=${location}`;
};

export const downloadIcsFile = (booking, turf) => {
  if (!booking) return;
  const startStr = `${booking.date.replace(/-/g, '')}T${booking.startTime.replace(':', '')}00`;
  const endStr = `${booking.date.replace(/-/g, '')}T${booking.endTime.replace(':', '')}00`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TURFZONE//Booking Calendar//EN',
    'BEGIN:VEVENT',
    `UID:${booking.confirmationCode}@turfzone.com`,
    `DTSTAMP:${new Date().toISOString().replace(/-|:|\.\d\d\d/g, '')}`,
    `DTSTART:${startStr}`,
    `DTEND:${endStr}`,
    `SUMMARY:${booking.sportType === 'cricket' ? '🏏 Cricket' : '⚽ Football'} Match @ TURFZONE`,
    `DESCRIPTION:Confirmation Code: ${booking.confirmationCode}\\nSlot: ${booking.slotId}\\nSport: ${booking.sportType}\\nContact: ${turf?.contactPhone || ''}`,
    `LOCATION:${turf?.location || 'TURFZONE Arena'}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `TURFZONE-${booking.confirmationCode}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

export const generateWhatsAppShareLink = (booking, turf) => {
  if (!booking) return '#';
  const text = encodeURIComponent(
    `🔥 *Match Alert @ TURFZONE Arena!*\n\n` +
    `🏆 *Sport:* ${booking.sportType.toUpperCase()}\n` +
    `📅 *Date:* ${booking.date}\n` +
    `⏰ *Slot:* ${booking.slotId}\n` +
    `🎟️ *Booking ID:* ${booking.confirmationCode}\n` +
    `📍 *Venue:* ${turf?.name || 'TURFZONE'} (${turf?.location || 'Arena Complex'})\n\n` +
    `See you on the pitch! Arrive 10 mins early with turf shoes.`
  );
  return `https://wa.me/?text=${text}`;
};
