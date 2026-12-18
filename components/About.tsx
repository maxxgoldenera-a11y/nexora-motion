const principles = [
  {
    title: "Seleksi yang ketat",
    text: "Kami memegang koleksi kecil. Setiap unit masuk karena layak, bukan karena stok kosong harus diisi.",
  },
  {
    title: "Informasi yang jelas",
    text: "Spesifikasi, riwayat, dan kondisi unit dijelaskan apa adanya sebelum Anda memutuskan apa pun.",
  },
  {
    title: "Pendampingan pribadi",
    text: "Dari kunjungan pertama sampai serah terima, Anda berbicara dengan orang yang sama.",
  },
];

export default function About() {
  return (
    <section id="tentang" className="border-t border-charcoal-line py-24 md:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-7">
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-tightest md:text-6xl">
            Sedikit unit, standar yang tinggi.
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-lg leading-relaxed text-bone/85">
            NEXORA MOTION adalah lini otomotif dari NEXORA, agensi kreatif
            digital. Kami membawa cara pandang yang sama ke dunia mobil:
            tampilan yang bersih, informasi yang jujur, dan perhatian pada
            detail.
          </p>
          <dl className="mt-12 divide-y divide-charcoal-line border-y border-charcoal-line">
            {principles.map((p) => (
              <div key={p.title} className="py-6">
                <dt className="text-lg font-medium tracking-tight">{p.title}</dt>
                <dd className="mt-2 leading-relaxed text-mute">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
