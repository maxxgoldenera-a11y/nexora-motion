// ============================================================
// PENGATURAN SITUS — ganti nilai di bawah ini dengan data asli.
// ============================================================
export const site = {
  name: "NEXORA MOTION",
  parent: "NEXORA",
  parentUrl: "https://rakhacassiusmaxwell-web.github.io/Nexora-Website/",
  tagline: "Beyond The Drive.",
  // Nomor WhatsApp: format internasional tanpa tanda + atau spasi.
  // Contoh Indonesia: 6281234567890 (62 menggantikan 0 di depan).
  whatsapp: "6281234567890",
  phoneDisplay: "+62 812-3456-7890",
  email: "hello@nexoramotion.example",
  address: "Jl. Contoh No. 1, Bandung, Jawa Barat",
  hours: "Senin sampai Sabtu, 10.00 sampai 18.00 WIB (kunjungan dengan janji temu)",
};

export const navLinks = [
  { label: "Koleksi", href: "#koleksi" },
  { label: "Detail", href: "#detail" },
  { label: "Galeri", href: "#galeri" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
