import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { Button } from "@/components/ui/button";

export function RestaurantsSection() {
  return (
    <MotionSection id="restaurantes" className="bg-ivory">
      <div className="section-shell">
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vermilion">Restaurantes</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-6xl">Tradicion gastronomica con ritmo sereno.</h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="overflow-hidden rounded-[2rem] bg-ink text-white shadow-soft">
            <div className="relative min-h-[360px]">
              <Image src="/images/hotel-nippon/restaurant-japon.webp" alt="Restaurant Japon de Hotel Nippon" fill className="object-cover opacity-82" sizes="(min-width: 1024px) 60vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute bottom-0 p-8 md:p-10">
                <p className="text-sm uppercase tracking-[0.26em] text-champagne">Protagonista</p>
                <h3 className="mt-3 font-serif text-4xl font-semibold">Restaurant Japon</h3>
                <p className="mt-4 max-w-2xl leading-7 text-white/78">
                  Un espacio tradicional de comida japonesa en un ambiente sereno, reconocido por su vinculo con la comunidad japonesa y su propuesta gastronomica autentica.
                </p>
                <Button asChild className="mt-7"><a href="http://www.restaurantjapon.cl/" target="_blank" rel="noreferrer">Conocer Restaurant Japon <ExternalLink size={16} /></a></Button>
              </div>
            </div>
          </article>
          <article id="vinas" className="overflow-hidden rounded-[2rem] border border-ink/10 bg-warm">
            <div className="relative aspect-[4/3]">
              <Image src="/images/hotel-nippon/restaurant-vinas-de-chile.webp" alt="Restaurant Viñas de Chile de Hotel Nippon" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
            <div className="p-7">
              <span className="rounded-full bg-champagne/20 px-3 py-1 text-xs font-semibold text-ink">Consultar disponibilidad</span>
              <h3 className="mt-4 font-serif text-3xl font-semibold">Restaurant Viñas de Chile</h3>
              <p className="mt-4 leading-7 text-stone">
                La pagina actual muestra informacion de servicio y tambien un aviso de cierre momentaneo. Esta seccion queda presentada como informacion sujeta a confirmacion con el hotel.
              </p>
              <Button asChild variant="secondary" className="mt-6"><a href="tel:+56228387009">Consultar por telefono</a></Button>
            </div>
          </article>
        </div>
      </div>
    </MotionSection>
  );
}
