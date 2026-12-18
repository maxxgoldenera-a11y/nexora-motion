import { photos } from "./images";

// ============================================================
// KOLEKSI DEMONSTRASI.
// Spesifikasi dicocokkan dengan sumber resmi pabrikan (lihat sourceUrl).
// Semua listing di sini adalah DEMONSTRASI, bukan stok yang dijual.
// Foto: isi photos[] dengan foto yang benar-benar sesuai modelnya.
// Jika photos kosong, situs menampilkan panel tipografi (bukan gambar rusak).
// ============================================================
export type Photo = { src: string; alt: string; view: "Exterior" | "Interior" };
export type Figure = { label: string; value: string; unit: string };
export type SpecGroup = { title: string; rows: [string, string][] };

export type Vehicle = {
  id: string;
  name: string;
  manufacturer: string;
  model: string;
  year: string;
  category: string;
  tagline: string;
  overview: string;
  engine: string;
  figures: Figure[];
  groups: SpecGroup[];
  photos: Photo[];
  photoNote?: string;
  sourceUrl: string;
  sourceLabel: string;
};

export const vehicles: Vehicle[] = [
  {
    id: "lamborghini-revuelto",
    name: "Lamborghini Revuelto",
    manufacturer: "Lamborghini",
    model: "Revuelto",
    year: "2023",
    category: "Hybrid V12 Super Sports Car",
    tagline: "Three motors. One V12.",
    overview:
      "Lamborghini's hybrid V12 flagship pairs a naturally aspirated 6.5-litre V12 with three electric motors and an eight-speed dual-clutch gearbox, with a fully electric drive mode available.",
    engine: "6.5 L V12 + 3 electric motors",
    figures: [
      { label: "Power output", value: "1,015", unit: "CV" },
      { label: "0 to 100 km/h", value: "2.5", unit: "s" },
      { label: "Top speed", value: ">350", unit: "km/h" },
    ],
    groups: [
      {
        title: "Performance",
        rows: [
          ["Combined power", "1,015 CV (747 kW)"],
          ["0 to 100 km/h", "2.5 s"],
          ["Top speed", ">350 km/h"],
          ["Electric-only top speed", "140 km/h"],
        ],
      },
      {
        title: "Powertrain",
        rows: [
          ["Engine", "V12, naturally aspirated"],
          ["Displacement", "6,498.5 cm³"],
          ["Electric motors", "3"],
          ["Transmission", "8-speed dual-clutch"],
          ["Drive", "All-wheel drive"],
        ],
      },
    ],
    photos: [],
    photoNote: "Official photography has not been added yet.",
    sourceUrl: "https://www.lamborghini.com/models/revuelto",
    sourceLabel: "lamborghini.com",
  },
  {
    id: "lamborghini-aventador-svj",
    name: "Lamborghini Aventador SVJ",
    manufacturer: "Lamborghini",
    model: "Aventador SVJ",
    year: "2018 to 2021",
    category: "V12 Super Sports Car",
    tagline: "Limited to 900 units.",
    overview:
      "A track-focused Aventador with a naturally aspirated V12, four-wheel drive, four-wheel steering and active aerodynamics (ALA 2.0). Production was limited to 900 units.",
    engine: "6.5 L V12, naturally aspirated",
    figures: [
      { label: "Power output", value: "770", unit: "CV" },
      { label: "0 to 100 km/h", value: "2.8", unit: "s" },
      { label: "Top speed", value: ">350", unit: "km/h" },
    ],
    groups: [
      {
        title: "Performance",
        rows: [
          ["Power", "770 CV (566 kW) at 8,500 rpm"],
          ["Torque", "720 Nm at 6,750 rpm"],
          ["0 to 100 km/h", "2.8 s"],
          ["0 to 200 km/h", "8.6 s"],
          ["Top speed", ">350 km/h"],
        ],
      },
      {
        title: "Powertrain and chassis",
        rows: [
          ["Engine", "V12, naturally aspirated"],
          ["Displacement", "6,498 cm³"],
          ["Transmission", "7-speed ISR"],
          ["Drive", "Four-wheel drive"],
          ["Steering", "Four-wheel steering"],
          ["Aerodynamics", "ALA 2.0 active aero"],
        ],
      },
    ],
    photos: [
      { src: photos.white, alt: "White Lamborghini Aventador on the road", view: "Exterior" },
      { src: photos.blackRed, alt: "Black and red Lamborghini Aventador SV, rear left", view: "Exterior" },
    ],
    photoNote: "Illustrative photography of the Aventador family. Not this exact car.",
    sourceUrl: "https://www.lamborghini.com/en-en/models/aventador/aventador-svj",
    sourceLabel: "lamborghini.com",
  },
  {
    id: "porsche-911-gt3-rs",
    name: "Porsche 911 GT3 RS",
    manufacturer: "Porsche",
    model: "911 GT3 RS",
    year: "2022 to 2025",
    category: "Track-focused Sports Car",
    tagline: "9,000 rpm. No turbo.",
    overview:
      "A rear-wheel-drive, track-focused 911 built around a 4.0-litre naturally aspirated flat-six that revs to 9,000 rpm, paired with Porsche's dual-clutch PDK.",
    engine: "4.0 L flat-six, naturally aspirated",
    figures: [
      { label: "Power output", value: "525", unit: "PS" },
      { label: "0 to 100 km/h", value: "3.2", unit: "s" },
      { label: "Top speed", value: "296", unit: "km/h" },
    ],
    groups: [
      {
        title: "Performance",
        rows: [
          ["Power", "525 PS (386 kW) at 8,500 rpm"],
          ["Torque", "465 Nm at 6,300 rpm"],
          ["Maximum engine speed", "9,000 rpm"],
          ["0 to 100 km/h", "3.2 s"],
          ["0 to 200 km/h", "10.6 s"],
          ["Top speed", "296 km/h"],
        ],
      },
      {
        title: "Powertrain and dimensions",
        rows: [
          ["Engine", "Six-cylinder boxer, naturally aspirated"],
          ["Displacement", "3,996 cm³"],
          ["Transmission", "PDK dual-clutch"],
          ["Drive", "Rear-wheel drive"],
          ["Length x width x height", "4,572 x 2,027 x 1,322 mm"],
          ["Unladen weight (DIN)", "1,450 kg"],
        ],
      },
    ],
    photos: [{ src: photos.gt3rs, alt: "Close-up of a Porsche GT3 RS", view: "Exterior" }],
    photoNote: "Photography by an independent photographer. Not a specific unit for sale.",
    sourceUrl: "https://www.porsche.com/international/models/911/911-gt3-rs/911-gt3-rs/",
    sourceLabel: "porsche.com",
  },
  {
    id: "porsche-911-turbo-s",
    name: "Porsche 911 Turbo S",
    manufacturer: "Porsche",
    model: "911 Turbo S",
    year: "2025",
    category: "Hybrid Sports Car",
    tagline: "The most powerful 911 yet.",
    overview:
      "The top 911 pairs a 3.6-litre twin-turbo flat-six with a lightweight T-Hybrid system: two electric turbochargers and an electric motor inside the PDK. Porsche calls it the most powerful production 911 to date.",
    engine: "3.6 L twin-turbo flat-six, T-Hybrid",
    figures: [
      { label: "System output", value: "711", unit: "PS" },
      { label: "0 to 100 km/h", value: "2.5", unit: "s" },
      { label: "Top speed", value: "322", unit: "km/h" },
    ],
    groups: [
      {
        title: "Performance",
        rows: [
          ["System power", "711 PS (523 kW) at 6,500 rpm"],
          ["System torque", "800 Nm at 2,300 to 6,000 rpm"],
          ["0 to 100 km/h", "2.5 s"],
          ["0 to 200 km/h", "8.4 s"],
          ["Top speed", "322 km/h"],
        ],
      },
      {
        title: "Powertrain and dimensions",
        rows: [
          ["Engine", "Six-cylinder boxer, twin-turbo"],
          ["Displacement", "3.6 L"],
          ["Hybrid system", "T-Hybrid, 400 V, 2 electric turbochargers"],
          ["Electric motor", "188 Nm, up to 60 kW"],
          ["Transmission", "PDK dual-clutch"],
          ["Length x width x height", "4,551 x 1,900 x 1,305 mm"],
          ["Wheelbase", "2,450 mm"],
        ],
      },
    ],
    photos: [],
    photoNote: "Official photography has not been added yet.",
    sourceUrl: "https://newsroom.porsche.com/en/press-kits/pfv-porsche-911-turbo-s/Highlights.html",
    sourceLabel: "porsche.com newsroom",
  },
];
