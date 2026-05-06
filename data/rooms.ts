export type Room = {
  name: string;
  slug: string;
  image: string;
  capacity: string;
  beds: string;
  size?: string;
  note?: string;
  bookingUrl: string;
  amenities: string[];
};

const bookingBase = "https://www.roomcloud.net/be/se1/hotel.jsp?hotel=10017&lang=es&curr=USD&d=3";

export const rooms: Room[] = [
  {
    name: "Habitacion Doble",
    slug: "habitacion-doble",
    image: "/images/hotel-nippon/habitacion-doble.webp",
    capacity: "Max. 2 personas",
    beds: "1 cama doble",
    size: "21 m2",
    bookingUrl: `${bookingBase}&selected_room_type=49386`,
    amenities: ["Wi-Fi", "TV cable", "Bano privado", "Caja fuerte", "Minibar", "Aire acondicionado", "Calefaccion", "Telefono"],
  },
  {
    name: "Habitacion Individual",
    slug: "habitacion-individual",
    image: "/images/hotel-nippon/habitacion-individual.webp",
    capacity: "Max. 1 persona",
    beds: "1 cama doble y 1 individual",
    note: "Habitacion equipada",
    bookingUrl: `${bookingBase}&selected_room_type=49160`,
    amenities: ["Wi-Fi", "TV pantalla plana", "Bano privado", "Caja fuerte", "Minibar", "Aire acondicionado", "Secador de pelo"],
  },
  {
    name: "Habitacion Triple",
    slug: "habitacion-triple",
    image: "/images/hotel-nippon/habitacion-triple.webp",
    capacity: "Max. 3 personas",
    beds: "3 camas individuales",
    note: "Habitacion equipada",
    bookingUrl: `${bookingBase}&selected_room_type=49384`,
    amenities: ["Wi-Fi", "TV cable", "Bano privado", "Caja fuerte", "Minibar", "Aire acondicionado", "Calefaccion"],
  },
  {
    name: "Habitacion Doble - Dos Camas",
    slug: "habitacion-doble-dos-camas",
    image: "/images/hotel-nippon/habitacion-doble-dos-camas.webp",
    capacity: "Max. 2 personas",
    beds: "2 camas individuales",
    note: "Habitacion equipada",
    bookingUrl: `${bookingBase}&selected_room_type=49385`,
    amenities: ["Wi-Fi", "TV pantalla plana", "Bano privado", "Caja fuerte", "Minibar", "Aire acondicionado", "Telefono"],
  },
];

export const bookingUrl = bookingBase;
