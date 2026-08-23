import { Link } from 'react-router-dom';
import { Sparkles, Rocket, Target, CheckCircle2, ArrowLeft, ArrowRight, Home, Heart, Award } from 'lucide-react';

export default function Dream() {
  const milestones = [
    {
      phase: 'Fase 1: Fundamental & Keahlian Inti',
      target: 'Menguasai ekosistem Frontend Modern (React, Tailwind CSS, TypeScript, dan Next.js) secara mendalam.',
      status: 'Sedang Berjalan',
      active: true,
    },
    {
      phase: 'Fase 2: Portofolio & Kontribusi Nyata',
      target: 'Membangun aplikasi web fullstack skala produksi, berkontribusi ke open source, dan magang di industri teknologi.',
      status: 'Target Mendatang',
      active: false,
    },
    {
      phase: 'Fase 3: Senior Software Engineer & Tech Innovator',
      target: 'Memimpin arsitektur sistem software inovatif yang memecahkan masalah nyata dan berdampak positif bagi masyarakat.',
      status: 'Visi Jangka Panjang',
      active: false,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      {/* Top Navigation */}
      <div className="mb-6 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Menu Utama</span>
        </Link>
      </div>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-6 sm:p-10 text-white shadow-lg mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-semibold mb-3">
          <Rocket className="w-3.5 h-3.5" />
          <span>Aspirasi & Masa Depan</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
          Cita-Cita & Visi Masa Depan
        </h1>
        <p className="text-white/90 text-sm sm:text-base max-w-2xl leading-relaxed">
          Menjadi seorang <span className="font-bold underline decoration-emerald-300 underline-offset-4">Full Stack Software Engineer & Tech Leader</span> yang mampu menciptakan produk digital inovatif, efisien, dan bermanfaat secara luas.
        </p>
      </div>

      {/* Main Goal Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs mb-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Rencana Strategis & Roadmap Karir</h2>
            <p className="text-xs sm:text-sm text-slate-500">Langkah terstruktur untuk mewujudkan impian di industri teknologi</p>
          </div>
        </div>

        <div className="space-y-4">
          {milestones.map((item, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border transition-all ${
                item.active
                  ? 'bg-emerald-50/50 border-emerald-200'
                  : 'bg-slate-50/70 border-slate-200/70 hover:border-slate-300'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className={`w-5 h-5 ${item.active ? 'text-emerald-600' : 'text-slate-400'}`}
                  />
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">{item.phase}</h3>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full w-fit ${
                    item.active
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 pl-7">{item.target}</p>
            </div>
          ))}
        </div>

        {/* Motivational Card */}
        <div className="mt-6 p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-white/10 text-emerald-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-sm sm:text-base text-white mb-1">Motto Perjalanan</h4>
            <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
              "Keahlian bukan diraih dalam satu malam, melainkan melalui konsistensi menulis kode, keberanian memecahkan masalah, dan kemauan untuk terus belajar hal baru setiap hari."
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/home"
          className="group flex items-center justify-between p-5 rounded-2xl bg-white hover:bg-blue-50/40 border border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Lihat Profil</div>
              <div className="text-slate-900 font-bold text-sm sm:text-base">Ke Halaman Home</div>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          to="/hobby"
          className="group flex items-center justify-between p-5 rounded-2xl bg-white hover:bg-purple-50/40 border border-slate-200 hover:border-purple-200 shadow-sm hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Lihat Hobi</div>
              <div className="text-slate-900 font-bold text-sm sm:text-base">Ke Halaman Hobby</div>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>
    </div>
  );
}
