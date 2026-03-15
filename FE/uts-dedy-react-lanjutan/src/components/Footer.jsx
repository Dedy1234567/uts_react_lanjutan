import { useNavigate } from "react-router-dom";

const navLinks = [
  { label: "Home", path: "/home" },
  { label: "Mahasiswa", path: "/mahasiswa" },
  { label: "Contact", path: "/contact" },
  { label: "About", path: "/about" },
];

const techStack = ["React", "Vite", "Tailwind CSS", "Express.js", "PostgreSQL", "JWT"];

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="w-full bg-slate-900 border-t border-slate-800 mt-auto">

      {/* ── Main Footer ── */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">

          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0">
                <span className="text-amber-400 text-base font-bold">M</span>
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-tight">SiMahasiswa</p>
                <p className="text-slate-500 text-xs">Sistem Manajemen Mahasiswa</p>
              </div>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed mb-4">
              Platform manajemen data mahasiswa yang modern, cepat, dan mudah digunakan. Dibangun sebagai project UTS React Lanjutan 2025.
            </p>
            {/* Badge status */}
            <div className="inline-flex items-center gap-2 bg-amber-400/5 border border-amber-400/15 rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-amber-400/80 text-xs font-medium">Sistem Aktif — v1.0.0</span>
            </div>
          </div>

          {/* Navigasi */}
          <div className="col-span-1">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Navigasi</p>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => navigate(link.path)}
                    className="flex items-center gap-2 text-slate-500 hover:text-amber-400 text-sm transition-colors duration-200 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-amber-400 transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="col-span-1">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Teknologi</p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 text-xs font-medium hover:border-amber-400/30 hover:text-amber-400/80 transition-colors duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Info project */}
            <div className="mt-5 bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3">
              <p className="text-slate-500 text-xs mb-1">Project</p>
              <p className="text-white text-xs font-semibold">UTS React Lanjutan</p>
              <p className="text-slate-600 text-xs mt-0.5">2025 · Full Stack</p>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-600 text-xs text-center sm:text-left">
            © 2025 <span className="text-slate-500 font-medium">SiMahasiswa</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-slate-700 text-xs">React + Vite</span>
            <span className="w-1 h-1 rounded-full bg-slate-700" />
            <span className="text-slate-700 text-xs">Express.js</span>
            <span className="w-1 h-1 rounded-full bg-slate-700" />
            <span className="text-slate-700 text-xs">PostgreSQL</span>
          </div>
        </div>
      </div>

    </footer>
  );
}