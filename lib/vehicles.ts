import { photos } from "./images";

// ============================================================
// DATA KENDARAAN DEMONSTRASI.
// Nama model, spesifikasi, dan foto di bawah ini adalah contoh.
// Ganti dengan unit dan data asli showroom Anda.
// ============================================================
export type Category = "Petrol" | "Hybrid" | "Electric";

export type Vehicle = {
  id: string;
  name: string;
  category: Category;
  year: number;
  tagline: string;
  summary: string;
  image: string;
  images: string[];
  figures: { value: string; unit: string; label: string }[];
  performa: [string, string][];
  dimensi: [string, string][];
  fitur: string[];
};

export const categories: ("Semua" | Category)[] = ["Semua", "Petrol", "Hybrid", "Electric"];

export const vehicles: Vehicle[] = [
  {
    id: "vanta-gt",
    name: "Vanta GT",
    category: "Petrol",
    year: 2025,
    tagline: "V12 atmosferik, tanpa kompromi.",
    summary:
      "Grand tourer bermesin V12 yang menjaga karakter klasik: putaran tinggi, suara lepas, dan kemudi yang terasa langsung di tangan.",
    image: photos.white,
    images: [photos.white, photos.taillight, photos.forest],
    figures: [
      { value: "780", unit: "hp", label: "Tenaga puncak" },
      { value: "2,7", unit: "detik", label: "0 sampai 100 km/jam" },
      { value: "350", unit: "km/jam", label: "Kecepatan maksimum" },
    ],
    performa: [
      ["Mesin", "6,5 liter V12 atmosferik"],
      ["Tenaga", "780 hp pada 8.500 rpm"],
      ["Torsi", "720 Nm"],
      ["Transmisi", "Dual clutch 8 percepatan"],
      ["Penggerak", "Roda belakang"],
      ["0 sampai 100 km/jam", "2,7 detik"],
      ["Kecepatan maksimum", "350 km/jam"],
    ],
    dimensi: [
      ["Panjang", "4.780 mm"],
      ["Lebar", "2.020 mm"],
      ["Tinggi", "1.170 mm"],
      ["Jarak sumbu roda", "2.720 mm"],
      ["Bobot kosong", "1.520 kg"],
      ["Velg", "20 inci depan, 21 inci belakang"],
    ],
    fitur: [
      "Monokok serat karbon",
      "Aerodinamika aktif",
      "Rem karbon keramik",
      "Suspensi adaptif",
      "Interior kulit penuh jahitan tangan",
      "Sistem audio 14 speaker",
    ],
  },
  {
    id: "aeris-spyder",
    name: "Aeris Spyder",
    category: "Petrol",
    year: 2025,
    tagline: "Atap terbuka, turbo ganda.",
    summary:
      "Spyder bermesin twin-turbo V8 dengan atap lipat elektrik yang terbuka dalam hitungan detik, dibuat untuk jalan panjang dan matahari sore.",
    image: photos.red,
    images: [photos.red, photos.yellow, photos.taillight],
    figures: [
      { value: "640", unit: "hp", label: "Tenaga puncak" },
      { value: "3,1", unit: "detik", label: "0 sampai 100 km/jam" },
      { value: "330", unit: "km/jam", label: "Kecepatan maksimum" },
    ],
    performa: [
      ["Mesin", "4,0 liter V8 twin-turbo"],
      ["Tenaga", "640 hp pada 6.750 rpm"],
      ["Torsi", "760 Nm"],
      ["Transmisi", "Dual clutch 7 percepatan"],
      ["Penggerak", "Roda belakang"],
      ["0 sampai 100 km/jam", "3,1 detik"],
      ["Kecepatan maksimum", "330 km/jam"],
    ],
    dimensi: [
      ["Panjang", "4.610 mm"],
      ["Lebar", "1.980 mm"],
      ["Tinggi", "1.230 mm"],
      ["Jarak sumbu roda", "2.650 mm"],
      ["Bobot kosong", "1.490 kg"],
      ["Velg", "20 inci"],
    ],
    fitur: [
      "Atap lipat elektrik, terbuka 11 detik",
      "Knalpot dengan mode senyap",
      "Kursi sport berpemanas",
      "Kamera 360 derajat",
      "Pengangkat bagian depan otomatis",
    ],
  },
  {
    id: "meridian-rs",
    name: "Meridian RS",
    category: "Hybrid",
    year: 2026,
    tagline: "Dua sumber tenaga, satu sensasi.",
    summary:
      "Plug-in hybrid dengan V6 turbo dan motor listrik. Berjalan senyap di dalam kota, lalu berubah galak begitu pedal diinjak lebih dalam.",
    image: photos.blackRed,
    images: [photos.blackRed, photos.white, photos.forest],
    figures: [
      { value: "710", unit: "hp", label: "Tenaga gabungan" },
      { value: "3,0", unit: "detik", label: "0 sampai 100 km/jam" },
      { value: "40", unit: "km", label: "Jarak listrik murni" },
    ],
    performa: [
      ["Mesin", "3,0 liter V6 twin-turbo"],
      ["Motor listrik", "1 motor, 190 hp"],
      ["Tenaga gabungan", "710 hp"],
      ["Torsi gabungan", "900 Nm"],
      ["Transmisi", "Otomatis 8 percepatan"],
      ["Penggerak", "Semua roda"],
      ["Kecepatan maksimum", "310 km/jam"],
    ],
    dimensi: [
      ["Panjang", "4.720 mm"],
      ["Lebar", "1.960 mm"],
      ["Tinggi", "1.190 mm"],
      ["Jarak sumbu roda", "2.690 mm"],
      ["Bobot kosong", "1.780 kg"],
      ["Baterai", "18 kWh"],
    ],
    fitur: [
      "Mode listrik murni untuk dalam kota",
      "Pengisian daya 7,4 kW",
      "Penggerak semua roda cerdas",
      "Head-up display",
      "Bagasi 210 liter",
    ],
  },
  {
    id: "korin-e1",
    name: "Korin E1",
    category: "Electric",
    year: 2026,
    tagline: "Tiga motor, nol emisi.",
    summary:
      "Hypercar listrik dengan tiga motor dan vektor torsi di setiap roda belakang. Akselerasinya nyaris tanpa jeda dan nyaris tanpa suara.",
    image: photos.yellow,
    images: [photos.yellow, photos.red, photos.taillight],
    figures: [
      { value: "1.020", unit: "hp", label: "Tenaga puncak" },
      { value: "2,1", unit: "detik", label: "0 sampai 100 km/jam" },
      { value: "520", unit: "km", label: "Jarak tempuh (WLTP)" },
    ],
    performa: [
      ["Penggerak", "3 motor listrik, semua roda"],
      ["Tenaga", "1.020 hp"],
      ["Torsi", "1.400 Nm"],
      ["Baterai", "105 kWh"],
      ["Jarak tempuh", "520 km (WLTP)"],
      ["0 sampai 100 km/jam", "2,1 detik"],
      ["Kecepatan maksimum", "320 km/jam"],
    ],
    dimensi: [
      ["Panjang", "4.900 mm"],
      ["Lebar", "2.040 mm"],
      ["Tinggi", "1.150 mm"],
      ["Jarak sumbu roda", "2.850 mm"],
      ["Bobot kosong", "2.050 kg"],
      ["Velg", "21 inci"],
    ],
    fitur: [
      "Pengisian cepat DC hingga 270 kW",
      "Vektor torsi di tiap roda belakang",
      "Suspensi udara adaptif",
      "Peredam suara kabin aktif",
      "Pembaruan perangkat lunak nirkabel",
    ],
  },
];
