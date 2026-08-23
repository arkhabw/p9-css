import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20 min-h-[60vh] flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-2xl border border-zinc-200 shadow-xs text-center">
        <span className="font-mono text-3xl font-black text-zinc-900 block mb-2">404</span>
        <h1 className="text-xl font-bold text-zinc-900 mb-2">Rute Tidak Ditemukan</h1>
        <p className="text-xs sm:text-sm text-zinc-500 mb-6 leading-relaxed">
          Halaman yang Anda tuju tidak terdaftar dalam konfigurasi rute React Router DOM proyek ini.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold rounded-xl transition-colors text-xs font-mono shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Menu Utama</span>
        </Link>
      </div>
    </div>
  );
}
