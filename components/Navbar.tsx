"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookingUrl } from "@/data/rooms";
import { cn } from "@/lib/utils";

const nav = [
  ["Inicio", "#inicio"],
  ["Habitaciones", "#habitaciones"],
  ["Centro de eventos", "#eventos"],
  ["Restaurant Japon", "#restaurantes"],
  ["Viñas de Chile", "#vinas"],
  ["Contacto", "#contacto"],
  ["English", "https://www.hotelnippon.cl/english/"],
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-ivory/95 shadow-sm backdrop-blur-xl" : "bg-ink/10 text-white backdrop-blur-md",
      )}
    >
      <div className="section-shell flex h-20 items-center justify-between gap-5">
        <a href="#inicio" className="group flex items-center gap-3" aria-label="Ir al inicio">
          <span className={cn("grid size-11 place-items-center rounded-full border text-sm font-semibold", scrolled ? "border-ink/20 text-vermilion" : "border-white/35 text-white")}>日</span>
          <span>
            <span className="block font-serif text-2xl leading-none tracking-wide">Hotel Nippon</span>
            <span className={cn("hidden text-[11px] uppercase tracking-[0.28em] sm:block", scrolled ? "text-stone" : "text-white/80")}>Santiago de Chile</span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Navegacion principal">
          {nav.map(([label, href]) => (
            <a key={label} href={href} className={cn("text-sm font-medium transition hover:text-vermilion", scrolled ? "text-ink" : "text-white")}>
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a className={cn("flex items-center gap-2 text-xs", scrolled ? "text-stone" : "text-white/80")} href="tel:+56228387000">
            <Phone size={15} /> +56 2 2838 7000
          </a>
          <Button asChild size="sm">
            <a href={bookingUrl} target="_blank" rel="noreferrer">Reservar</a>
          </Button>
        </div>

        <button
          className={cn("grid size-11 place-items-center rounded-full border lg:hidden", scrolled ? "border-ink/15" : "border-white/35")}
          aria-label={open ? "Cerrar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-ivory text-ink lg:hidden">
          <nav className="section-shell grid gap-1 py-5" aria-label="Navegacion movil">
            {nav.map(([label, href]) => (
              <a key={label} href={href} className="rounded-xl px-3 py-3 text-base font-medium hover:bg-ink/5" onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <div className="mt-3 grid gap-2 border-t border-ink/10 pt-4">
              <a href="mailto:ventas@hotelnippon.cl" className="text-sm text-stone">ventas@hotelnippon.cl</a>
              <Button asChild><a href={bookingUrl} target="_blank" rel="noreferrer">Reservar</a></Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
