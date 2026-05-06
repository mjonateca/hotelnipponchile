export type GalleryItem = {
  title: string;
  image: string;
  alt: string;
  area: "hotel" | "habitaciones" | "restaurantes" | "eventos";
};

export const gallery: GalleryItem[] = [
  { title: "Fachada", image: "/images/hotel-nippon/fachada-hotel-nippon.webp", alt: "Fachada real de Hotel Nippon en Santiago", area: "hotel" },
  { title: "Lobby", image: "/images/hotel-nippon/lobby-hotel-nippon.webp", alt: "Lobby de Hotel Nippon", area: "hotel" },
  { title: "Jardin", image: "/images/hotel-nippon/jardin-hotel-nippon.webp", alt: "Jardin interior de Hotel Nippon", area: "hotel" },
  { title: "Habitacion doble", image: "/images/hotel-nippon/habitacion-doble.webp", alt: "Habitacion doble de Hotel Nippon", area: "habitaciones" },
  { title: "Restaurant Japon", image: "/images/hotel-nippon/restaurant-japon.webp", alt: "Restaurant Japon tradicional en Hotel Nippon", area: "restaurantes" },
  { title: "Salon Emperador", image: "/images/hotel-nippon/salon-emperador.webp", alt: "Salon Emperador del centro de eventos", area: "eventos" },
  { title: "Salon Gran Emperador", image: "/images/hotel-nippon/salon-gran-emperador.webp", alt: "Salon Gran Emperador preparado para eventos", area: "eventos" },
  { title: "Coffee break", image: "/images/hotel-nippon/coffee-break.webp", alt: "Servicio de coffee break del hotel", area: "restaurantes" },
];
