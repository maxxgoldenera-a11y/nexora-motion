import SafeImage from "./SafeImage";
import type { Vehicle } from "@/lib/vehicles";

type Props = {
  vehicle: Vehicle;
  index?: number;
  className?: string;
  priority?: boolean;
};

// Menampilkan foto kendaraan. Bila belum ada foto, tampil panel tipografi
// yang disengaja (bukan gambar rusak) dan jujur bahwa foto belum ditambahkan.
export default function VehicleVisual({ vehicle, index = 0, className = "", priority = false }: Props) {
  const photo = vehicle.photos[index] ?? vehicle.photos[0];

  if (photo) {
    return (
      <div className={`relative overflow-hidden bg-charcoal ${className}`}>
        <SafeImage
          src={photo.src}
          alt={`${vehicle.name}. ${photo.alt}`}
          priority={priority}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${vehicle.name}. Photography has not been added yet.`}
      className={`relative flex flex-col justify-between overflow-hidden border border-charcoal-line bg-charcoal p-6 md:p-10 ${className}`}
    >
      <p className="label">{vehicle.manufacturer}</p>
      <div>
        <p className="num text-[clamp(2.5rem,9vw,7rem)] font-semibold uppercase leading-[0.95] tracking-tightest text-bone/[0.12]">
          {vehicle.model}
        </p>
        <p className="mt-4 text-sm text-mute">Photography to be added</p>
      </div>
    </div>
  );
}
