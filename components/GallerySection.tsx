"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { gallery, type GalleryItem } from "@/data/gallery";

export function GallerySection() {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <MotionSection id="galeria" className="bg-ivory">
      <div className="section-shell">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vermilion">Espacios</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-6xl">El hotel en imagenes reales.</h2>
          </div>
          <p className="max-w-md leading-7 text-stone">Fachada, lobby, jardin, habitaciones, restaurantes y salones extraidos de la web actual del hotel.</p>
        </div>
        <div className="grid auto-rows-[220px] gap-4 md:grid-cols-4">
          {gallery.map((item, index) => (
            <button
              key={item.title}
              onClick={() => setActive(item)}
              className={`group relative overflow-hidden rounded-[1.35rem] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion ${index === 0 || index === 4 ? "md:col-span-2 md:row-span-2" : ""}`}
            >
              <Image src={item.image} alt={item.alt} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 768px) 25vw, 100vw" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent p-5 text-sm font-semibold text-white">{item.title}</span>
            </button>
          ))}
        </div>
      </div>
      {active && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/88 p-4" role="dialog" aria-modal="true" aria-label={active.title}>
          <button className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white text-ink" onClick={() => setActive(null)} aria-label="Cerrar galeria">
            <X size={20} />
          </button>
          <div className="relative h-[80svh] w-full max-w-5xl overflow-hidden rounded-[1.5rem] bg-ink">
            <Image src={active.image} alt={active.alt} fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      )}
    </MotionSection>
  );
}
