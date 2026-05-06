import Image from "next/image";
import { ArrowRight, Car, CalendarDays, Building2, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookingUrl } from "@/data/rooms";

const badges = [
  ["36 habitaciones", Building2],
  ["Estacionamiento gratuito", Car],
  ["Centro de eventos", CalendarDays],
  ["Restaurant Japon", Utensils],
];

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[92svh] overflow-hidden bg-ink text-white">
      <Image
        src="/images/hotel-nippon/fachada-hotel-nippon.webp"
        alt="Fachada real de Hotel Nippon en Santiago de Chile"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/78 via-ink/42 to-ink/18" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/25" />

      <div className="section-shell relative flex min-h-[92svh] items-end pb-12 pt-28 md:pb-20 md:pt-32">
        <div className="max-w-3xl min-w-0">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/78 sm:text-xs sm:tracking-[0.36em]">Hotel Nippon · Santiago de Chile</p>
          <h1 className="max-w-[11ch] text-wrap font-serif text-[3.25rem] font-semibold leading-[0.95] sm:max-w-3xl sm:text-6xl md:text-7xl lg:text-8xl">Un refugio sereno en el corazon de Santiago</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/84 md:text-xl">
            36 habitaciones acogedoras, atencion familiar y una ubicacion privilegiada para viajes de negocios, turismo y eventos.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg"><a href={bookingUrl} target="_blank" rel="noreferrer">Reservar ahora <ArrowRight size={17} /></a></Button>
            <Button asChild size="lg" variant="secondary"><a href="#habitaciones">Ver habitaciones</a></Button>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {badges.map(([label, Icon]) => (
              <div key={label as string} className="min-w-0 rounded-2xl border border-white/18 bg-white/10 p-3 backdrop-blur-md">
                <Icon size={18} className="mb-3 text-champagne" />
                <span className="block text-sm font-medium leading-5 text-white/90">{label as string}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
