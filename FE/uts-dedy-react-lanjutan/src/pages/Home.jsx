import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, aktif: 0, nonaktif: 0 });
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:3000/mahasiswa", {
          credentials: "include",
        });
        const data = await res.json();
        setStats({
          total: data.length,
          aktif: data.filter((m) => m.isactive).length,
          nonaktif: data.filter((m) => !m.isactive).length,
        });
      } catch {
        setStats({ total: 0, aktif: 0, nonaktif: 0 });
      } finally {
        setLoadingStats(false);
      }
    };
    fetchStats();
  }, []);

  const features = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: "Manajemen Mahasiswa",
      desc: "Tambah, edit, hapus dan kelola seluruh data mahasiswa dengan mudah dan efisien.",
      color: "violet",
      path: "/mahasiswa",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Status Mahasiswa",
      desc: "Monitor dan update status aktif atau tidak aktif mahasiswa secara real-time.",
      color: "emerald",
      path: "/mahasiswa",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Statistik Data",
      desc: "Lihat ringkasan total mahasiswa, jumlah aktif dan tidak aktif secara langsung.",
      color: "blue",
      path: "/mahasiswa",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: "Sistem Autentikasi",
      desc: "Keamanan data terjamin dengan sistem login menggunakan JWT token dan cookie.",
      color: "amber",
      path: "/about",
    },
  ];

  const colorMap = {
    violet: {
      wrap: "bg-violet-500/10 border-violet-500/20 text-violet-400",
      badge: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    },
    emerald: {
      wrap: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
      badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
    blue: {
      wrap: "bg-blue-500/10 border-blue-500/20 text-blue-400",
      badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    amber: {
      wrap: "bg-amber-500/10 border-amber-500/20 text-amber-400",
      badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      <Header />

      <main className="flex-1 w-full">

        {/* ── HERO SECTION ── */}
        <section className="relative overflow-hidden border-b border-white/5">
          {/* Background effects */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                backgroundSize: "50px 50px",
              }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 sm:py-20">
            <div className="max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/25 rounded-full px-4 py-1.5 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                <span className="text-violet-400 text-xs font-semibold tracking-wide">Sistem Aktif — v1.0.0</span>
              </div>

              {/* Greeting */}
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
                Halo,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
                  {user?.username}
                </span>{" "}
                👋
              </h1>

              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
                Selamat datang di{" "}
                <span className="text-white font-semibold">SiMahasiswa</span> —
                platform manajemen data mahasiswa yang modern, cepat, dan mudah digunakan.
                Kelola seluruh data akademik dari satu tempat.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate("/mahasiswa")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 transition-all shadow-lg shadow-violet-500/25 active:scale-[0.98] group"
                >
                  Kelola Mahasiswa
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <button
                  onClick={() => navigate("/about")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-zinc-300 bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-[0.98]"
                >
                  Tentang Sistem
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS SECTION ── */}
        <section className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            {/* Total */}
            <div className="relative overflow-hidden bg-white/5 border border-white/10 rounded-2xl px-6 py-6">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/5 rounded-full pointer-events-none" />
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-zinc-600 text-xs font-medium">Semua</span>
              </div>
              <p className="text-3xl font-bold text-white mb-1">
                {loadingStats ? <span className="inline-block w-8 h-7 bg-white/10 rounded animate-pulse" /> : stats.total}
              </p>
              <p className="text-zinc-500 text-sm">Total Mahasiswa</p>
            </div>

            {/* Aktif */}
            <div className="relative overflow-hidden bg-emerald-500/5 border border-emerald-500/15 rounded-2xl px-6 py-6">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-500/10 rounded-full pointer-events-none" />
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-3xl font-bold text-emerald-400 mb-1">
                {loadingStats ? <span className="inline-block w-8 h-7 bg-emerald-500/20 rounded animate-pulse" /> : stats.aktif}
              </p>
              <p className="text-zinc-500 text-sm">Mahasiswa Aktif</p>
            </div>

            {/* Tidak Aktif */}
            <div className="relative overflow-hidden bg-red-500/5 border border-red-500/15 rounded-2xl px-6 py-6">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-red-500/10 rounded-full pointer-events-none" />
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-zinc-600 text-xs font-medium">Nonaktif</span>
              </div>
              <p className="text-3xl font-bold text-red-400 mb-1">
                {loadingStats ? <span className="inline-block w-8 h-7 bg-red-500/20 rounded animate-pulse" /> : stats.nonaktif}
              </p>
              <p className="text-zinc-500 text-sm">Tidak Aktif</p>
            </div>

          </div>
        </section>

        {/* ── FITUR SECTION ── */}
        <section className="max-w-7xl mx-auto px-6 pb-10">
          <div className="mb-6">
            <h2 className="text-white text-xl font-bold mb-1">Fitur Tersedia</h2>
            <p className="text-zinc-500 text-sm">Semua yang kamu butuhkan untuk mengelola data mahasiswa</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <button
                key={i}
                onClick={() => navigate(f.path)}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 text-left hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200 active:scale-[0.98] group"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-200 ${colorMap[f.color].wrap}`}>
                  {f.icon}
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{f.title}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">{f.desc}</p>
              </button>
            ))}
          </div>
        </section>

        {/* ── INFO SECTION ── */}
        <section className="max-w-7xl mx-auto px-6 pb-12">
          <div className="relative overflow-hidden bg-gradient-to-r from-violet-600/10 to-indigo-600/10 border border-violet-500/15 rounded-2xl px-8 py-8">
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="max-w-lg">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">M</span>
                  </div>
                  <span className="text-violet-400 text-xs font-bold uppercase tracking-widest">SiMahasiswa</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">
                  Sistem Informasi Manajemen Mahasiswa
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Platform ini dibangun sebagai project UTS mata kuliah React Lanjutan.
                  Menggunakan <span className="text-white font-medium">React + Vite</span> di frontend
                  dan <span className="text-white font-medium">Express.js + PostgreSQL</span> di backend,
                  dilengkapi autentikasi JWT yang aman.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 flex-shrink-0">
                {["React", "Vite", "Tailwind", "Express", "PostgreSQL", "JWT"].map((tech) => (
                  <span key={tech} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-400 text-xs font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}