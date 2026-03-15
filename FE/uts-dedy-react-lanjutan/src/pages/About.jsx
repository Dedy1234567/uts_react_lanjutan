import Header from "../components/Header";
import Footer from "../components/Footer";

const techStack = [
  { name: "React 18", desc: "Library UI utama", color: "blue" },
  { name: "Vite", desc: "Build tool & dev server", color: "violet" },
  { name: "Tailwind CSS", desc: "Utility-first styling", color: "indigo" },
  { name: "React Router v6", desc: "Client-side routing", color: "emerald" },
  { name: "Node.js + Express", desc: "Backend REST API", color: "green" },
  { name: "PostgreSQL", desc: "Database relasional", color: "blue" },
  { name: "JWT + Cookie", desc: "Autentikasi & otorisasi", color: "amber" },
  { name: "Bcrypt", desc: "Enkripsi password", color: "red" },
];

const features = [
  { title: "Autentikasi Aman", desc: "Login & register dengan JWT token yang disimpan via httpOnly cookie." },
  { title: "CRUD Mahasiswa", desc: "Tambah, lihat detail, edit data dan status, serta hapus data mahasiswa." },
  { title: "Filter & Search", desc: "Cari mahasiswa berdasarkan nama, NIM, atau jurusan secara real-time." },
  { title: "Manajemen Status", desc: "Toggle status aktif/tidak aktif mahasiswa langsung dari form edit." },
  { title: "Responsive Design", desc: "Tampilan optimal di semua ukuran layar, desktop maupun mobile." },
  { title: "Protected Routes", desc: "Halaman dashboard hanya bisa diakses oleh pengguna yang sudah login." },
];

const colorMap = {
  blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
  violet: "bg-violet-500/10 border-violet-500/20 text-violet-400",
  indigo: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
  emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  green: "bg-green-500/10 border-green-500/20 text-green-400",
  amber: "bg-amber-500/10 border-amber-500/20 text-amber-400",
  red: "bg-red-500/10 border-red-500/20 text-red-400",
};

export default function About() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10">

        {/* Hero */}
        <div className="relative overflow-hidden bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border border-violet-500/20 rounded-2xl px-8 py-10 mb-10 text-center">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-violet-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 mb-5 shadow-lg shadow-violet-500/30">
              <span className="text-white text-2xl font-bold">M</span>
            </div>
            <h1 className="text-white text-3xl font-bold mb-3">SiMahasiswa</h1>
            <p className="text-zinc-400 text-sm max-w-lg mx-auto leading-relaxed">
              Sistem Informasi Manajemen Mahasiswa berbasis web yang dibangun sebagai
              project UTS mata kuliah React Lanjutan. Dirancang untuk memudahkan
              pengelolaan data akademik mahasiswa secara efisien.
            </p>
            <div className="flex items-center justify-center gap-3 mt-5">
              <span className="px-3 py-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-400 text-xs font-semibold">v1.0.0</span>
              <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">● Live</span>
              <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs font-semibold">UTS 2025</span>
            </div>
          </div>
        </div>

        {/* Fitur */}
        <div className="mb-10">
          <h2 className="text-white font-bold text-xl mb-5">Fitur Utama</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/[0.07] transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm mb-1">{f.title}</p>
                    <p className="text-zinc-500 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="mb-10">
          <h2 className="text-white font-bold text-xl mb-5">Teknologi yang Digunakan</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {techStack.map((t, i) => (
              <div key={i} className={`rounded-xl border px-4 py-4 text-center ${colorMap[t.color]}`}>
                <p className="font-bold text-sm mb-1">{t.name}</p>
                <p className="text-xs opacity-70">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Developer info */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <h2 className="text-white font-bold text-xl mb-6">Developer</h2>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-violet-500/20">
              <span className="text-white text-2xl font-bold">D</span>
            </div>
            <div>
              <p className="text-white font-bold text-lg">Dedy</p>
              <p className="text-zinc-400 text-sm">Mahasiswa — Pemrograman Web Lanjutan</p>
              <p className="text-zinc-600 text-xs mt-1">UTS React FE + BE · 2025</p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            {[
              { label: "Framework", value: "React + Vite" },
              { label: "Styling", value: "Tailwind CSS" },
              { label: "Backend", value: "Express.js" },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 rounded-xl p-4">
                <p className="text-zinc-500 text-xs mb-1">{item.label}</p>
                <p className="text-white font-semibold text-sm">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}