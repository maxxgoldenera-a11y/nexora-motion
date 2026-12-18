// ============================================================
// PENGATURAN SITUS.
// Data kontak sengaja KOSONG sampai Anda mengisi data asli.
// Bagian kontak di situs hanya muncul jika datanya terisi.
// ============================================================
export const site = {
  name: "NEXORA MOTION",
  parent: "NEXORA",
  parentUrl: "https://rakhacassiusmaxwell-web.github.io/Nexora-Website/",
  tagline: "Beyond The Drive.",
  // Nomor WhatsApp format internasional tanpa + atau spasi.
  // Contoh Indonesia: 6281234567890 (62 menggantikan 0 di depan). "" = nonaktif.
  whatsapp: "",
  // Email tujuan inquiry. "" = nonaktif.
  email: "",
  // Alamat dan jam buka showroom. "" = tidak ditampilkan.
  address: "",
  hours: "",
};

export const navLinks = [
  { label: "Collection", href: "#koleksi" },
  { label: "Experience", href: "#detail" },
  { label: "About", href: "#tentang" },
  { label: "Contact", href: "#kontak" },
];

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
