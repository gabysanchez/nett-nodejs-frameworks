import { events, type Event } from "../events";

export type EventInput = Pick<Event, "title" | "date" | "capacity">;

let nextEventId = events.reduce((maxId, event) => Math.max(maxId, event.id), 0) + 1;

export function listEvents(ids: readonly number[] = []) {
  return ids.length === 0 ? events : events.filter((event) => ids.includes(event.id));
}

export function getEventById(id: number) {
  return events.find((event) => event.id === id);
}

export function createEvent(input: EventInput) {
  const event: Event = {
    id: nextEventId++,
    title: input.title,
    date: input.date,
    capacity: input.capacity,
    availableSeats: input.capacity,
  };
  events.push(event);
  return event;
}

export function updateEvent(id: number, input: EventInput) {
  const event = getEventById(id);
  if (!event) return { status: "notFound" } as const;

  const reservedSeats = event.capacity - event.availableSeats;
  if (input.capacity < reservedSeats) return { status: "capacityConflict" } as const;

  event.title = input.title;
  event.date = input.date;
  event.capacity = input.capacity;
  event.availableSeats = input.capacity - reservedSeats;
  return { status: "updated", event } as const;
}

export function deleteEvent(id: number) {
  const index = events.findIndex((event) => event.id === id);
  if (index === -1) return false;

  events.splice(index, 1);
  return true;
}
