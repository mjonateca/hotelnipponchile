export type EventRoom = {
  name: string;
  image: string;
  surface?: string;
  maxCapacity: number;
  bestFor: string;
  capacities: Record<string, string>;
};

export const eventRooms: EventRoom[] = [
  {
    name: "Salon Emperador",
    image: "/images/hotel-nippon/salon-emperador.webp",
    surface: "113 m2",
    maxCapacity: 130,
    bestFor: "Seminarios, banquetes y presentaciones",
    capacities: { Auditorio: "100", "Sala de clases": "60", "Montaje en U": "36", Banquete: "70", Cocktail: "130" },
  },
  {
    name: "Salon Fujiyama",
    image: "/images/hotel-nippon/salon-fujiyama.webp",
    surface: "78 m2",
    maxCapacity: 80,
    bestFor: "Capacitaciones y reuniones corporativas",
    capacities: { Auditorio: "80", "Sala de clases": "40", "Montaje en U": "30", Banquete: "40", Cocktail: "80" },
  },
  {
    name: "Salon Osaka",
    image: "/images/hotel-nippon/salon-osaka.webp",
    surface: "40 m2",
    maxCapacity: 80,
    bestFor: "Reuniones medianas y cocktails",
    capacities: { Auditorio: "40", "Sala de clases": "24", "Montaje en U": "21", Banquete: "56", Cocktail: "80" },
  },
  {
    name: "Salon Otome",
    image: "/images/hotel-nippon/salon-otome.webp",
    surface: "39 m2",
    maxCapacity: 39,
    bestFor: "Reuniones privadas y formatos ejecutivos",
    capacities: { Auditorio: "39", "Sala de clases": "20", "Montaje en U": "16", Banquete: "20", Cocktail: "25" },
  },
  {
    name: "Salon Tokyo",
    image: "/images/hotel-nippon/salon-tokyo.webp",
    surface: "48 m2",
    maxCapacity: 42,
    bestFor: "Eventos y reuniones flexibles",
    capacities: { Auditorio: "42", "Sala de clases": "24", "Montaje en U": "20", Banquete: "24", Cocktail: "40" },
  },
  {
    name: "Salon Gran Emperador",
    image: "/images/hotel-nippon/salon-gran-emperador.webp",
    surface: "227 m2",
    maxCapacity: 320,
    bestFor: "Eventos de amplia audiencia",
    capacities: { Auditorio: "250", "Sala de clases": "100", "Montaje en U": "50", Banquete: "230", Cocktail: "320" },
  },
  {
    name: "Salon Azami",
    image: "/images/hotel-nippon/salon-azami.webp",
    surface: "14 m2",
    maxCapacity: 10,
    bestFor: "Reuniones exclusivas",
    capacities: { "Mesa imperial": "10" },
  },
];
