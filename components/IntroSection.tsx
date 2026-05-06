import Image from "next/image";
import { MotionSection } from "@/components/MotionSection";

export function IntroSection() {
  return (
    <MotionSection className="bg-ivory">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.92fr_0.72fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-vermilion">Un hotel para recordar</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight md:text-6xl">Hospitalidad familiar, precision japonesa y pausa urbana.</h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-stone">
            Hotel Nippon combina la tranquilidad de una atencion familiar con la comodidad de estar en el centro de Santiago. Un punto de encuentro para viajeros de negocios, turistas y eventos, con habitaciones equipadas, estacionamiento gratuito y espacios pensados para descansar, reunirse y disfrutar.
          </p>
          <div className="mt-10 grid max-w-xl grid-cols-3 border-y border-ink/10 py-6 text-center">
            <div><strong className="block font-serif text-4xl">36</strong><span className="text-xs uppercase tracking-[0.18em] text-stone">habitaciones</span></div>
            <div className="border-x border-ink/10"><strong className="block font-serif text-4xl">80</strong><span className="text-xs uppercase tracking-[0.18em] text-stone">huespedes</span></div>
            <div><strong className="block font-serif text-4xl">3</strong><span className="text-xs uppercase tracking-[0.18em] text-stone">estrellas</span></div>
          </div>
        </div>
        <div className="relative min-h-[540px] overflow-hidden rounded-[2rem] bg-warm shadow-soft image-grain">
          <Image src="/images/hotel-nippon/lobby-hotel-nippon.webp" alt="Lobby real de Hotel Nippon" fill className="object-cover" sizes="(min-width: 1024px) 42vw, 100vw" />
          <div className="absolute bottom-6 left-6 rounded-full bg-vermilion px-5 py-3 text-sm font-semibold text-white">Hospitalidad serena</div>
        </div>
      </div>
    </MotionSection>
  );
}
