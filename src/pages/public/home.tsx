import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const SERVICES = [
  {
    title: 'Pendaftaran & Pertanyaan Kes',
    description:
      'Maklumat awal dokumen sokongan dan tatacara hadir ke kaunter bagi urusan pendaftaran kes.',
    to: '/perkhidmatan',
  },
  {
    title: 'Akuan & Pengesahan Adat',
    description:
      'Rujukan umum proses berkaitan status, pewarisan, atau hal ehwal adat setempat.',
    to: '/perkhidmatan',
  },
  {
    title: 'Jadual & Makluman Sidang',
    description:
      'Hebahan perubahan tarikh, penangguhan, atau notis rasmi sidang mahkamah.',
    to: '/perkhidmatan',
  },
  {
    title: 'Borang & Muat Turun',
    description:
      'Senarai semak dan borang rujukan terkini. Sila sahkan versi terbaru di kaunter.',
    to: '/perkhidmatan',
  },
];

const ANNOUNCEMENTS = [
  {
    id: 1,
    date: 'Terkini',
    title: 'Makluman Waktu Operasi Kaunter',
    excerpt:
      'Sila semak jadual waktu operasi kaunter sepanjang musim perayaan dan cuti umum Negeri Sabah.',
  },
  {
    id: 2,
    date: 'Terkini',
    title: 'Kemas Kini Senarai Semak Dokumen',
    excerpt:
      'Pemohon dinasihatkan memastikan semua dokumen sokongan lengkap sebelum hadir ke pejabat.',
  },
];

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main
      className={`min-h-screen bg-slate-50 text-slate-800 transition-opacity duration-500 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-200">
              Sabah Maju Jaya
            </p>
            <h1 className="text-3xl font-bold leading-tight md:text-4xl">
              Portal Rasmi Mahkamah Anak Negeri Daerah Sandakan
            </h1>
            <p className="mt-4 text-base leading-relaxed text-blue-100 md:text-lg">
              Saluran rujukan maklumat, panduan prosedur, dan perkhidmatan
              berkaitan pentadbiran keadilan adat serta hal ehwal Anak Negeri di
              Daerah Sandakan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/perkhidmatan"
                className="rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-blue-900 shadow-sm transition hover:bg-blue-50"
              >
                Panduan Perkhidmatan
              </Link>
              <Link
                to="/hubungi-kami"
                className="rounded-md border border-blue-200 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600/40"
              >
                Hubungi Pejabat
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Grid */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Perkhidmatan Utama
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Akses pantas kepada maklumat dan panduan urusan awam.
            </p>
          </div>
          <Link
            to="/perkhidmatan"
            className="text-sm font-medium text-blue-700 hover:text-blue-900 hover:underline"
          >
            Lihat semua perkhidmatan &rarr;
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <Link
              key={service.title}
              to={service.to}
              className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-800">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
              <span className="mt-4 inline-block text-xs font-semibold text-blue-700">
                Ketahui lebih lanjut &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Announcements & Overview */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-5">
          {/* Hebahan Terkini */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Hebahan &amp; Makluman Terkini
            </h2>
            <div className="mt-6 space-y-4">
              {ANNOUNCEMENTS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-5"
                >
                  <span className="inline-block rounded bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
                    {item.date}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{item.excerpt}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Mengenai Mahkamah */}
          <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-6 lg:col-span-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Mengenai Mahkamah
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Mahkamah Anak Negeri Daerah Sandakan berperanan sebagai
                institusi rujukan dan penyelesaian perkara berkaitan adat
                istiadat serta perundangan Anak Negeri di peringkat daerah.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Untuk kes yang memerlukan nasihat guaman atau tafsiran statut
                khusus, pemohon disarankan merujuk pegawai bertugas atau agensi
                berkaitan.
              </p>
            </div>
            <div className="mt-6">
              <Link
                to="/mengenai-kami"
                className="inline-block text-sm font-semibold text-blue-700 hover:text-blue-900 hover:underline"
              >
                Maklumat lanjut mengenai kami &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Mahkamah Anak Negeri Daerah Sandakan
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Kompleks / Pejabat Mahkamah Anak Negeri Daerah Sandakan, Sabah
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Waktu Operasi
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Isnin – Jumaat: 8:00 pagi – 5:00 petang
            </p>
            <p className="text-xs text-slate-500">
              (Kecuali cuti umum Negeri Sabah)
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Perhubungan
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Telefon: (masukkan nombor rasmi)
            </p>
            <p className="text-sm text-slate-400">
              E-mel: (masukkan e-mel rasmi)
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Portal Rasmi Mahkamah Anak Negeri
          Daerah Sandakan. Sabah Maju Jaya.
        </div>
      </footer>
    </main>
  );
}
