const form = document.getElementById('eventForm');
const eventList = document.getElementById('eventList');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const eventName = document.getElementById('eventName').value;
  const clientName = document.getElementById('clientName').value;
  const mobile = document.getElementById('mobile').value;
  const location = document.getElementById('location').value;
  const eventDate = document.getElementById('eventDate').value;
  const eventTime = document.getElementById('eventTime').value;
  const advancePaid = document.getElementById('advancePaid').value || 0;
  const notes = document.getElementById('notes').value;
  const eventImage = document.getElementById('eventImage').files[0];

  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
  const calendarLink = generateGoogleCalendarLink(eventName, location, eventDate, eventTime, notes);

  const reader = new FileReader();
  reader.onload = function() {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <h3>${eventName}</h3>
      <p><strong>Client:</strong> ${clientName}</p>
      <p><strong>Mobile:</strong> ${mobile}</p>
      <p><strong>Location:</strong> <a href="${mapLink}" target="_blank">${location}</a></p>
      <p><strong>Date & Time:</strong> ${eventDate} ${eventTime}</p>
      <p><strong>Advance Paid:</strong> ₹${advancePaid}</p>
      <p><strong>Notes:</strong> ${notes}</p>
      ${eventImage ? `<img src="${reader.result}" alt="Event Image">` : ''}
      <p><a href="${calendarLink}" target="_blank">Add to Google Calendar</a></p>
    `;
    eventList.appendChild(card);
    form.reset();
  };

  if (eventImage) {
    reader.readAsDataURL(eventImage);
  } else {
    reader.onload();
  }
});

// Function to generate Google Calendar link
function generateGoogleCalendarLink(name, location, date, time, notes) {
  const startDateTime = new Date(`${date}T${time}`);
  const endDateTime = new Date(startDateTime.getTime() + 2*60*60*1000); // default 2 hours
  const start = startDateTime.toISOString().replace(/-|:|\.\d+/g, '');
  const end = endDateTime.toISOString().replace(/-|:|\.\d+/g, '');
  const link = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(name)}&dates=${start}/${end}&details=${encodeURIComponent(notes)}&location=${encodeURIComponent(location)}&sf=true&output=xml`;
  return link;
}
