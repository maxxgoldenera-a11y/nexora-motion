"use client";

import { ImageReveal, Reveal } from "./Reveal";
import VehicleVisual from "./VehicleVisual";
import { vehicles, type Vehicle } from "@/lib/vehicles";

type Props = {
  activeId: string;
  onOpen: (id: string) => void;
};

function Spec({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div>
      <dt className="text-xs text-mute">{label}</dt>
      <dd className="num mt-1 text-3xl font-light md:text-4xl">
        {value}
        <span className="ml-1.5 text-sm font-normal tracking-normal text-mute">{unit}</span>
      </dd>
    </div>
  );
}

function Spread({ vehicle, flip, active, onOpen }: { vehicle: Vehicle; flip: boolean; active: boolean; onOpen: () => void }) {
  return (
    <article className="container-x grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-14">
      <div className={`lg:col-span-8 ${flip ? "lg:order-2" : ""}`}>
        <ImageReveal>
          <button
            type="button"
            onClick={onOpen}
            aria-label={`Explore details: ${vehicle.name}`}
            className="group block w-full text-left"
          >
            <VehicleVisual vehicle={vehicle} className="aspect-[4/3] lg:aspect-[16/10]" />
          </button>
        </ImageReveal>
        {vehicle.photoNote && vehicle.photos.length > 0 && (
          <p className="mt-3 text-xs text-mute">{vehicle.photoNote}</p>
        )}
      </div>

      <Reveal className={`lg:col-span-4 ${flip ? "lg:order-1" : ""}`} delay={0.1}>
        <p className="label">
          {vehicle.manufacturer}
          <span className="mx-3 text-charcoal-line">/</span>
          {vehicle.year}
        </p>
        <h3 className="mt-5 text-4xl font-semibold tracking-tightest md:text-5xl">{vehicle.model}</h3>
        <p className="mt-2 text-mute">{vehicle.category}</p>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-charcoal-line pt-8">
          <div className="col-span-2">
            <dt className="text-xs text-mute">Engine</dt>
            <dd className="mt-1">{vehicle.engine}</dd>
          </div>
          {vehicle.figures.map((f, i) => (
            <div key={f.label} className={i === 2 ? "col-span-2" : ""}>
              <Spec {...f} />
            </div>
          ))}
        </dl>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="button" onClick={onOpen} className={active ? "btn-primary" : "btn-ghost"}>
            Explore details
          </button>
          <span className="text-xs text-mute">Demonstration listing</span>
        </div>
      </Reveal>
    </article>
  );
}

export default function Collection({ activeId, onOpen }: Props) {
  return (
    <section id="koleksi" className="border-t border-charcoal-line py-24 md:py-36">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="label">The Collection</p>
          <h2 className="mt-6 text-4xl font-semibold leading-[1.02] tracking-tightest md:text-6xl">
            Four icons. One standard.
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-mute">
            These are demonstration listings, not available stock. Specifications
            are taken from the manufacturers&apos; official sources.
          </p>
        </Reveal>
      </div>

      <div className="mt-20 space-y-24 md:mt-28 md:space-y-40">
        {vehicles.map((v, i) => (
          <Spread key={v.id} vehicle={v} flip={i % 2 === 1} active={v.id === activeId} onOpen={() => onOpen(v.id)} />
        ))}
      </div>
    </section>
  );
}
