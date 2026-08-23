export default function Footer() {
  return (
    <footer className="mt-auto py-8 border-t border-zinc-200/80 bg-white text-zinc-500 text-xs">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
          <span className="font-mono text-zinc-600">SPA Architecture • React 19 • Tailwind CSS</span>
        </div>
        <p className="font-sans text-center sm:text-right text-zinc-400">
          Modul Praktikum Pertemuan 9 — Departemen Akademik KSM Multimedia 2026
        </p>
      </div>
    </footer>
  );
}
