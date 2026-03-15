import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  {
    label: "Home",
    path: "/home",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    label: "Mahasiswa",
    path: "/mahasiswa",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    label: "Contact",
    path: "/contact",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    label: "About",
    path: "/about",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

/* ================================================================
   MODAL LOGOUT
================================================================ */
function ModalLogout({ onConfirm, onCancel }) {
  const [loading, setLoading] = useState(false);
  const handleConfirm = async () => { setLoading(true); await onConfirm(); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      <div className="bg-[#13131f] border border-white/10 rounded-2xl w-full max-w-sm shadow-2xl p-6">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
            </svg>
          </div>
          <h3 className="text-white font-bold text-lg mb-2">Keluar dari Akun?</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">Sesi kamu akan berakhir. Login kembali untuk mengakses sistem.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-sm font-semibold transition-all">Batal</button>
          <button onClick={handleConfirm} disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500/80 hover:bg-red-500 text-white text-sm font-semibold transition-all disabled:opacity-60 active:scale-[0.98]">
            {loading
              ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              : "Ya, Keluar"
            }
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   HEADER
================================================================ */
export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogoutConfirm = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <>
      <header className="w-full sticky top-0 z-40">

        {/* Accent line atas */}
        <div className="h-0.5 bg-gradient-to-r from-violet-600 via-blue-500 to-emerald-500" />

        <div className="bg-[#0d0d18]/90 backdrop-blur-xl border-b border-white/[0.07]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between h-20 gap-6">

              {/* ── LOGO ── */}
              <div
                className="flex items-center gap-4 flex-shrink-0 cursor-pointer group"
                onClick={() => navigate("/home")}
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-2xl bg-violet-500/30 blur-lg group-hover:blur-xl group-hover:bg-violet-500/40 transition-all duration-300" />
                  <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500 via-violet-600 to-indigo-700 flex items-center justify-center shadow-xl border border-violet-400/20">
                    <span className="text-white text-lg font-black tracking-tight">M</span>
                  </div>
                </div>
                <div>
                  <p className="text-white font-extrabold text-base leading-none tracking-tight">SiMahasiswa</p>
                  <p className="text-zinc-500 text-[11px] mt-1 font-medium">Sistem Manajemen Mahasiswa</p>
                </div>
              </div>

              {/* ── NAV DESKTOP ── */}
              <nav className="hidden md:flex items-center gap-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `relative flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group/nav ${
                        isActive
                          ? "text-white bg-violet-600/20 border border-violet-500/30"
                          : "text-zinc-400 hover:text-white hover:bg-white/[0.06] border border-transparent"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {/* Icon wrapper */}
                        <span className={`transition-colors duration-200 ${isActive ? "text-violet-400" : "text-zinc-600 group-hover/nav:text-zinc-300"}`}>
                          {item.icon}
                        </span>
                        {item.label}
                        {/* Underline animasi */}
                        {isActive && (
                          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-violet-400" />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              {/* ── RIGHT ── */}
              <div className="flex items-center gap-3">

                {/* User info */}
                <div className="hidden sm:flex items-center gap-3 bg-white/[0.05] border border-white/[0.08] rounded-2xl px-4 py-2.5">
                  {/* Avatar */}
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-violet-500/30 blur-md" />
                    <div className="relative w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center border border-violet-400/30">
                      <span className="text-white text-xs font-bold uppercase">
                        {user?.username?.charAt(0) || "U"}
                      </span>
                    </div>
                    {/* Online dot */}
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0d0d18]" />
                  </div>
                  <div className="hidden lg:block">
                    <p className="text-white text-sm font-semibold leading-none">{user?.username}</p>
                    <p className="text-emerald-400 text-[10px] mt-1 font-medium">● Online</p>
                  </div>
                </div>

                {/* Logout */}
                <button
                  onClick={() => setShowLogoutModal(true)}
                  className="hidden md:flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 active:scale-[0.97] group/logout
                    text-red-400 border-red-500/25 bg-red-500/5
                    hover:text-white hover:bg-red-500 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/25"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover/logout:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
                  </svg>
                  Logout
                </button>

                {/* Hamburger mobile */}
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                >
                  <span className={`block w-5 h-0.5 bg-zinc-300 rounded-full transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                  <span className={`block h-0.5 bg-zinc-300 rounded-full transition-all duration-300 ${menuOpen ? "opacity-0 w-0" : "w-5"}`} />
                  <span className={`block w-5 h-0.5 bg-zinc-300 rounded-full transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── MOBILE MENU ── */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="bg-[#0d0d18]/95 backdrop-blur-xl border-b border-white/[0.07] px-5 py-4">

            {/* User card mobile */}
            <div className="flex items-center gap-4 bg-gradient-to-r from-violet-600/10 to-indigo-600/5 border border-violet-500/15 rounded-2xl px-4 py-3.5 mb-4">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-violet-500/30 blur-md" />
                <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                  <span className="text-white text-sm font-bold uppercase">{user?.username?.charAt(0) || "U"}</span>
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0d0d18]" />
              </div>
              <div>
                <p className="text-white text-sm font-bold">{user?.username}</p>
                <p className="text-emerald-400 text-xs mt-0.5">● Peserta Aktif</p>
              </div>
            </div>

            {/* Nav links */}
            <div className="space-y-1 mb-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-violet-600/15 text-white border border-violet-500/25"
                        : "text-zinc-400 hover:text-white hover:bg-white/[0.06]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={`${isActive ? "text-violet-400" : "text-zinc-600"}`}>{item.icon}</span>
                      {item.label}
                      {isActive && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-400" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Logout mobile */}
            <button
              onClick={() => { setMenuOpen(false); setShowLogoutModal(true); }}
              className="w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-semibold text-red-400 border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
              </svg>
              Logout dari Akun
            </button>
          </div>
        </div>

      </header>

      {showLogoutModal && (
        <ModalLogout
          onConfirm={handleLogoutConfirm}
          onCancel={() => setShowLogoutModal(false)}
        />
      )}
    </>
  );
}