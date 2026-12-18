import { ArrowUp } from "lucide-react";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-charcoal-line bg-black pb-10 pt-20">
      <div className="container-x">
        <p className="text-[clamp(2.75rem,11vw,10rem)] font-semibold leading-[0.9] tracking-tightest">
          NEXORA <span className="font-light text-mute">MOTION</span>
        </p>
        <p className="mt-4 text-lg text-mute">{site.tagline}</p>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Navigasi footer">
            <p className="text-sm text-mute">Jelajahi</p>
            <ul className="mt-4 space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-[40px] items-center transition-colors duration-300 hover:text-volt-soft">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {(site.whatsapp || site.email) && (
            <div>
              <p className="text-sm text-mute">Hubungi</p>
              <ul className="mt-4 space-y-1">
                {site.whatsapp && (
                  <li>
                    <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center transition-colors duration-300 hover:text-volt-soft">
                      WhatsApp
                    </a>
                  </li>
                )}
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className="inline-flex min-h-[40px] items-center break-all transition-colors duration-300 hover:text-volt-soft">
                      {site.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}

          {site.address && (
            <div className="lg:col-span-2">
              <p className="text-sm text-mute">Showroom</p>
              <p className="mt-4 max-w-sm leading-relaxed">{site.address}</p>
              {site.hours && <p className="mt-2 max-w-sm text-sm leading-relaxed text-mute">{site.hours}</p>}
            </div>
          )}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-charcoal-line pt-8 text-sm text-mute md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {site.name}. Bagian dari{" "}
              <a href={site.parentUrl} target="_blank" rel="noopener noreferrer" className="text-bone underline-offset-4 hover:underline">
                {site.parent}
              </a>
              .
            </p>
            <p>Foto demonstrasi dari Unsplash.</p>
          </div>
          <a href="#" className="inline-flex min-h-[48px] items-center gap-2 self-start text-bone md:self-auto">
            Kembali ke atas
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
