export interface Event {
  id: number;
  title: string;
  description: string;
  schedule: string;
  image: string;
}

export const events: Event[] = [
  {
    id: 1,
    title: "Muzyka na Żywo",
    description:
      "Piątkowe wieczory w SushiMaster to wyjątkowe połączenie autentycznej kuchni azjatyckiej z muzyką na żywo. Zapraszamy na wieczory pełne niezapomnianych dźwięków i smaków.",
    schedule: "Piątki, 18:00 - 22:00",
    image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 2,
    title: "Niedzielne Popołudnia Jazzowe",
    description:
      "Spędź niedzielne popołudnie w towarzystwie łagodnych dźwięków jazzu i wyjątkowych potraw naszego szefa kuchni. Idealne na rodzinne spotkania.",
    schedule: "Niedziele, 14:00 - 17:00",
    image: "https://images.pexels.com/photos/442540/pexels-photo-442540.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];
