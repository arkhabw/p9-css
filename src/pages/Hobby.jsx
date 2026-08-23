import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Code, Palette, Gamepad2, Headphones } from 'lucide-react';

export default function Hobby() {
  const hobbies = [
    {
      num: '01',
      title: 'Eksperimen Web UI & Micro-interactions',
      category: 'Teknikal & Logika',
      desc: 'Bukan sekadar menulis kode HTML/CSS, tapi mencari ritme transisi yang halus, hierarki layout yang seimbang, dan struktur komponen React yang bersih. Menikmati proses mengubah ide desain abstrak menjadi aplikasi web yang responsif dan interaktif.',
      icon: Code,
      tags: ['React', 'Tailwind', 'CSS Architecture', 'UI Prototyping'],
    },
    {
      num: '02',
      title: 'Eksplorasi Tipografi & Tata Letak Visual',
      category: 'Estetika & Desain',
      desc: 'Membedah kombinasi font, proporsi whitespace, dan palet warna netral yang menonjolkan konten utama. Terinspirasi dari gaya desain majalah modern, desain arsitektur, dan prinsip Swiss typography yang minimalis namun tegas.',
      icon: Palette,
      tags: ['Type Pairing', 'Editorial Layout', 'Minimalism', 'Figma'],
    },
    {
      num: '03',
      title: 'Gaming Strategi & Analisis Taktik',
      category: 'Fokus & Refleks',
      desc: 'Bermain game berbasis strategi kompetitif untuk melatih cara berpikir analitis di bawah batasan waktu, adaptasi taktik, serta koordinasi tim yang efektif. Memberikan ruang istirahat aktif sekaligus mengasah ketajaman fokus.',
      icon: Gamepad2,
      tags: ['Strategy Games', 'Teamwork', 'Quick Decision', 'Pattern Analysis'],
    },
    {
      num: '04',
      title: 'Kurasi Audio & Musik Ambient',
      category: 'Flow & Relaksasi',
      desc: 'Mendengarkan beragam genre musik dari synthwave, lo-fi, hingga instrumental ambient untuk membangun suasana fokus optimal saat melakukan sesi coding atau membaca dokumentasi teknis.',
      icon: Headphones,
      tags: ['Focus Flow', 'Deep Work', 'Ambient Audio', 'Creativity Booster'],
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

      {/* Header Editorial */}
      <div className="border-b border-zinc-200 pb-10 mb-12">
        <div className="flex items-center gap-2 mb-3">
          <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-purple-100 text-purple-900 uppercase tracking-wider">
            Rute 02 / Eksplorasi
          </span>
          <span className="text-zinc-300">•</span>
          <span className="font-mono text-xs text-zinc-500">Minat & Kebiasaan Produktif</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight max-w-2xl">
          Aktivitas, Eksplorasi Kreatif, dan Sumber Inspirasi
        </h1>

        <p className="mt-4 text-base text-zinc-600 max-w-2xl leading-relaxed">
          Kumpulan kegiatan yang mengisi waktu luang di luar rutinitas kuliah, menjaga keseimbangan antara logika pemrograman dan kepekaan estetika visual.
        </p>
      </div>

      {/* Asymmetric Magazine List */}
      <div className="space-y-6 mb-12">
        {hobbies.map((hobby) => {
          const Icon = hobby.icon;
          return (
            <div
              key={hobby.num}
              className="bg-white rounded-2xl border border-zinc-200/90 p-6 sm:p-8 shadow-xs hover:border-zinc-400 transition-all flex flex-col md:flex-row md:items-start justify-between gap-6"
            >
              {/* Left Column: Number & Icon */}
              <div className="flex items-center md:flex-col md:items-start gap-4 md:w-36 shrink-0">
                <span className="font-mono text-2xl sm:text-3xl font-extrabold text-zinc-300">
                  {hobby.num}
                </span>
                <div className="w-10 h-10 rounded-xl bg-zinc-100 border border-zinc-200 text-zinc-800 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              {/* Middle Column: Title & Description */}
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-zinc-900 tracking-tight">
                    {hobby.title}
                  </h2>
                  <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700">
                    {hobby.category}
                  </span>
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed max-w-2xl">
                  {hobby.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {hobby.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-mono text-zinc-500 bg-zinc-50 border border-zinc-200 px-2.5 py-1 rounded-md"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cross Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/home"
          className="group p-5 bg-white rounded-xl border border-zinc-200/90 hover:border-zinc-900 shadow-xs flex items-center justify-between transition-all"
        >
          <div>
            <div className="text-[11px] font-mono text-zinc-400">Navigasi Sebelumnya (01)</div>
            <div className="text-sm font-bold text-zinc-900 mt-0.5">Tinjau Profil Pengembang</div>
          </div>
          <ArrowLeft className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:-translate-x-1 transition-all" />
        </Link>

        <Link
          to="/dream"
          className="group p-5 bg-white rounded-xl border border-zinc-200/90 hover:border-zinc-900 shadow-xs flex items-center justify-between transition-all"
        >
          <div>
            <div className="text-[11px] font-mono text-zinc-400">Navigasi Lanjutan (03)</div>
            <div className="text-sm font-bold text-zinc-900 mt-0.5">Baca Roadmap & Cita-Cita</div>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>

    </div>
  );
}
