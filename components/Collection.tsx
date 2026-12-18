"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SafeImage from "./SafeImage";
import { categories, vehicles, type Category } from "@/lib/vehicles";

type Props = {
  activeId: string;
  onOpen: (id: string) => void;
};

// Pola kolom berselang-seling: lebar, sempit, sempit, lebar, ...
const spans = [
  { col: "lg:col-span-4", ratio: "lg:aspect-[16/10]" },
  { col: "lg:col-span-2", ratio: "lg:aspect-[4/5]" },
  { col: "lg:col-span-2", ratio: "lg:aspect-[4/5]" },
  { col: "lg:col-span-4", ratio: "lg:aspect-[16/10]" },
];

export default function Collection({ activeId, onOpen }: Props) {
  const [filter, setFilter] = useState<"Semua" | Category>("Semua");
  const list = vehicles.filter((v) => filter === "Semua" || v.category === filter);

  return (
    <section id="koleksi" className="py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-4xl font-semibold leading-[1.02] tracking-tightest md:text-6xl">
              Koleksi unggulan
            </h2>
            <p className="mt-5 max-w-md text-mute">
              Pilih satu unit untuk membaca spesifikasi lengkapnya.
            </p>
          </div>

          <div role="tablist" aria-label="Filter jenis penggerak" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`min-h-[44px] shrink-0 border px-5 text-sm transition-colors duration-300 ${
                  filter === c
                    ? "border-volt bg-volt text-white"
                    : "border-charcoal-line text-mute hover:border-bone hover:text-bone"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid grid-cols-1 gap-x-4 gap-y-12 md:grid-cols-2 lg:grid-cols-6"
        >
          {list.map((v, i) => {
            const s = spans[i % spans.length];
            const active = v.id === activeId;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => onOpen(v.id)}
                aria-label={`Lihat detail ${v.name}`}
                className={`group text-left md:col-span-1 ${s.col}`}
              >
                <div className={`relative overflow-hidden bg-charcoal aspect-[4/3] ${s.ratio}`}>
                  <SafeImage
                    src={v.image}
                    alt={v.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.05]"
                  />
                  <span className="absolute bottom-0 left-0 bg-black px-5 py-3 text-sm opacity-100 transition-transform duration-500 ease-luxe md:translate-y-full md:group-hover:translate-y-0">
                    Lihat detail
                  </span>
                </div>
                <div
                  className={`mt-4 flex items-start justify-between gap-4 border-b pb-4 transition-colors duration-300 ${
                    active ? "border-volt" : "border-charcoal-line"
                  }`}
                >
                  <div>
                    <h3 className="text-xl font-medium tracking-tight">{v.name}</h3>
                    <p className="mt-1 text-sm text-mute">{v.tagline}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xl font-medium tracking-tight">
                      {v.figures[0].value}
                      <span className="ml-1 text-sm font-normal text-mute">{v.figures[0].unit}</span>
                    </p>
                    <p className="mt-1 text-sm text-mute">{v.category}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
