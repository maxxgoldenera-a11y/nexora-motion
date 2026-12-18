"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SafeImage from "./SafeImage";
import { photos } from "@/lib/images";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-black">
      <motion.div style={{ y }} className="absolute inset-0 -top-[4%] h-[110%]">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
          className="h-full w-full"
        >
          <SafeImage
            src={photos.forest}
            alt="Supercar melaju di jalan yang diapit hutan"
            priority
            className="h-full w-full object-cover object-[60%_50%]"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/55" aria-hidden />

      <div className="container-x relative flex h-full flex-col justify-end pb-12 pt-28 md:pb-16">
        <h1 className="text-[clamp(3.25rem,13vw,12rem)] font-semibold leading-[0.92] tracking-tightest">
          <Line delay={0.25}>Beyond</Line>
          <Line delay={0.4}>The Drive.</Line>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease }}
          className="mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-base leading-relaxed text-bone/80 md:text-lg">
            Showroom supercar dan hypercar pilihan. Lihat koleksinya, baca
            spesifikasinya, lalu ajukan inquiry langsung dari sini.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#koleksi" className="btn-primary">
              Lihat koleksi
            </a>
            <a href="#kontak" className="btn-ghost">
              Hubungi kami
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
