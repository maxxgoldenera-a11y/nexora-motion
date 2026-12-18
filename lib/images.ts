// ============================================================
// GAMBAR DEMONSTRASI (Unsplash License, bebas dipakai).
// Untuk mengganti dengan foto Anda sendiri: unggah foto ke folder
// public/images/ lalu ubah nilai di bawah, contoh: "/images/hero.jpg"
// ============================================================
const unsplash = (id: string, w = 1800) =>
  `https://unsplash.com/photos/${id}/download?w=${w}`;

export const photos = {
  forest: unsplash("jGWIvX7qU_A", 2200),
  white: unsplash("DnarAXUWPKM"),
  yellow: unsplash("i0owkixGoWk"),
  red: unsplash("_TOD6rYQ48I"),
  blackRed: unsplash("aTX_bRaOZnA"),
  taillight: unsplash("Hf3DDEXNdxY"),
  gt3rs: unsplash("DiPCRcx4OMQ"),
};
