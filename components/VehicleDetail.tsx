"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import VehicleVisual from "./VehicleVisual";
import { vehicles, type Vehicle } from "@/lib/vehicles";

type Props = {
  vehicle: Vehicle;
  onSelect: (id: string) => void;
  onInquire: (id: string) => void;
};

function Panel({ vehicle, onInquire }: { vehicle: Vehicle; onInquire: (id: string) => void }) {
  const [view, setView] = useState<"Exterior" | "Interior">("Exterior");
  const [index, setIndex] = useState(0);

  const hasInterior = vehicle.photos.some((p) => p.view === "Interior");
  const list = vehicle.photos.filter((p) => p.view === view);
  const photoIndex = vehicle.photos.indexOf(list[index] ?? list[0]);

  return (
    <div className="mt-12">
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${view}-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="group"
          >
            <VehicleVisual
              vehicle={vehicle}
              index={photoIndex < 0 ? 0 : photoIndex}
              className="aspect-[4/3] md:aspect-[21/10]"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-mute">{vehicle.photoNote}</p>
        {vehicle.photos.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            {hasInterior && (
              <div role="tablist" aria-label="Photo view" className="flex gap-2">
                {(["Exterior", "Interior"] as const).map((v) => (
                  <button
                    key={v}
                    role="tab"
                    aria-selected={view === v}
                    onClick={() => {
                      setView(v);
                      setIndex(0);
                    }}
                    className={`min-h-[40px] border px-4 text-xs transition-colors duration-300 ${
                      view === v ? "border-bone text-bone" : "border-charcoal-line text-mute hover:text-bone"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            )}
            {list.length > 1 &&
              list.map((p, i) => (
                <button
                  key={p.src}
                  onClick={() => setIndex(i)}
                  aria-label={`Show photo ${i + 1} of ${list.length}`}
                  aria-current={i === index}
                  className={`h-3 transition-all duration-300 ${i === index ? "w-10 bg-volt" : "w-5 bg-charcoal-line hover:bg-mute"}`}
                />
              ))}
          </div>
        )}
      </div>

      <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <p className="label">
            {vehicle.manufacturer}
            <span className="mx-3 text-charcoal-line">/</span>
            {vehicle.year}
          </p>
          <h3 className="mt-5 text-4xl font-semibold tracking-tightest md:text-6xl">{vehicle.model}</h3>
          <p className="mt-2 text-mute">{vehicle.category}</p>
          <p className="mt-8 leading-relaxed text-bone/85">{vehicle.overview}</p>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-charcoal-line py-7">
            {vehicle.figures.map((f) => (
              <div key={f.label}>
                <dd className="num text-3xl font-light md:text-4xl">{f.value}</dd>
                <dd className="text-sm text-mute">{f.unit}</dd>
                <dt className="mt-2 text-xs leading-snug text-mute">{f.label}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button type="button" onClick={() => onInquire(vehicle.id)} className="btn-primary">
              Private inquiry
            </button>
            <a
              href={vehicle.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 text-sm text-mute transition-colors duration-300 hover:text-bone"
            >
              Specs source: {vehicle.sourceLabel}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="space-y-12 lg:col-span-7">
          {vehicle.groups.map((g) => (
            <div key={g.title}>
              <h4 className="label">{g.title}</h4>
              <dl className="mt-4 divide-y divide-charcoal-line border-y border-charcoal-line">
                {g.rows.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-8 py-4 text-sm md:text-base">
                    <dt className="text-mute">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function VehicleDetail({ vehicle, onSelect, onInquire }: Props) {
  return (
    <section id="detail" className="border-t border-charcoal-line py-24 md:py-36">
      <div className="container-x">
        <p className="label">The Experience</p>
        <h2 className="mt-6 text-4xl font-semibold leading-[1.02] tracking-tightest md:text-6xl">
          Every detail, up close.
        </h2>

        <div role="tablist" aria-label="Choose a vehicle" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
          {vehicles.map((v) => (
            <button
              key={v.id}
              role="tab"
              aria-selected={v.id === vehicle.id}
              onClick={() => onSelect(v.id)}
              className={`min-h-[48px] shrink-0 border px-5 text-sm transition-colors duration-300 ${
                v.id === vehicle.id
                  ? "border-bone bg-bone text-black"
                  : "border-charcoal-line text-mute hover:border-bone hover:text-bone"
              }`}
            >
              {v.name}
            </button>
          ))}
        </div>

        <Panel key={vehicle.id} vehicle={vehicle} onInquire={onInquire} />
      </div>
    </section>
  );
}
