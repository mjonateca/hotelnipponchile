import { EventsSection } from "@/components/EventsSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { IntroSection } from "@/components/IntroSection";
import { LocationSection } from "@/components/LocationSection";
import { Navbar } from "@/components/Navbar";
import { RestaurantsSection } from "@/components/RestaurantsSection";
import { RoomsSection } from "@/components/RoomsSection";

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: "Hotel Nippon",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Baron Pierre de Coubertin 62",
      addressLocality: "Santiago",
      addressCountry: "CL",
    },
    telephone: "+56 2 2838 7000",
    email: "ventas@hotelnippon.cl",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Estacionamiento cubierto gratuito" },
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi" },
      { "@type": "LocationFeatureSpecification", name: "Centro de eventos" },
      { "@type": "LocationFeatureSpecification", name: "Restaurant Japon" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <main>
        <Hero />
        <IntroSection />
        <RoomsSection />
        <RestaurantsSection />
        <EventsSection />
        <GallerySection />
        <LocationSection />
      </main>
      <Footer />
    </>
  );
}
