import { useNavigate } from "react-router-dom";

export default function AccesDenied() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center relative overflow-hidden px-4">

      {/* Background orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 w-full max-w-md text-center">

        {/* Icon gembok */}
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-red-500/10 border border-red-500/25 mb-6 mx-auto">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>

        {/* Kode error */}
        <p className="text-red-500/60 text-xs font-bold uppercase tracking-widest mb-3">
          Error 401 — Unauthorized
        </p>

        {/* Judul */}
        <h1 className="text-white text-3xl font-bold mb-3">
          Akses Ditolak
        </h1>

        {/* Deskripsi */}
        <p className="text-zinc-400 text-sm leading-relaxed mb-2">
          Halaman ini tidak dapat diakses.
        </p>
        <p className="text-zinc-500 text-sm leading-relaxed mb-8">
          Kamu harus{" "}
          <span className="text-white font-semibold">login terlebih dahulu</span>{" "}
          untuk mengakses halaman ini.
        </p>

        {/* Info card */}
        <div className="bg-red-500/5 border border-red-500/15 rounded-2xl px-5 py-4 mb-8 flex items-start gap-3 text-left">
          <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-red-300 text-sm font-semibold mb-0.5">Sesi tidak ditemukan</p>
            <p className="text-zinc-500 text-xs leading-relaxed">
              Sesi login kamu tidak valid atau belum ada. Silakan login terlebih dahulu untuk melanjutkan.
            </p>
          </div>
        </div>

        {/* Tombol Go to Login */}
        <button
          onClick={() => navigate("/login")}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-violet-500/25 active:scale-[0.98] group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
          Go to Login
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>

        <p className="text-zinc-700 text-xs mt-6">© 2025 Sistem Manajemen Mahasiswa</p>
      </div>
    </div>
  );
}