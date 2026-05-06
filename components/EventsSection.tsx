"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { SlidersHorizontal } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { Button } from "@/components/ui/button";
import { eventRooms } from "@/data/eventRooms";

export function EventsSection() {
  const [capacity, setCapacity] = useState(0);
  const filtered = useMemo(() => eventRooms.filter((room) => room.maxCapacity >= capacity), [capacity]);

  return (
    <MotionSection id="eventos" className="bg-garden text-white">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-champagne">Centro de eventos</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-6xl">Salones versatiles para reuniones, seminarios y celebraciones.</h2>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/8 p-6 backdrop-blur">
            <p className="leading-7 text-white/78">
              Centro de convenciones con salones multifuncionales, climatizados, de doble altura y capacidad para hasta 250 invitados en auditorio segun la web actual. Servicio de cafeteria, almuerzos, cenas y cocteleria segun necesidades.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4 text-sm text-white/75 md:grid-cols-4">
              <span>Data show</span><span>Telon electrico</span><span>Amplificacion</span><span>Panel acustico</span>
            </div>
          </div>
        </div>
        <div className="my-10 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/8 p-5 md:flex-row md:items-center">
          <SlidersHorizontal size={18} className="text-champagne" />
          <label htmlFor="capacity" className="text-sm font-semibold">Filtrar por capacidad minima: {capacity || "todos"}</label>
          <input id="capacity" className="accent-champagne md:min-w-80" type="range" min="0" max="250" step="10" value={capacity} onChange={(event) => setCapacity(Number(event.target.value))} />
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((room) => (
            <article key={room.name} className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-white text-ink">
              <div className="relative aspect-[16/10]">
                <Image src={room.image} alt={`${room.name} de Hotel Nippon`} fill className="object-cover" sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-2xl font-semibold">{room.name}</h3>
                  <span className="rounded-full bg-ivory px-3 py-1 text-xs font-semibold">{room.surface}</span>
                </div>
                <p className="mt-3 text-sm text-stone">{room.bestFor}</p>
                <dl className="mt-5 grid grid-cols-2 gap-2 text-sm">
                  {Object.entries(room.capacities).slice(0, 4).map(([key, value]) => (
                    <div key={key} className="rounded-xl bg-ivory p-3"><dt className="text-stone">{key}</dt><dd className="font-semibold">{value} personas</dd></div>
                  ))}
                </dl>
                <Button asChild className="mt-6 w-full"><a href="mailto:ventas@hotelnippon.cl?subject=Cotizacion%20evento%20Hotel%20Nippon">Cotizar evento</a></Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
