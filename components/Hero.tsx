"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { heroMedia } from "@/lib/media";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span
        className="block"
        initial={{ y: "108%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playVideo, setPlayVideo] = useState(false);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);

  // Video hanya diputar bila pengguna tidak meminta gerakan minimal dan tidak
  // memakai mode hemat data. Selain itu, poster statis yang ditampilkan.
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const saveData = nav.connection?.saveData === true;
    setPlayVideo(!reduce && !saveData);
  }, [reduce]);

  useEffect(() => {
    const v = videoRef.current;
    if (!playVideo || !v) return;
    v.muted = true;
    v.play().catch(() => {
      /* autoplay ditolak: poster tetap tampil */
    });
  }, [playVideo]);

  return (
    <section ref={sectionRef} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-black">
      <motion.div style={{ y }} className="absolute inset-0 -top-[3%] h-[110%]">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease }}
          className="relative h-full w-full"
        >
          {/* Lapisan poster: selalu ada, jadi cadangan jika video gagal */}
          <div
            aria-hidden
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroMedia.poster})` }}
          />
          {playVideo && (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={heroMedia.poster}
              aria-hidden
              onCanPlay={() => setReady(true)}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1400ms] ${
                ready ? "opacity-100" : "opacity-0"
              }`}
            >
              {heroMedia.videoHd && (
                <source src={heroMedia.videoHd} type="video/mp4" media="(min-width: 1024px)" />
              )}
              <source src={heroMedia.videoSd} type="video/mp4" onError={() => setPlayVideo(false)} />
            </video>
          )}
        </motion.div>
      </motion.div>

      {/* Lapisan gelap sinematik agar teks tetap terbaca di atas footage terang */}
      <div className="absolute inset-0 bg-black/55" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black via-black/60 to-transparent" aria-hidden />

      <div className="container-x relative flex h-full flex-col justify-end pb-10 pt-28 md:pb-16">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
          className="label mb-5 flex items-center gap-4 text-bone/80 md:mb-7"
        >
          <span className="h-px w-10 bg-volt" aria-hidden />
          Nexora Motion
        </motion.p>

        <h1 className="text-[clamp(2.6rem,10.6vw,10.5rem)] font-semibold uppercase leading-[0.95] tracking-tightest">
          <Line delay={0.6}>Beyond</Line>
          <Line delay={0.75}>The Drive.</Line>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.35, ease }}
          className="mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-sm text-base leading-relaxed text-bone/80 md:text-lg">
            Discover a world where performance meets extraordinary design.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#koleksi" className="btn-primary">
              Explore Collection
            </a>
            <a href="#tentang" className="btn-ghost">
              Discover More
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
