import { getAvailabilityDay, getAvailableTime, isAvailabilityEvent, getDaysInterval } from '../utils';
import { CalendarAvailability, CalendarEvent, CalendarSlot } from '../types';

export const listAvailable30MinuteSlots = (
  availability: CalendarAvailability,
  events: Array<CalendarEvent>,
  range: [Date, Date],
): Array<CalendarSlot> => {
  const days = getDaysInterval(range);
  const availabilityDay = getAvailabilityDay(availability, days[0]);

  if (!availabilityDay) return [];

  const [availStart, availEnd] = availabilityDay.range;
  const startTime = getAvailableTime(availStart, days[0]);
  const endTime = getAvailableTime(availEnd, days[0]);

  function isSlotAvailableWithBuffer({ _availability, events, slot, bufferM = 30 }: { _availability: CalendarAvailability; events: CalendarEvent[]; slot: CalendarSlot; bufferM?: number; }): boolean {
    const slotStart = slot.start.getTime();
        const slotEnd = slotStart + slot.durationM * 60000;
        const bufferMs = bufferM * 60000;
    
        return events.every(event => {
          if (!isAvailabilityEvent(events, slot.start, new Date(slot.start.getTime() + slot.durationM * 60000))) return true;
    
          const eventStart = new Date(event.start).getTime() - bufferMs;
          const eventEnd = new Date(event.end).getTime() + bufferMs;
    
          return slotEnd <= eventStart || slotStart >= eventEnd;
        });}

  return generateTimeSlots(startTime, endTime, 30)
    .filter(slot => isSlotAvailableWithBuffer({ _availability: availability, events, slot }));	
};

const generateTimeSlots = (start: Date, end: Date, durationM: number): CalendarSlot[] => {
  const slots: CalendarSlot[] = [];
  let currentTime = new Date(start);

  while (currentTime <= new Date(end.getTime() - durationM * 60000)) {
    slots.push({ start: new Date(currentTime), durationM });
    currentTime = new Date(currentTime.getTime() + durationM * 60000);
  }

  return slots;
};
