import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Laptop, Code2, Compass, CheckCircle } from 'lucide-react';

export default function Home() {
  const tools = [
    { name: 'React', desc: 'Library antarmuka berbasis komponen' },
    { name: 'Tailwind CSS', desc: 'Sistem utilitas desain cepat & presisi' },
    { name: 'JavaScript (ES6+)', desc: 'Logika pemrograman modern & asinkron' },
    { name: 'Vite', desc: 'Build tool generasi baru super kencang' },
    { name: 'React Router', desc: 'Manajemen rute & navigasi sisi klien' },
    { name: 'Git & GitHub', desc: 'Kontrol versi & manajemen kolaborasi' },
  ];

  const focusPoints = [
    {
      title: 'Struktur Komponen Rapi',
      detail: 'Memecah kode ke dalam bagian-bagian mandiri yang mudah dirawat (maintainable).',
    },
    {
      title: 'Desain Responsif Sejati',
      detail: 'Menjamin kenyamanan baca di ponsel pintar hingga layar monitor resolusi tinggi.',
    },
    {
      title: 'Performa & Aksesibilitas',
      detail: 'Mengutamakan hierarki visual yang jelas, waktu muat instan, dan semantik HTML yang benar.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      
      {/* Top Back Navigation */}
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition-colors bg-white px-3.5 py-1.5 rounded-lg border border-zinc-200 shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Menu Utama</span>
        </Link>
      </div>

      {/* Main Hero & Profile Intro */}
      <div className="bg-white rounded-2xl border border-zinc-200/90 p-6 sm:p-10 mb-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Mahasiswa Aktif • Angkatan 2024/2026</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
              Arkha BW
            </h1>

            <div className="flex items-center gap-2 text-zinc-700 font-semibold text-sm sm:text-base">
              <BookOpen className="w-4 h-4 text-zinc-900" />
              <span>Teknik Informatika — Konsentrasi Web Development & Multimedia</span>
            </div>

            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed max-w-2xl pt-2">
              Halo, saya Arkha. Saya mendalami dunia rekayasa antarmuka web dengan fokus utama pada pembuatan aplikasi web modern yang fungsional, estetik, dan nyaman digunakan. Melalui praktikum ini, saya mengeksplorasi integrasi antara arsitektur komponen React dengan styling utility-first dari Tailwind CSS.
            </p>
          </div>

          {/* Minimalist Profile Monogram Card */}
          <div className="w-full md:w-56 p-5 bg-zinc-50 rounded-xl border border-zinc-200 flex flex-col justify-between self-stretch">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-lg bg-zinc-900 text-white flex items-center justify-center font-mono font-bold text-lg">
                AB
              </div>
              <div>
                <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Peran Saat Ini</div>
                <div className="text-xs font-bold text-zinc-900 mt-0.5">Frontend Developer Learner</div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Lokasi</div>
                <div className="text-xs font-bold text-zinc-900 mt-0.5">Indonesia</div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 mt-4">
              <span className="text-[11px] font-mono text-emerald-700 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                Siap Berkolaborasi
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Bento Grid: Tools & Principles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        
        {/* Tech Stack List (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200/90 p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 mb-5">
            <Code2 className="w-4 h-4 text-zinc-900" />
            <h2 className="text-lg font-bold text-zinc-900">Perangkat & Ekosistem Utama</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tools.map((tool, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-zinc-50/80 border border-zinc-200/80 flex flex-col justify-between"
              >
                <div className="font-mono text-xs font-bold text-zinc-900">{tool.name}</div>
                <div className="text-xs text-zinc-500 mt-1 leading-snug">{tool.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Principles / Approach (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-zinc-200/90 p-6 sm:p-8 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Laptop className="w-4 h-4 text-zinc-900" />
              <h2 className="text-lg font-bold text-zinc-900">Prinsip Pengerjaan</h2>
            </div>

            <div className="space-y-4">
              {focusPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-zinc-800 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-zinc-900">{point.title}</h3>
                    <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">{point.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-100">
            <p className="text-[11px] font-mono text-zinc-400">
              Prinsip dasar yang diterapkan dalam proyek Pertemuan 9.
            </p>
          </div>
        </div>

      </div>

      {/* Specific CTAs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/hobby"
          className="group p-5 bg-white rounded-xl border border-zinc-200/90 hover:border-zinc-900 shadow-xs flex items-center justify-between transition-all"
        >
          <div>
            <div className="text-[11px] font-mono text-zinc-400">Navigasi Lanjutan (02)</div>
            <div className="text-sm font-bold text-zinc-900 mt-0.5">Eksplorasi Hobi & Minat</div>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          to="/dream"
          className="group p-5 bg-white rounded-xl border border-zinc-200/90 hover:border-zinc-900 shadow-xs flex items-center justify-between transition-all"
        >
          <div>
            <div className="text-[11px] font-mono text-zinc-400">Navigasi Lanjutan (03)</div>
            <div className="text-sm font-bold text-zinc-900 mt-0.5">Visi & Roadmap Karir</div>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>

    </div>
  );
}
