"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SafeImage from "./SafeImage";
import { photos } from "@/lib/images";

const items = [
  { src: photos.forest, alt: "Mobil sport melaju di jalan dekat hutan", cell: "col-span-2 row-span-2" },
  { src: photos.white, alt: "Lamborghini Aventador putih di jalan", cell: "" },
  { src: photos.taillight, alt: "Lampu belakang mobil sport di malam hari", cell: "" },
  { src: photos.red, alt: "Mobil sport merah di tepi jalan", cell: "" },
  { src: photos.blackRed, alt: "Lamborghini Aventador SV hitam dan merah dari belakang", cell: "" },
  { src: photos.yellow, alt: "Mobil sport kuning di pinggir jalan", cell: "col-span-2 md:col-span-4" },
];

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const step = useCallback((dir: 1 | -1) => {
    setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length));
  }, []);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <section id="galeri" className="border-t border-charcoal-line py-24 md:py-36">
      <div className="container-x">
        <h2 className="text-4xl font-semibold leading-[1.02] tracking-tightest md:text-6xl">
          Galeri
        </h2>
        <p className="mt-5 max-w-md text-mute">Ketuk foto untuk melihatnya dalam ukuran penuh.</p>

        <div className="mt-14 grid auto-rows-[150px] grid-cols-2 gap-2 sm:auto-rows-[200px] md:auto-rows-[240px] md:grid-cols-4 md:gap-3">
          {items.map((it, i) => (
            <button
              key={it.src}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Perbesar foto: ${it.alt}`}
              className={`group relative overflow-hidden bg-charcoal ${it.cell}`}
            >
              <SafeImage
                src={it.src}
                alt={it.alt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.06]"
              />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Penampil foto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
            onClick={() => setOpen(null)}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Tutup"
              className="absolute right-3 top-3 flex h-12 w-12 items-center justify-center md:right-6 md:top-6"
            >
              <X size={28} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-1 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center md:left-6"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Foto berikutnya"
              className="absolute right-1 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center md:right-6"
            >
              <ChevronRight size={32} />
            </button>

            <motion.div
              key={open}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-full max-w-[min(1400px,86vw)] flex-col items-center"
            >
              <SafeImage
                src={items[open].src}
                alt={items[open].alt}
                priority
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
              <p className="mt-4 text-center text-sm text-mute">
                {items[open].alt} ({open + 1} dari {items.length})
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
