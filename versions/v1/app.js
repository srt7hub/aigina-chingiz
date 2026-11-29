// Параметры календаря и контакта. При изменении даты обновите также тексты index.html.
const invitation = {
  year: 2027,
  month: 2,
  day: 7,
  telegram: 'Aigina_arr',
};

const calendar = document.querySelector('.calendar-days');
const firstDay = (new Date(invitation.year, invitation.month - 1, 1).getDay() + 6) % 7;
const days = new Date(invitation.year, invitation.month, 0).getDate();
for (let i = 0; i < firstDay; i++) {
  const empty = document.createElement('span');
  empty.setAttribute('aria-hidden', 'true');
  calendar.append(empty);
}
for (let day = 1; day <= days; day++) {
  const cell = document.createElement('span');
  cell.textContent = day;
  if (day === invitation.day) {
    cell.className = 'selected';
    cell.setAttribute('aria-label', `${day} февраля — наш никах`);
  }
  calendar.append(cell);
}

const telegramLink = document.querySelector('#telegram-link');
if (invitation.telegram) {
  telegramLink.href = `https://t.me/${invitation.telegram}`;
  telegramLink.hidden = false;
  document.querySelector('#telegram-pending').hidden = true;
}

document.querySelector('#calendar-download').addEventListener('click', () => {
  const date = `${invitation.year}${String(invitation.month).padStart(2, '0')}${String(invitation.day).padStart(2, '0')}`;
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Aigina Chingiz//Nikah//RU', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT', `UID:nikah-${date}@aigina-chingiz`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}`,
    `DTSTART:${date}T090000Z`, `DTEND:${date}T180000Z`,
    'SUMMARY:Никах Айгины и Чингиза',
    'LOCATION:Мечеть «Расулия»\\, д. Даутово\\, ул. 70 лет Победы\\, 23',
    'DESCRIPTION:14:00 — никах в мечети «Расулия».\\n16:30 — сбор гостей в Доме Башкирской Кухни\\, х. Айгырбаткан\\, Центральная\\, 40.\\n17:00 — начало торжества.\\n23:00 — завершение. Время местное (UTC+5).',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].map(foldCalendarLine).join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Айгина-и-Чингиз.ics';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

// RFC 5545: перенос длинных строк с учётом UTF-8, чтобы календарь читался на iPhone.
function foldCalendarLine(line) {
  const encoder = new TextEncoder();
  let result = '', length = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (length + bytes > 75) { result += '\r\n '; length = 1; }
    result += char;
    length += bytes;
  }
  return result;
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
