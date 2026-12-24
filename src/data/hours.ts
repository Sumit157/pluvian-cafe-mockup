import { site } from './site';
export const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export function cafeTime(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find(part => part.type === type)?.value ?? '';
  return { day: days.indexOf(get('weekday')), minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}
const asMinutes = (time: string) => { const [h,m] = time.split(':').map(Number); return h*60+m; };
export function formatHour(time: string) {
  const [h,m] = time.split(':').map(Number);
  return `${h % 12 || 12}${m ? ':'+String(m).padStart(2,'0') : ''} ${h >= 12 ? 'PM' : 'AM'}`;
}
export function getOpeningStatus(date = new Date()) {
  const { day, minutes } = cafeTime(date);
  const schedule = site.openingHours;
  const today = schedule?.[day];
  if (!schedule) return { open: false, day, label: 'Check opening hours' };
  if (!today) return { open: false, day, label: 'Closed today' };
  const open = minutes >= asMinutes(today.opens) && minutes < asMinutes(today.closes);
  return { open, day, label: open ? `Open now · Closes ${formatHour(today.closes)}` : minutes < asMinutes(today.opens) ? `Closed · Opens ${formatHour(today.opens)}` : 'Closed for today' };
}
