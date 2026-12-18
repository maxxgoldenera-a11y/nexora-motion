"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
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
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-luxe ${
          solid || open
            ? "border-b border-charcoal-line bg-black/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          <a
            href="#"
            onClick={() => setOpen(false)}
            className="flex items-baseline gap-2 text-sm uppercase tracking-[0.26em]"
            aria-label="NEXORA MOTION, kembali ke atas"
          >
            <span className="font-semibold">Nexora</span>
            <span className="font-light text-bone/70">Motion</span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-12 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative py-2 text-xs uppercase tracking-[0.22em] text-bone/75 transition-colors duration-300 hover:text-bone"
              >
                {l.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-volt transition-transform duration-500 ease-luxe group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="-mr-2 flex h-12 w-12 items-center justify-center lg:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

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
            <nav aria-label="Navigasi mobile" className="flex flex-1 flex-col justify-center">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-charcoal-line py-5 text-4xl font-semibold uppercase tracking-tightest"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <a href="#kontak" onClick={() => setOpen(false)} className="btn-primary w-full">
              Private inquiry
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
