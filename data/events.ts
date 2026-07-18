export type EventItem = {
  catalogueCode: string;
  date: string;
  name: string;
  venue: string;
  city: string;
  country: string;
  time: string;
  ticketLink?: string;
  status: "announced" | "sold-out" | "past" | "private";
  poster?: string;
  description?: string;
};

export const events: EventItem[] = [
  {
    catalogueCode: "PDO-LIV-031",
    date: "2026-09-12",
    name: "Johannesburg Listening Room",
    venue: "Listening Room Johannesburg",
    city: "Johannesburg",
    country: "South Africa",
    time: "20:00",
    status: "announced",
    ticketLink: "https://example.com",
    poster: "/images/gallery-wide.jpg",
    description: "An intimate performance entry for layout and calendar testing."
  },
  {
    catalogueCode: "PDO-LIV-030",
    date: "2026-05-03",
    name: "Archive Session",
    venue: "Archive Studio",
    city: "Pretoria",
    country: "South Africa",
    time: "19:30",
    status: "past"
  }
];
