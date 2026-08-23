import { Link } from 'react-router-dom';
import { ArrowUpRight, User, Heart, Sparkles, Terminal, Layers } from 'lucide-react';

export default function MainMenu() {
  const routes = [
    {
      id: '01',
      tag: 'IDENTITAS',
      title: 'Profil & Latar Belakang',
      description: 'Data diri, fokus bidang studi Teknik Informatika, serta keahlian teknis dalam ekosistem frontend modern.',
      to: '/home',
      cta: 'Buka Lembar Profil',
      accentBorder: 'hover:border-zinc-900',
      badgeColor: 'bg-zinc-100 text-zinc-800',
      icon: User,
    },
    {
      id: '02',
      tag: 'EKSPLORASI',
      title: 'Minat & Eksplorasi Hobi',
      description: 'Eksperimen antarmuka web, eksplorasi estetika desain visual, game strategi taktis, hingga kurasi audio penunjang fokus.',
      to: '/hobby',
      cta: 'Lihat Catatan Eksplorasi',
      accentBorder: 'hover:border-purple-600',
      badgeColor: 'bg-purple-50 text-purple-900',
      icon: Heart,
    },
    {
      id: '03',
      tag: 'ROADMAP',
      title: 'Visi & Sasaran Karir',
      description: 'Langkah terstruktur jangka pendek hingga panjang menuju peran Full Stack Software Engineer profesional.',
      to: '/dream',
      cta: 'Pelajari Roadmap Karir',
      accentBorder: 'hover:border-emerald-700',
      badgeColor: 'bg-emerald-50 text-emerald-900',
      icon: Sparkles,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      
      {/* Editorial Header Section */}
      <div className="mb-14 sm:mb-16 border-b border-zinc-200 pb-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-zinc-200/80 text-zinc-800 tracking-wider uppercase">
            Pertemuan 09
          </span>
          <span className="text-zinc-300">•</span>
          <span className="font-mono text-xs text-zinc-500">Routing SPA & Tailwind CSS</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 tracking-tight max-w-3xl leading-[1.15]">
          Navigasi Proyek Praktikum Frontend & Eksplorasi Komponen
        </h1>

        <p className="mt-5 text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
          Studi implementasi antarmuka deklaratif menggunakan React dan Tailwind CSS. Pilih salah satu modul rute di bawah untuk meninjau data profil, minat, atau peta jalan karir.
        </p>

        {/* Technical specs pill */}
        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 bg-white border border-zinc-200 px-3 py-1.5 rounded-md">
            <Terminal className="w-3.5 h-3.5 text-zinc-700" />
            <span>React Router DOM v7</span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 bg-white border border-zinc-200 px-3 py-1.5 rounded-md">
            <Layers className="w-3.5 h-3.5 text-zinc-700" />
            <span>Tailwind CSS Utility Engine</span>
          </div>
        </div>
      </div>

      {/* Asymmetrical Navigation Deck */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {routes.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              to={item.to}
              className={`group flex flex-col justify-between p-6 sm:p-7 bg-white rounded-2xl border border-zinc-200/90 shadow-xs hover:shadow-md transition-all duration-200 ${item.accentBorder}`}
            >
              <div>
                {/* Header Card: Number + Tag */}
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-sm font-bold text-zinc-400 group-hover:text-zinc-900 transition-colors">
                    {item.id}
                  </span>
                  <span className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full ${item.badgeColor}`}>
                    {item.tag}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4 text-zinc-700" />
                  <h2 className="text-xl font-bold text-zinc-900 tracking-tight group-hover:text-zinc-900">
                    {item.title}
                  </h2>
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>

              {/* Action Button Label */}
              <div className="mt-8 pt-5 border-t border-zinc-100 flex items-center justify-between text-xs font-bold text-zinc-900 group-hover:translate-x-0.5 transition-transform">
                <span>{item.cta}</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Notes / Footer Context */}
      <div className="p-6 bg-zinc-100/70 rounded-2xl border border-zinc-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-bold text-sm text-zinc-900">Transisi Instan Tanpa Muat Ulang</h3>
          <p className="text-xs text-zinc-600 mt-0.5">
            Semua tautan dikendalikan oleh komponen React Router DOM untuk memastikan pengalaman Single Page Application (SPA) yang mulus.
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-zinc-500 whitespace-nowrap bg-white px-3 py-1.5 rounded-md border border-zinc-200">
          Client Routing Active
        </span>
      </div>

    </div>
  );
}
