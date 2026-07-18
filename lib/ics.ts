import type { EventItem } from "@/data/events";

export function eventToICS(event: EventItem) {
  const stamp = event.date.replaceAll("-", "");
  const uid = `${event.catalogueCode}@pdoto.official`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PdotO//Official Website//EN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${stamp}T000000Z`,
    `DTSTART:${stamp}T${event.time.replace(":", "")}00`,
    `SUMMARY:${event.name}`,
    `LOCATION:${event.venue}, ${event.city}, ${event.country}`,
    `DESCRIPTION:${event.description || "PdotO live performance"}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
}
