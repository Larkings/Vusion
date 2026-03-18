export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  initials: string;
  accentColor?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "wade",
    name: "WADE",
    role: "DJ & Producer",
    quote:
      "Playing back-to-back sets at ADE, Tomorrowland, EDC — you need gear that performs as hard as you do. The Vusion LIVE keeps me locked into my mix while still feeling the crowd. Nothing I've tried comes close.",
    initials: "W",
  },
  {
    id: "mink-peterson",
    name: "Mink Peterson",
    role: "Co-Founder, Vusion Audio",
    quote:
      "I built Vusion because I watched too many colleagues walk off stage with permanent ringing ears. After years in production, I'd had enough. Every product we ship is an answer to a problem I lived through personally.",
    initials: "MP",
  },
  {
    id: "johnny-kelvin",
    name: "Johnny Kelvin",
    role: "Co-Founder & DJ, Vusion Audio",
    quote:
      "The HELYES changed my relationship with the booth entirely. I can hear the crowd, hear my mix, and know my hearing is protected — all at once. That's not a product improvement. That's a paradigm shift.",
    initials: "JK",
  },
];
