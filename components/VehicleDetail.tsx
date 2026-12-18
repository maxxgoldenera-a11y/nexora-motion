"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import SafeImage from "./SafeImage";
import { vehicles, type Vehicle } from "@/lib/vehicles";

type Props = {
  vehicle: Vehicle;
  onSelect: (id: string) => void;
  onInquire: (id: string) => void;
};

const tabs = ["Performa", "Dimensi", "Fitur"] as const;
type Tab = (typeof tabs)[number];

function Panel({ vehicle }: { vehicle: Vehicle }) {
  const [imgIndex, setImgIndex] = useState(0);
  const [tab, setTab] = useState<Tab>("Performa");

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-7">
        <div className="relative aspect-[4/3] overflow-hidden bg-charcoal md:aspect-[16/11]">
          <AnimatePresence mode="wait">
            <motion.div
              key={vehicle.images[imgIndex]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
            >
              <SafeImage
                src={vehicle.images[imgIndex]}
                alt={`${vehicle.name}, foto ${imgIndex + 1} dari ${vehicle.images.length}`}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {vehicle.images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setImgIndex(i)}
              aria-label={`Tampilkan foto ${i + 1}`}
              aria-current={i === imgIndex}
              className={`relative aspect-[16/10] overflow-hidden bg-charcoal transition-opacity duration-300 ${
                i === imgIndex ? "opacity-100 ring-2 ring-volt" : "opacity-50 hover:opacity-90"
              }`}
            >
              <SafeImage src={src} alt={`${vehicle.name}, miniatur ${i + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5">
        <p className="text-sm text-mute">
          {vehicle.category}, model {vehicle.year}
        </p>
        <h3 className="mt-2 text-4xl font-semibold tracking-tightest md:text-5xl">{vehicle.name}</h3>
        <p className="mt-5 leading-relaxed text-bone/80">{vehicle.summary}</p>

        <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-charcoal-line py-6">
          {vehicle.figures.map((f) => (
            <div key={f.label}>
              <dd className="text-2xl font-semibold tracking-tight md:text-3xl">
                {f.value}
                <span className="ml-1 text-sm font-normal text-mute">{f.unit}</span>
              </dd>
              <dt className="mt-1 text-xs leading-snug text-mute">{f.label}</dt>
            </div>
          ))}
        </dl>

        <div role="tablist" aria-label="Kategori spesifikasi" className="mt-8 flex gap-6 border-b border-charcoal-line">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`-mb-px min-h-[48px] border-b-2 text-sm transition-colors duration-300 ${
                tab === t ? "border-volt text-bone" : "border-transparent text-mute hover:text-bone"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            role="tabpanel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="min-h-[300px]"
          >
            {tab === "Fitur" ? (
              <ul className="divide-y divide-charcoal-line">
                {vehicle.fitur.map((f) => (
                  <li key={f} className="flex items-start gap-3 py-3.5 text-sm">
                    <Check size={18} className="mt-0.5 shrink-0 text-volt-soft" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <dl className="divide-y divide-charcoal-line">
                {(tab === "Performa" ? vehicle.performa : vehicle.dimensi).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 py-3.5 text-sm">
                    <dt className="text-mute">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function VehicleDetail({ vehicle, onSelect, onInquire }: Props) {
  return (
    <section id="detail" className="border-t border-charcoal-line py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-tightest md:text-6xl">
            Spesifikasi dan detail
          </h2>
          <button type="button" onClick={() => onInquire(vehicle.id)} className="btn-primary">
            Ajukan inquiry {vehicle.name}
          </button>
        </div>

        <div role="tablist" aria-label="Pilih kendaraan" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
          {vehicles.map((v) => (
            <button
              key={v.id}
              role="tab"
              aria-selected={v.id === vehicle.id}
              onClick={() => onSelect(v.id)}
              className={`min-h-[44px] shrink-0 border px-5 text-sm transition-colors duration-300 ${
                v.id === vehicle.id
                  ? "border-bone bg-bone text-black"
                  : "border-charcoal-line text-mute hover:border-bone hover:text-bone"
              }`}
            >
              {v.name}
            </button>
          ))}
        </div>

        <Panel key={vehicle.id} vehicle={vehicle} />
      </div>
    </section>
  );
}
