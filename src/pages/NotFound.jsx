import { Link } from 'react-router-dom';
import { AlertCircle, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-slate-200 shadow-md text-center">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 mx-auto flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-2">404</h1>
        <h2 className="text-lg font-bold text-slate-700 mb-3">Halaman Tidak Ditemukan</h2>
        <p className="text-slate-500 text-sm mb-6">
          Halaman yang Anda tuju tidak tersedia atau rute belum dideklarasikan.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-colors text-sm shadow-xs"
        >
          <Home className="w-4 h-4" />
          <span>Kembali ke Menu Utama</span>
        </Link>
      </div>
    </div>
  );
}
