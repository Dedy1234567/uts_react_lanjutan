import Header from "../components/Header";
import Footer from "../components/Footer";

const profile = {
  name: "Dedy Darmawan Simanjuntak",
  ttl: "Bandar Pasir Mandoge",
  pelatihan: "React Lanjutan",
  instruktur: "Eka Rahma",
  inisial: "DD",
};

const infoCards = [
  {
    label: "Nama Lengkap",
    value: profile.name,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    color: "blue",
  },
  {
    label: "Tempat Lahir",
    value: profile.ttl,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: "emerald",
  },
  {
    label: "Pelatihan",
    value: profile.pelatihan,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    color: "violet",
  },
  {
    label: "Instruktur",
    value: profile.instruktur,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "amber",
  },
];

const colorMap = {
  blue:    { wrap: "bg-blue-500/10 border-blue-500/20 text-blue-400",    glow: "shadow-blue-500/20",    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  emerald: { wrap: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400", glow: "shadow-emerald-500/20", badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  violet:  { wrap: "bg-violet-500/10 border-violet-500/20 text-violet-400",  glow: "shadow-violet-500/20",  badge: "bg-violet-500/10 text-violet-400 border-violet-500/20" },
  amber:   { wrap: "bg-amber-500/10 border-amber-500/20 text-amber-400",   glow: "shadow-amber-500/20",   badge: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
};

const skills = ["React.js", "Vite", "Tailwind CSS", "JavaScript", "REST API", "Git"];

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-10">

        {/* ── HERO PROFILE CARD ── */}
        <div className="relative overflow-hidden bg-[#13131f] border border-white/10 rounded-3xl mb-8">

          {/* Background dekorasi */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Banner atas */}
          <div className="h-28 bg-gradient-to-r from-violet-600/40 via-blue-600/30 to-emerald-600/20 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#13131f]/80" />
            {/* Dot pattern dekorasi */}
            <div className="absolute top-3 right-6 flex gap-1.5">
              {["bg-red-400/60","bg-amber-400/60","bg-emerald-400/60"].map((c,i)=>(
                <div key={i} className={`w-3 h-3 rounded-full ${c}`} />
              ))}
            </div>
          </div>

          <div className="relative px-6 sm:px-8 pb-8">
            {/* Avatar */}
            <div className="relative -mt-12 mb-5 inline-block">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-violet-500/30 border-4 border-[#13131f]">
                <span className="text-white text-3xl font-bold">DD</span>
              </div>
              {/* Badge online */}
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#13131f]" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <h1 className="text-white text-2xl font-bold mb-1">{profile.name}</h1>
                <p className="text-zinc-400 text-sm mb-3">Peserta Pelatihan · {profile.pelatihan}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold">
                    {profile.pelatihan}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                    Full Stack
                  </span>
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
                    2025
                  </span>
                </div>
              </div>

              {/* Quote card */}
              <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 max-w-xs">
                <p className="text-zinc-500 text-xs mb-1">Motto</p>
                <p className="text-zinc-300 text-xs leading-relaxed italic">
                  "Belajar tanpa henti, berkarya tanpa batas."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── INFO CARDS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {infoCards.map((card, i) => (
            <div
              key={i}
              className={`relative overflow-hidden bg-[#13131f] border border-white/10 rounded-2xl p-5 flex items-center gap-4 hover:border-white/20 transition-all duration-200 group`}
            >
              {/* Glow effect di hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${colorMap[card.color].glow} blur-xl`} />

              <div className={`relative w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 ${colorMap[card.color].wrap}`}>
                {card.icon}
              </div>
              <div className="relative">
                <p className="text-zinc-500 text-xs font-semibold uppercase tracking-widest mb-1">{card.label}</p>
                <p className="text-white text-sm font-semibold">{card.value}</p>
              </div>

              {/* Nomor dekorasi */}
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-5xl font-black text-white/[0.03] select-none pointer-events-none">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>

        {/* ── SKILLS ── */}
        <div className="bg-[#13131f] border border-white/10 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/25 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h2 className="text-white font-bold text-base">Tech Stack yang Dipelajari</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-violet-500/30 hover:bg-violet-500/5 rounded-xl px-4 py-2.5 transition-all duration-200 cursor-default group">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-400 group-hover:bg-violet-300 transition-colors" />
                <span className="text-zinc-300 text-sm font-medium group-hover:text-white transition-colors">{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── TIMELINE PELATIHAN ── */}
        <div className="bg-[#13131f] border border-white/10 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h2 className="text-white font-bold text-base">Info Pelatihan</h2>
          </div>

          <div className="space-y-4">
            {[
              { step: "01", title: "Pelatihan", desc: profile.pelatihan, color: "violet" },
              { step: "02", title: "Instruktur", desc: profile.instruktur, color: "blue" },
              { step: "03", title: "Materi Utama", desc: "React Hooks, Vite, Tailwind CSS, REST API, Authentication", color: "emerald" },
              { step: "04", title: "Project UTS", desc: "Sistem Informasi Manajemen Mahasiswa (SiMahasiswa)", color: "amber" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                {/* Step dot + line */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className={`w-8 h-8 rounded-lg ${colorMap[item.color].wrap} border flex items-center justify-center text-xs font-bold`}>
                    {item.step}
                  </div>
                  {i < 3 && <div className="w-px h-4 bg-white/10 mt-1" />}
                </div>
                <div className="pb-2">
                  <p className="text-zinc-400 text-xs uppercase tracking-widest mb-0.5">{item.title}</p>
                  <p className="text-white text-sm font-semibold">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CONTACT INFO ── */}
        <div className="bg-gradient-to-r from-violet-600/10 to-blue-600/10 border border-violet-500/15 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/25 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-white font-bold text-base">Kontak</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Email", value: "dedy@simahasiswa.ac.id", icon: "✉" },
              { label: "Lokasi", value: "Bandar Pasir Mandoge", icon: "📍" },
              { label: "Status", value: "Peserta Aktif", icon: "🟢" },
            ].map((c, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                <p className="text-zinc-500 text-xs mb-1">{c.label}</p>
                <p className="text-white text-sm font-semibold flex items-center gap-2">
                  <span>{c.icon}</span>
                  {c.value}
                </p>
              </div>
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}