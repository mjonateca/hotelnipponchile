import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hotelnippon.cl"),
  title: "Hotel Nippon Santiago | Hotel, Restaurant Japones y Centro de Eventos",
  description: "Hotel Nippon en el centro de Santiago de Chile: habitaciones acogedoras, estacionamiento gratuito, Restaurant Japon y centro de eventos.",
  openGraph: {
    title: "Hotel Nippon Santiago | Hotel, Restaurant Japones y Centro de Eventos",
    description: "Habitaciones acogedoras, estacionamiento gratuito, Restaurant Japon y centro de eventos en Santiago de Chile.",
    images: ["/images/hotel-nippon/fachada-hotel-nippon.webp"],
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
