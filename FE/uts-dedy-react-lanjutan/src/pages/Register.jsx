import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const passwordRules = [
  { label: "Minimal 6 karakter", test: (p) => p.length >= 6 },
  { label: "Huruf besar", test: (p) => /[A-Z]/.test(p) },
  { label: "Mengandung angka", test: (p) => /[0-9]/.test(p) },
];

const getStrength = (pass) => {
  if (!pass) return { level: 0, label: "", color: "" };
  if (pass.length < 6) return { level: 1, label: "Lemah", color: "bg-red-500" };
  if (pass.length < 10) return { level: 2, label: "Sedang", color: "bg-amber-400" };
  return { level: 3, label: "Kuat", color: "bg-green-500" };
};

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ gmail: "", username: "", password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPass, setShowPass] = useState(false);

  const strength = getStrength(form.password);
  const passwordMatch = form.confirm && form.password === form.confirm;
  const passwordMismatch = form.confirm && form.password !== form.confirm;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.gmail || !form.username || !form.password || !form.confirm) {
      setError("Semua field wajib diisi.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Password dan konfirmasi tidak cocok.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          gmail: form.gmail,
          username: form.username,
          password: form.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Registrasi gagal.");
        return;
      }
      setSuccess("Akun berhasil dibuat! Mengarahkan ke halaman login...");
      setForm({ gmail: "", username: "", password: "", confirm: "" });
      setTimeout(() => navigate("/login"), 2000);
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950">

      {/* ── Panel Kiri ── */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-slate-900 items-center justify-center p-12">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-amber-400/10" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full border border-amber-400/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-amber-400/5" />

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-amber-400/10 border border-amber-400/20 mb-6">
            <span className="text-amber-400 text-4xl font-bold">M</span>
          </div>
          <h1 className="text-4xl font-bold text-white tracking-widest mb-3">SiMahasiswa</h1>
          <p className="text-slate-400 text-base leading-relaxed">
            Bergabunglah dan mulai<br />kelola data mahasiswa.
          </p>

          {/* Steps */}
          <div className="mt-12 flex flex-col gap-4 items-start mx-auto w-fit">
            {[
              { label: "Daftar akun", active: true },
              { label: "Login", active: false },
              { label: "Kelola Mahasiswa", active: false },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${
                  s.active
                    ? "bg-amber-400 border-amber-400 text-slate-900"
                    : "border-slate-600 text-slate-500"
                }`}>
                  {i + 1}
                </div>
                <span className={`text-sm ${s.active ? "text-white font-semibold" : "text-slate-500"}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Panel Kanan ── */}
      <div className="flex flex-1 items-center justify-center p-8 bg-slate-950 overflow-y-auto">
        <div className="w-full max-w-md py-8">

          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-amber-400/10 border border-amber-400/20 mb-3">
              <span className="text-amber-400 text-2xl font-bold">M</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-widest">SiMahasiswa</h1>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Buat Akun Baru</h2>
            <p className="text-slate-500 text-sm">Isi data di bawah untuk mendaftar</p>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 mb-5 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl px-4 py-3 mb-5 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            {/* Username */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Username</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
                <input
                  type="text" name="username" value={form.username} onChange={handleChange}
                  placeholder="Username kamu" autoComplete="username"
                  className="w-full bg-slate-900 border border-slate-800 text-white placeholder-slate-600 rounded-xl pl-11 pr-4 py-3.5 text-sm outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20 transition-all"
                />
              </div>
            </div>

            {/* Gmail */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Email (Gmail)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <input
                  type="email" name="gmail" value={form.gmail} onChange={handleChange}
                  placeholder="nama@gmail.com" autoComplete="email"
                  className="w-full bg-slate-900 border border-slate-800 text-white placeholder-slate-600 rounded-xl pl-11 pr-4 py-3.5 text-sm outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Password</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                <input
                  type={showPass ? "text" : "password"} name="password" value={form.password}
                  onChange={handleChange} placeholder="••••••••" autoComplete="new-password"
                  className="w-full bg-slate-900 border border-slate-800 text-white placeholder-slate-600 rounded-xl pl-11 pr-28 py-3.5 text-sm outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20 transition-all"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs font-medium transition-colors">
                  {showPass ? "Sembunyikan" : "Tampilkan"}
                </button>
              </div>

              {/* Strength bar */}
              {form.password && (
                <>
                  <div className="flex items-center gap-2 mt-1">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className={`flex-1 h-1 rounded-full transition-all duration-300 ${n <= strength.level ? strength.color : "bg-slate-800"}`} />
                    ))}
                    <span className={`text-xs font-semibold w-12 ${
                      strength.level === 1 ? "text-red-400" :
                      strength.level === 2 ? "text-amber-400" : "text-green-400"
                    }`}>{strength.label}</span>
                  </div>
                  {/* Rules */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                    {passwordRules.map((rule, i) => {
                      const passed = rule.test(form.password);
                      return (
                        <div key={i} className="flex items-center gap-1.5">
                          <span className={`text-xs ${passed ? "text-green-400" : "text-slate-600"}`}>
                            {passed ? "✓" : "○"} {rule.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Konfirmasi Password */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Konfirmasi Password</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </span>
                <input
                  type={showPass ? "text" : "password"} name="confirm" value={form.confirm}
                  onChange={handleChange} placeholder="••••••••" autoComplete="new-password"
                  className={`w-full bg-slate-900 border text-white placeholder-slate-600 rounded-xl pl-11 pr-10 py-3.5 text-sm outline-none transition-all ${
                    passwordMatch ? "border-green-500/50 focus:ring-1 focus:ring-green-500/20" :
                    passwordMismatch ? "border-red-500/50 focus:ring-1 focus:ring-red-500/20" :
                    "border-slate-800 focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20"
                  }`}
                />
                {form.confirm && (
                  <span className={`absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold ${passwordMatch ? "text-green-400" : "text-red-400"}`}>
                    {passwordMatch ? "✓" : "✗"}
                  </span>
                )}
              </div>
              {passwordMismatch && <p className="text-red-400 text-xs">Password tidak cocok</p>}
              {passwordMatch && <p className="text-green-400 text-xs">Password cocok</p>}
            </div>

            {/* Submit */}
            <button
              type="submit" disabled={loading}
              className="mt-2 w-full bg-amber-400 hover:bg-amber-300 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-slate-900 font-bold rounded-xl py-3.5 text-sm uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin" />
                  Memproses...
                </>
              ) : "Daftar Sekarang"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-slate-600 text-xs">atau</span>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          <p className="text-center text-slate-600 text-sm">
            Sudah punya akun?{" "}
            <Link to="/login" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">
              Masuk di sini
            </Link>
          </p>

          <p className="text-center text-slate-700 text-xs mt-8">
            © 2025 Sistem Manajemen Mahasiswa
          </p>
        </div>
      </div>
    </div>
  );
}