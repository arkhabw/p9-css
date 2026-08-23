import { Link } from 'react-router-dom';
import { Home, Sparkles, Heart, ArrowRight } from 'lucide-react';

export default function MainMenu() {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      {/* Main Card Container inspired by the module example with modern Tailwind styling */}
      <div className="w-full max-w-md bg-gradient-to-b from-pink-300 via-pink-400 to-pink-300 p-8 sm:p-10 rounded-2xl shadow-xl border border-pink-200 text-center transition-all">
        
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide mb-8 drop-shadow-xs">
          Menu Navigasi Utama
        </h1>

        {/* Navigation Buttons List */}
        <div className="space-y-4">
          <Link
            to="/home"
            className="group w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-lg bg-blue-600 hover:bg-blue-700 active:scale-98 text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Home className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            <span>Ke Halaman Home</span>
            <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform ml-auto" />
          </Link>

          <Link
            to="/dream"
            className="group w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>Ke Halaman Dream</span>
            <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform ml-auto" />
          </Link>

          <Link
            to="/hobby"
            className="group w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-lg bg-purple-600 hover:bg-purple-700 active:scale-98 text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>Ke Halaman Hobby</span>
            <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform ml-auto" />
          </Link>
        </div>

        {/* Footer info badge */}
        <div className="mt-8 pt-6 border-t border-pink-200/50">
          <p className="text-xs text-white/90 font-medium tracking-wide">
            Praktikum Framework CSS (Tailwind) & React Router DOM
          </p>
        </div>
      </div>
    </div>
  );
}
