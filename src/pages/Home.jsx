import { Link } from 'react-router-dom';
import { User, GraduationCap, FileText, Code2, ArrowLeft, ArrowRight, Sparkles, Heart } from 'lucide-react';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      {/* Top Breadcrumb / Back Link */}
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Menu Utama</span>
        </Link>
      </div>

      {/* Main Profile Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-200/80 mb-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 text-center sm:text-left">
          {/* Avatar / Photo placeholder */}
          <div className="relative">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md text-3xl font-black">
              AB
            </div>
            <span className="absolute -bottom-2 -right-2 px-2.5 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full border-2 border-white shadow-xs">
              Active
            </span>
          </div>

          {/* Core Info */}
          <div className="flex-1 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
              <User className="w-3.5 h-3.5" />
              <span>Profil Pengembang</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Arkha BW
            </h1>
            <div className="flex items-center justify-center sm:justify-start gap-2 text-indigo-600 font-semibold text-sm sm:text-base">
              <GraduationCap className="w-5 h-5" />
              <span>Teknik Informatika / Multimedia Web Development</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base pt-2">
              Halo! Saya adalah seorang mahasiswa yang antusias dalam bidang pengembangan web modern, rekayasa antarmuka pengguna (Frontend Development), dan eksplorasi teknologi multimedia interaktif. Saya suka membangun aplikasi web yang cepat, responsif, dan memberikan pengalaman pengguna yang menyenangkan.
            </p>
          </div>
        </div>

        {/* Detailed Info Grid */}
        <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <FileText className="w-4 h-4 text-blue-600" />
              <span>Tentang Saya</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Memiliki dedikasi tinggi untuk terus belajar dan mengimplementasikan teknologi web terkini seperti React.js, Tailwind CSS, dan arsitektur Single Page Application (SPA).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <Code2 className="w-4 h-4 text-indigo-600" />
              <span>Keahlian & Teknologi</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['React.js', 'Tailwind CSS', 'React Router', 'JavaScript', 'HTML5 & CSS3', 'Vite', 'Git & GitHub'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Navigation Footer Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/dream"
          className="group flex items-center justify-between p-5 rounded-2xl bg-white hover:bg-emerald-50/40 border border-slate-200 hover:border-emerald-200 shadow-sm hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Halaman Selanjutnya</div>
              <div className="text-slate-900 font-bold text-sm sm:text-base">Lihat Cita-Cita (Dream)</div>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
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
              <div className="text-xs text-slate-500 font-medium">Halaman Lainnya</div>
              <div className="text-slate-900 font-bold text-sm sm:text-base">Lihat Hobi (Hobby)</div>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>
    </div>
  );
}
