"use client";

import { Reveal, ImageReveal } from "./Reveal";
import SafeImage from "./SafeImage";
import { photos } from "@/lib/images";

const pillars = ["Engineering", "Design", "Performance"];

export default function Intro() {
  return (
    <section id="intro" className="py-28 md:py-44">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="label flex items-center gap-4">
              <span className="h-px w-10 bg-volt" aria-hidden />
              Nexora Motion
            </p>
            <h2 className="mt-8 text-[clamp(2.4rem,7.4vw,6.5rem)] font-semibold leading-[1] tracking-tightest">
              A curated automotive experience.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.15}>
            <p className="text-lg leading-relaxed text-bone/80">
              We celebrate extraordinary engineering, design and performance,
              presented the way they deserve to be seen.
            </p>
          </Reveal>
        </div>

        <ImageReveal className="mt-20 md:mt-28">
          <div className="relative aspect-[4/3] overflow-hidden bg-charcoal md:aspect-[21/9]">
            <SafeImage
              src={photos.forest}
              alt="A sports car driving along a forest road"
              className="absolute inset-0 h-full w-full object-cover object-[60%_50%]"
            />
          </div>
        </ImageReveal>
        <p className="mt-3 text-xs text-mute">Illustrative photography.</p>

        <ul className="mt-20 grid border-t border-charcoal-line md:mt-28 md:grid-cols-3">
          {pillars.map((p, i) => (
            <li
              key={p}
              className={`border-b border-charcoal-line py-8 md:border-b-0 md:py-12 ${
                i > 0 ? "md:border-l md:pl-10" : ""
              }`}
            >
              <Reveal delay={i * 0.1}>
                <span className="text-3xl font-light tracking-tightest md:text-4xl">{p}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
