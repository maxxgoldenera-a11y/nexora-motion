"use client";

import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { vehicles } from "@/lib/vehicles";

type Props = {
  vehicleId: string;
  onVehicleChange: (id: string) => void;
};

const fieldClass =
  "mt-2 w-full border border-charcoal-line bg-charcoal px-4 py-3.5 text-base text-bone placeholder:text-mute/70 transition-colors duration-300 focus:border-volt focus:outline-none";

export default function Contact({ vehicleId, onVehicleChange }: Props) {
  const [nama, setNama] = useState("");
  const [kontak, setKontak] = useState("");
  const [pesan, setPesan] = useState("");
  const [status, setStatus] = useState<{ type: "error" | "ok"; text: string } | null>(null);

  const vehicleName = vehicles.find((v) => v.id === vehicleId)?.name;

  function buildMessage() {
    const topik = vehicleName ? `Saya tertarik dengan ${vehicleName}.` : "Saya ingin bertanya tentang koleksi Anda.";
    return [
      `Halo ${site.name}, saya ${nama.trim()}.`,
      topik,
      pesan.trim(),
      kontak.trim() ? `Kontak saya: ${kontak.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  function validate() {
    if (nama.trim().length < 2) {
      setStatus({ type: "error", text: "Isi nama Anda terlebih dahulu." });
      return false;
    }
    if (pesan.trim().length < 5) {
      setStatus({ type: "error", text: "Tulis pesan singkat agar kami tahu yang Anda butuhkan." });
      return false;
    }
    return true;
  }

  function sendWhatsApp() {
    if (!validate()) return;
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus({ type: "ok", text: "WhatsApp dibuka dengan pesan yang sudah terisi. Tekan kirim di sana." });
  }

  function sendEmail() {
    if (!validate()) return;
    const subject = vehicleName ? `Inquiry ${vehicleName}` : "Inquiry koleksi";
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
    setStatus({ type: "ok", text: "Aplikasi email dibuka dengan pesan yang sudah terisi. Tekan kirim di sana." });
  }

  const hasWa = Boolean(site.whatsapp);
  const hasEmail = Boolean(site.email);
  const configured = hasWa || hasEmail;

  const channels = [
    ...(hasWa
      ? [{ icon: MessageCircle, label: "WhatsApp", value: `+${site.whatsapp}`, href: `https://wa.me/${site.whatsapp}` }]
      : []),
    ...(hasEmail ? [{ icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
  ];

  return (
    <section id="kontak" className="border-t border-charcoal-line py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-tightest md:text-6xl">
            Ceritakan unit yang Anda incar.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-mute">
            Kirim pertanyaan lewat formulir, atau hubungi kami langsung. Kami
            membalas secepat mungkin pada jam kerja.
          </p>

          {(channels.length > 0 || site.address) && (
            <ul className="mt-12 divide-y divide-charcoal-line border-y border-charcoal-line">
              {channels.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex min-h-[64px] items-center gap-4 py-4"
                  >
                    <Icon size={20} className="shrink-0 text-volt-soft" />
                    <span className="flex flex-col">
                      <span className="text-sm text-mute">{label}</span>
                      <span className="break-all transition-colors duration-300 group-hover:text-volt-soft">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
              {site.address && (
                <li className="flex gap-4 py-4">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-volt-soft" />
                  <span className="flex flex-col">
                    <span className="text-sm text-mute">Showroom</span>
                    <span>{site.address}</span>
                    {site.hours && <span className="mt-1 text-sm text-mute">{site.hours}</span>}
                  </span>
                </li>
              )}
            </ul>
          )}
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (hasWa) sendWhatsApp();
            else if (hasEmail) sendEmail();
            else setStatus({ type: "error", text: "Kanal inquiry belum dikonfigurasi oleh pemilik situs." });
          }}
          className="lg:col-span-7"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block text-sm">
              Nama
              <input
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                autoComplete="name"
                placeholder="Nama lengkap Anda"
                className={fieldClass}
              />
            </label>
            <label className="block text-sm">
              Nomor telepon atau email
              <input
                value={kontak}
                onChange={(e) => setKontak(e.target.value)}
                autoComplete="email"
                placeholder="Opsional"
                className={fieldClass}
              />
            </label>
          </div>

          <label className="mt-6 block text-sm">
            Kendaraan yang diminati
            <select
              value={vehicleId}
              onChange={(e) => onVehicleChange(e.target.value)}
              className={fieldClass}
            >
              <option value="">Pertanyaan umum</option>
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-6 block text-sm">
            Pesan
            <textarea
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              rows={5}
              placeholder="Contoh: Saya ingin melihat unit ini hari Sabtu."
              className={`${fieldClass} resize-y`}
            />
          </label>

          <p
            role="status"
            aria-live="polite"
            className={`mt-5 min-h-[24px] text-sm ${status?.type === "error" ? "text-red-400" : "text-volt-soft"}`}
          >
            {status?.text}
          </p>

          {configured ? (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              {hasWa && (
                <button type="submit" className="btn-primary sm:flex-1">
                  Kirim lewat WhatsApp
                </button>
              )}
              {hasEmail && (
                <button
                  type={hasWa ? "button" : "submit"}
                  onClick={hasWa ? sendEmail : undefined}
                  className={`${hasWa ? "btn-ghost" : "btn-primary"} sm:flex-1`}
                >
                  Kirim lewat email
                </button>
              )}
            </div>
          ) : (
            <p className="mt-4 border border-charcoal-line p-4 text-sm leading-relaxed text-mute">
              Kanal inquiry belum dikonfigurasi. Pemilik situs perlu mengisi
              nomor WhatsApp atau email di pengaturan situs sebelum formulir ini
              bisa dipakai.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
