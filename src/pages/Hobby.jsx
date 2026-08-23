import { Link } from 'react-router-dom';
import { Heart, Code, Palette, Gamepad2, Headphones, ArrowLeft, ArrowRight, Sparkles, Home } from 'lucide-react';

export default function Hobby() {
  const hobbies = [
    {
      title: 'Web & Software Exploration',
      icon: Code,
      category: 'Teknologi',
      color: 'from-blue-500 to-indigo-600',
      bgLight: 'bg-blue-50 text-blue-700 border-blue-100',
      description: 'Senang bereksperimen dengan teknologi frontend terbaru, mencoba framework CSS seperti Tailwind, dan membangun mini-project web interaktif.',
    },
    {
      title: 'UI/UX & Desain Grafis',
      icon: Palette,
      category: 'Kreativitas',
      color: 'from-pink-500 to-rose-600',
      bgLight: 'bg-pink-50 text-pink-700 border-pink-100',
      description: 'Menemukan kombinasi warna, tipografi, dan tata letak yang proporsional untuk menciptakan pengalaman visual antarmuka yang bersih dan intuitif.',
    },
    {
      title: 'Gaming & Strategic Play',
      icon: Gamepad2,
      category: 'Hiburan & Fokus',
      color: 'from-purple-500 to-indigo-600',
      bgLight: 'bg-purple-50 text-purple-700 border-purple-100',
      description: 'Bermain game berbasis strategi dan teka-teki untuk melatih pemecahan masalah secara cepat, kerja sama tim, dan ketangkasan kognitif.',
    },
    {
      title: 'Musik & Multimedia Creation',
      icon: Headphones,
      category: 'Inspirasi',
      color: 'from-amber-500 to-orange-600',
      bgLight: 'bg-amber-50 text-amber-700 border-amber-100',
      description: 'Mendengarkan beragam genre musik untuk meningkatkan produktivitas serta mengeksplorasi penyuntingan media audio-visual.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      {/* Top Navigation */}
      <div className="mb-6 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Menu Utama</span>
        </Link>
      </div>

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 rounded-3xl p-6 sm:p-10 text-white shadow-lg mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-semibold mb-3">
          <Heart className="w-3.5 h-3.5 fill-current" />
          <span>Minat & Kegemaran</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
          Hobi & Passion Saya
        </h1>
        <p className="text-white/90 text-sm sm:text-base max-w-2xl leading-relaxed">
          Berikut adalah beberapa kegiatan yang selalu memberikan energi positif, memicu kreativitas, serta mengasah keterampilan logika dan estetika setiap harinya.
        </p>
      </div>

      {/* Hobbies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {hobbies.map((hobby, index) => {
          const Icon = hobby.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${hobby.color} text-white flex items-center justify-center shadow-xs`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${hobby.bgLight}`}>
                    {hobby.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{hobby.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{hobby.description}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 text-xs font-medium text-purple-600 flex items-center gap-1">
                <span>Hobi #{index + 1}</span>
              </div>
            </div>
          );
        })}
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
          to="/dream"
          className="group flex items-center justify-between p-5 rounded-2xl bg-white hover:bg-emerald-50/40 border border-slate-200 hover:border-emerald-200 shadow-sm hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Lihat Cita-Cita</div>
              <div className="text-slate-900 font-bold text-sm sm:text-base">Ke Halaman Dream</div>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>
    </div>
  );
}
