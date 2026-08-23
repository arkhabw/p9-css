import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Target, CheckCircle2, Compass, Award, GitBranch } from 'lucide-react';

export default function Dream() {
  const roadmap = [
    {
      phase: 'Fase 01',
      title: 'Fondasi Teknis & Pemahaman Arsitektur Modern',
      status: 'Sedang Dijalani',
      active: true,
      points: [
        'Memahami arsitektur Single Page Application (SPA) dan optimasi Virtual DOM pada React.',
        'Menguasai utility-first styling menggunakan Tailwind CSS untuk konsistensi sistem desain.',
        'Membangun portofolio interaktif dengan kode bersih dan standar git yang rapi.',
      ],
    },
    {
      phase: 'Fase 02',
      title: 'Proyek Skala Riil & Pengalaman Kolaborasi Industri',
      status: 'Target Mendatang',
      active: false,
      points: [
        'Membangun aplikasi full-stack dengan integrasi API, database, dan sistem autentikasi aman.',
        'Mengikuti program magang atau kerja sama tim untuk memahami ritme sprint di industri.',
        'Berkontribusi aktif dalam repositori open-source dan komunitas teknologi.',
      ],
    },
    {
      phase: 'Fase 03',
      title: 'Full Stack Software Engineer & Engineering Leadership',
      status: 'Visi Jangka Panjang',
      active: false,
      points: [
        'Merancang arsitektur sistem perangkat lunak yang efisien, handal, dan mudah dikembangkan.',
        'Membimbing rekan tim yunior serta mengedepankan praktik terbaik (clean code & testing).',
        'Menciptakan produk digital mandiri yang memberi solusi nyata bagi masyarakat.',
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      
      {/* Top Navigation */}
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition-colors bg-white px-3.5 py-1.5 rounded-lg border border-zinc-200 shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Menu Utama</span>
        </Link>
      </div>

      {/* Header Section */}
      <div className="border-b border-zinc-200 pb-10 mb-12">
        <div className="flex items-center gap-2 mb-3">
          <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-900 uppercase tracking-wider">
            Rute 03 / Roadmap
          </span>
          <span className="text-zinc-300">•</span>
          <span className="font-mono text-xs text-zinc-500">Aspirasi Profesional</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight max-w-3xl">
          Peta Jalan Menuju Full Stack Software Engineer Profesional
        </h1>

        <p className="mt-4 text-base text-zinc-600 max-w-2xl leading-relaxed">
          Bukan sekadar mengejar gelar jabatan, melainkan komitmen bertahap untuk membangun pemahaman teknis yang mendalam, etos kerja tim yang solid, serta kemampuan menyelesaikan masalah riil melalui teknologi.
        </p>
      </div>

      {/* Target Definition Banner */}
      <div className="bg-zinc-900 text-white rounded-2xl p-6 sm:p-8 mb-10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider">
            Sasaran Karir Utama
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Lead Software Engineer & Creative Technologist
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
            Fokus pada rekayasa web mutakhir yang menghubungkan kecanggihan performa backend dengan keindahan interaksi frontend.
          </p>
        </div>

        <div className="p-4 bg-zinc-800/80 rounded-xl border border-zinc-700/80 text-center md:text-right shrink-0">
          <div className="text-xs font-mono text-zinc-400">Komitmen Belajar</div>
          <div className="text-lg font-bold text-white mt-0.5">Konsisten Harian</div>
        </div>
      </div>

      {/* Structured Roadmap Timeline */}
      <div className="space-y-6 mb-12">
        {roadmap.map((item, idx) => (
          <div
            key={idx}
            className={`p-6 sm:p-8 rounded-2xl border transition-all ${
              item.active
                ? 'bg-white border-zinc-900 shadow-sm'
                : 'bg-white/80 border-zinc-200/90 hover:border-zinc-300'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md ${
                    item.active ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-700'
                  }`}
                >
                  {item.phase}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-zinc-900 tracking-tight">
                  {item.title}
                </h3>
              </div>

              <span
                className={`text-[11px] font-mono font-semibold px-3 py-1 rounded-full w-fit ${
                  item.active
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-zinc-100 text-zinc-500'
                }`}
              >
                {item.status}
              </span>
            </div>

            <ul className="space-y-2 pt-2 border-t border-zinc-100">
              {item.points.map((point, pIdx) => (
                <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      item.active ? 'text-zinc-900' : 'text-zinc-400'
                    }`}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Ethos Quote Note */}
      <div className="p-6 bg-zinc-100/70 rounded-2xl border border-zinc-200 mb-10">
        <div className="flex items-start gap-3.5">
          <Award className="w-5 h-5 text-zinc-900 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-mono font-bold text-zinc-900 uppercase tracking-wider mb-1">
              Catatan Refleksi
            </h4>
            <p className="text-xs sm:text-sm text-zinc-600 italic leading-relaxed">
              "Keahlian teknis adalah modal awal, namun konsistensi, kemauan mendengar masukan, serta kejujuran dalam memecahkan masalah adalah hal yang menjadikan karya kita bermakna bagi orang lain."
            </p>
          </div>
        </div>
      </div>

      {/* Cross Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/home"
          className="group p-5 bg-white rounded-xl border border-zinc-200/90 hover:border-zinc-900 shadow-xs flex items-center justify-between transition-all"
        >
          <div>
            <div className="text-[11px] font-mono text-zinc-400">Navigasi Rute 01</div>
            <div className="text-sm font-bold text-zinc-900 mt-0.5">Tinjau Profil Pengembang</div>
          </div>
          <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:-translate-x-1 transition-all" />
        </Link>

        <Link
          to="/hobby"
          className="group p-5 bg-white rounded-xl border border-zinc-200/90 hover:border-zinc-900 shadow-xs flex items-center justify-between transition-all"
        >
          <div>
            <div className="text-[11px] font-mono text-zinc-400">Navigasi Rute 02</div>
            <div className="text-sm font-bold text-zinc-900 mt-0.5">Lihat Catatan Eksplorasi</div>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>

    </div>
  );
}
