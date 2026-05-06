"use client";

import { FormEvent, useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Hotel%20Nippon%20Baron%20Pierre%20de%20Coubertin%2062%20Santiago%20Chile";

export function LocationSection() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = encodeURIComponent(
      `Nombre: ${form.get("name")}\nEmail: ${form.get("email")}\nTelefono: ${form.get("phone")}\nMotivo: ${form.get("reason")}\n\n${form.get("message")}`,
    );
    setSent(true);
    window.location.href = `mailto:ventas@hotelnippon.cl?subject=Contacto%20web%20Hotel%20Nippon&body=${body}`;
  }

  return (
    <MotionSection id="contacto" className="bg-warm">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vermilion">Ubicacion y contacto</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-6xl">Centro de Santiago, cerca de sus planes.</h2>
          <p className="mt-6 leading-8 text-stone">
            Barón Pierre de Coubertin 62, Centro de Santiago, Chile. Facil acceso a puntos turisticos y financieros, sin inventar distancias no verificadas.
          </p>
          <div className="mt-8 grid gap-4">
            <a className="flex items-center gap-3 rounded-2xl bg-ivory p-4" href={mapsUrl} target="_blank" rel="noreferrer"><MapPin className="text-vermilion" /> Como llegar</a>
            <a className="flex items-center gap-3 rounded-2xl bg-ivory p-4" href="tel:+56228387000"><Phone className="text-vermilion" /> +56 2 2838 7000</a>
            <a className="flex items-center gap-3 rounded-2xl bg-ivory p-4" href="mailto:ventas@hotelnippon.cl"><Mail className="text-vermilion" /> ventas@hotelnippon.cl</a>
            <a className="flex items-center gap-3 rounded-2xl bg-ivory p-4" href="https://wa.me/56992363656" target="_blank" rel="noreferrer"><Send className="text-vermilion" /> WhatsApp eventos +56 9 9236 3656</a>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-ink/10 bg-ivory p-6 shadow-soft md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">Nombre<Input name="name" required autoComplete="name" /></label>
            <label className="grid gap-2 text-sm font-semibold">Email<Input name="email" type="email" required autoComplete="email" /></label>
            <label className="grid gap-2 text-sm font-semibold">Telefono<Input name="phone" type="tel" autoComplete="tel" /></label>
            <label className="grid gap-2 text-sm font-semibold">
              Motivo
              <select name="reason" className="h-12 rounded-xl border border-ink/10 bg-white/80 px-4 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion">
                <option>Reserva</option>
                <option>Evento</option>
                <option>Restaurant</option>
                <option>Otro</option>
              </select>
            </label>
          </div>
          <label className="mt-4 grid gap-2 text-sm font-semibold">Mensaje<Textarea name="message" required /></label>
          {sent && <p className="mt-4 rounded-xl bg-garden/10 p-3 text-sm text-garden">Se abrira su cliente de correo para enviar el mensaje.</p>}
          <Button className="mt-6 w-full" type="submit">Enviar consulta</Button>
        </form>
      </div>
    </MotionSection>
  );
}
