import Image from "next/image";
import { BedDouble, Users } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { Button } from "@/components/ui/button";
import { rooms } from "@/data/rooms";

export function RoomsSection() {
  return (
    <MotionSection id="habitaciones" className="bg-warm">
      <div className="section-shell">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vermilion">Habitaciones</p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight md:text-6xl">Descanso equipado para Santiago.</h2>
          </div>
          <p className="max-w-md leading-7 text-stone">
            Habitaciones acogedoras para viajeros de negocios, turismo y estadias familiares, con Wi-Fi, TV cable, minibar, caja fuerte y climatizacion.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {rooms.map((room) => (
            <article key={room.slug} className="group overflow-hidden rounded-[1.6rem] border border-ink/10 bg-ivory shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={room.image} alt={`${room.name} de Hotel Nippon`} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 50vw, 100vw" />
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-3xl font-semibold">{room.name}</h3>
                  <span className="rounded-full bg-garden/10 px-3 py-1 text-xs font-semibold text-garden">{room.size ?? room.note}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-3 text-sm text-stone">
                  <span className="flex items-center gap-2"><Users size={16} /> {room.capacity}</span>
                  <span className="flex items-center gap-2"><BedDouble size={16} /> {room.beds}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {room.amenities.slice(0, 6).map((amenity) => (
                    <span key={amenity} className="rounded-full border border-ink/10 bg-white/60 px-3 py-1 text-xs text-stone">{amenity}</span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild variant="secondary"><a href={`#${room.slug}`}>Ver detalles</a></Button>
                  <Button asChild><a href={room.bookingUrl} target="_blank" rel="noreferrer">Reservar</a></Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
