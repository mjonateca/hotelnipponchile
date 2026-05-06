import { bookingUrl } from "@/data/rooms";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-ink py-12 text-white">
      <div className="section-shell grid gap-8 md:grid-cols-[1fr_1fr_auto] md:items-start">
        <div>
          <h2 className="font-serif text-3xl font-semibold">Hotel Nippon</h2>
          <p className="mt-3 max-w-sm text-white/65">Hospitalidad serena en el corazon de Santiago.</p>
        </div>
        <nav className="grid gap-2 text-sm text-white/72" aria-label="Footer">
          <a href="#habitaciones">Habitaciones</a>
          <a href="#eventos">Centro de eventos</a>
          <a href="#restaurantes">Restaurant Japon</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <div className="grid gap-3 text-sm text-white/72">
          <a href="tel:+56228387000">+56 2 2838 7000</a>
          <a href="mailto:ventas@hotelnippon.cl">ventas@hotelnippon.cl</a>
          <div className="flex gap-3">
            <a href="https://www.facebook.com/hotelnippon" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.instagram.com/hotelnippon/" target="_blank" rel="noreferrer">Instagram</a>
          </div>
          <Button asChild size="sm"><a href={bookingUrl} target="_blank" rel="noreferrer">Reservar</a></Button>
        </div>
      </div>
      <div className="section-shell mt-10 border-t border-white/10 pt-6 text-xs text-white/45">© 2026 Hotel Nippon. Rediseño conceptual basado en contenido verificable del sitio actual.</div>
    </footer>
  );
}
