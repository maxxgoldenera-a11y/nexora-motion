"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-luxe ${
          solid || open
            ? "border-b border-charcoal-line bg-black/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          <a
            href="#"
            onClick={() => setOpen(false)}
            className="flex items-baseline gap-2 text-lg tracking-tight"
            aria-label="NEXORA MOTION, kembali ke atas"
          >
            <span className="font-semibold">NEXORA</span>
            <span className="font-light text-mute">MOTION</span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-10 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-mute transition-colors duration-300 hover:text-bone"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#kontak" className="btn-primary hidden min-h-[44px] px-6 lg:inline-flex">
              Ajukan inquiry
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              className="-mr-2 flex h-12 w-12 items-center justify-center lg:hidden"
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-black px-5 pb-10 pt-24 lg:hidden"
          >
            <nav aria-label="Navigasi mobile" className="flex flex-1 flex-col justify-center gap-1">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-charcoal-line py-4 text-4xl font-semibold tracking-tightest"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <a href="#kontak" onClick={() => setOpen(false)} className="btn-primary w-full">
              Ajukan inquiry
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
