import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useToast } from "../components/Toast";

const BASE_URL = "http://localhost:3000";

const apiFetch = (endpoint, options = {}) =>
  fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options.headers },
  });

/* ================================================================
   MODAL DETAIL
================================================================ */
function ModalDetail({ mhs, onClose }) {
  if (!mhs) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="bg-[#13131f] rounded-2xl w-full max-w-md shadow-2xl border border-white/10">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h2 className="text-white font-bold text-base">Detail Mahasiswa</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all flex items-center justify-center text-lg">&times;</button>
        </div>
        <div className="px-6 py-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
              <span className="text-white text-2xl font-bold uppercase">{mhs.name?.charAt(0)}</span>
            </div>
            <div>
              <p className="text-white font-bold text-lg">{mhs.name}</p>
              <p className="text-zinc-400 text-sm">{mhs.nim}</p>
            </div>
          </div>
          <div className="bg-white/5 rounded-xl overflow-hidden divide-y divide-white/5">
            {[
              { label: "NIM", value: mhs.nim },
              { label: "Jurusan", value: mhs.jurusan },
              { label: "IPK", value: Number(mhs.ipk).toFixed(2) },
              {
                label: "Status", value: (
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${mhs.isactive ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25" : "bg-red-500/10 text-red-400 border-red-500/25"}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${mhs.isactive ? "bg-emerald-400" : "bg-red-400"}`} />
                    {mhs.isactive ? "Aktif" : "Tidak Aktif"}
                  </span>
                )
              },
            ].map((row, i) => (
              <div key={i} className="flex items-center justify-between px-4 py-3">
                <span className="text-zinc-500 text-sm">{row.label}</span>
                <span className="text-white text-sm font-medium">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="px-6 pb-6">
          <button onClick={onClose} className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-sm font-semibold transition-all">Tutup</button>
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   MODAL UPDATE
================================================================ */
function ModalUpdate({ mhs, onClose, onSaved }) {
  const { addToast } = useToast();
  const [form, setForm] = useState({
    name: mhs?.name || "", nim: mhs?.nim || "",
    jurusan: mhs?.jurusan || "", ipk: mhs?.ipk || "",
    isactive: mhs?.isactive ?? true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => { setForm((f) => ({ ...f, [e.target.name]: e.target.value })); setError(""); };

  // Step 1: validasi dulu, baru tampilkan konfirmasi
  const handlePreSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.nim || !form.jurusan || !form.ipk) {
      setError("Semua field wajib diisi.");
      return;
    }
    setShowConfirm(true);
  };

  // Step 2: user konfirmasi → eksekusi API
  const handleConfirmedSubmit = async () => {
    setShowConfirm(false);
    setLoading(true);
    try {
      const res = await apiFetch(`/mahasiswa/${mhs.id}`, {
        method: "PUT",
        body: JSON.stringify({ name: form.name, nim: form.nim, jurusan: form.jurusan, ipk: parseFloat(form.ipk) }),
      });
      if (!res.ok) {
        const d = await res.json();
        setError(d.message || "Gagal update.");
        addToast({ type: "error", title: "Gagal Update", message: d.message || "Terjadi kesalahan." });
        return;
      }
      await apiFetch(`/mahasiswa/status/${mhs.id}`, { method: "PATCH", body: JSON.stringify({ isactive: form.isactive }) });
      addToast({ type: "success", title: "Berhasil Diupdate!", message: `Data ${form.name} berhasil diperbarui.` });
      onSaved(); onClose();
    } catch {
      setError("Tidak dapat terhubung ke server.");
      addToast({ type: "error", title: "Koneksi Gagal", message: "Tidak dapat terhubung ke server." });
    } finally { setLoading(false); }
  };

  const inputCls = "w-full bg-white/5 border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 rounded-xl px-4 py-3 text-white placeholder-zinc-600 text-sm outline-none transition-all";

  return (
    <>
      {/* ── FORM MODAL ── */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
        <div className="bg-[#13131f] rounded-2xl w-full max-w-md shadow-2xl border border-white/10">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <h2 className="text-white font-bold text-base">Update Mahasiswa</h2>
                <p className="text-zinc-500 text-xs">Edit data {mhs?.name}</p>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 transition-all flex items-center justify-center text-lg">&times;</button>
          </div>

          <form onSubmit={handlePreSubmit} className="px-6 py-5 space-y-4">
            {error && <div className="px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">{error}</div>}
            {[
              { label: "Nama Lengkap", name: "name", type: "text", placeholder: "Masukkan nama" },
              { label: "NIM", name: "nim", type: "text", placeholder: "Masukkan NIM" },
              { label: "Jurusan", name: "jurusan", type: "text", placeholder: "Masukkan jurusan" },
              { label: "IPK", name: "ipk", type: "number", placeholder: "0.00" },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">{f.label}</label>
                <input type={f.type} name={f.name} value={form[f.name]} onChange={handleChange}
                  placeholder={f.placeholder} step={f.name === "ipk" ? "0.01" : undefined}
                  min={f.name === "ipk" ? "0" : undefined} max={f.name === "ipk" ? "4" : undefined}
                  className={inputCls} />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Status</label>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setForm((f) => ({ ...f, isactive: true }))}
                  className={`py-2.5 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center gap-2 ${form.isactive ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400" : "bg-white/5 border-white/10 text-zinc-500 hover:bg-white/10"}`}>
                  <span className={`w-2 h-2 rounded-full ${form.isactive ? "bg-emerald-400" : "bg-zinc-600"}`} /> Aktif
                </button>
                <button type="button" onClick={() => setForm((f) => ({ ...f, isactive: false }))}
                  className={`py-2.5 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center gap-2 ${!form.isactive ? "bg-red-500/15 border-red-500/40 text-red-400" : "bg-white/5 border-white/10 text-zinc-500 hover:bg-white/10"}`}>
                  <span className={`w-2 h-2 rounded-full ${!form.isactive ? "bg-red-400" : "bg-zinc-600"}`} /> Tidak Aktif
                </button>
              </div>
            </div>
            <div className="flex gap-3 pt-1">
              <button type="button" onClick={onClose}
                className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-sm font-semibold transition-all">
                Batal
              </button>
              <button type="submit" disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 transition-all active:scale-[0.98]">
                {loading
                  ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Menyimpan...</span></>
                  : "Simpan Perubahan"
                }
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* ── POPUP KONFIRMASI ── */}
      {showConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="bg-[#13131f] border border-white/10 rounded-2xl w-full max-w-sm shadow-2xl p-6">

            {/* Icon */}
            <div className="flex flex-col items-center text-center mb-5">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Konfirmasi Perubahan</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Apakah kamu yakin ingin mengubah data
                <span className="text-white font-semibold"> {mhs?.name}</span>?
              </p>
            </div>

            {/* Ringkasan perubahan */}
            <div className="bg-amber-500/5 border border-amber-500/15 rounded-xl px-4 py-3 mb-5 space-y-2">
              <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-2">Data yang akan diubah</p>
              {[
                { label: "Nama", value: form.name },
                { label: "NIM", value: form.nim },
                { label: "Jurusan", value: form.jurusan },
                { label: "IPK", value: parseFloat(form.ipk).toFixed(2) },
                { label: "Status", value: form.isactive ? "Aktif" : "Tidak Aktif" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-zinc-500 text-xs">{item.label}</span>
                  <span className="text-white text-xs font-semibold">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-sm font-semibold transition-all"
              >
                Kembali
              </button>
              <button
                onClick={handleConfirmedSubmit}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all active:scale-[0.98]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Ya, Ubah Data
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ================================================================
   MODAL TAMBAH
================================================================ */
function ModalTambah({ onClose, onSaved }) {
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: "", nim: "", jurusan: "", ipk: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => { setForm((f) => ({ ...f, [e.target.name]: e.target.value })); setError(""); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.nim || !form.jurusan || !form.ipk) { setError("Semua field wajib diisi."); return; }
    setLoading(true);
    try {
      const res = await apiFetch("/mahasiswa", { method: "POST", body: JSON.stringify({ ...form, ipk: parseFloat(form.ipk) }) });
      if (!res.ok) {
        const d = await res.json();
        setError(d.message || "Gagal menambah.");
        addToast({ type: "error", title: "Gagal Tambah", message: d.message || "Terjadi kesalahan." });
        return;
      }
      addToast({ type: "success", title: "Mahasiswa Ditambahkan!", message: `${form.name} berhasil ditambahkan ke daftar.` });
      onSaved(); onClose();
    } catch {
      setError("Tidak dapat terhubung ke server.");
      addToast({ type: "error", title: "Koneksi Gagal", message: "Tidak dapat terhubung ke server." });
    } finally { setLoading(false); }
  };

  const inputCls = "w-full bg-white/5 border border-white/10 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 rounded-xl px-4 py-3 text-white placeholder-zinc-600 text-sm outline-none transition-all";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="bg-[#13131f] rounded-2xl w-full max-w-md shadow-2xl border border-white/10">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <h2 className="text-white font-bold text-base">Tambah Mahasiswa</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 transition-all flex items-center justify-center text-lg">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {error && <div className="px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">{error}</div>}
          {[
            { label: "Nama Lengkap", name: "name", type: "text", placeholder: "Masukkan nama" },
            { label: "NIM", name: "nim", type: "text", placeholder: "Masukkan NIM" },
            { label: "Jurusan", name: "jurusan", type: "text", placeholder: "Masukkan jurusan" },
            { label: "IPK", name: "ipk", type: "number", placeholder: "0.00" },
          ].map((f) => (
            <div key={f.name}>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">{f.label}</label>
              <input type={f.type} name={f.name} value={form[f.name]} onChange={handleChange}
                placeholder={f.placeholder} step={f.name === "ipk" ? "0.01" : undefined}
                min={f.name === "ipk" ? "0" : undefined} max={f.name === "ipk" ? "4" : undefined}
                className={inputCls} />
            </div>
          ))}
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-sm font-semibold transition-all">Batal</button>
            <button type="submit" disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 transition-all active:scale-[0.98]">
              {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Menyimpan...</span></> : "Tambah"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ================================================================
   MODAL DELETE
================================================================ */
function ModalDelete({ mhs, onClose, onDeleted }) {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    setLoading(true);
    try {
      await apiFetch(`/mahasiswa/${mhs.id}`, { method: "DELETE" });
      addToast({ type: "success", title: "Berhasil Dihapus!", message: `Data ${mhs.name} telah dihapus permanen.`, duration: 4000 });
      onDeleted(); onClose();
    } catch {
      addToast({ type: "error", title: "Gagal Menghapus", message: "Tidak dapat terhubung ke server." });
      onClose();
    } finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="bg-[#13131f] rounded-2xl w-full max-w-sm shadow-2xl border border-white/10 p-6">
        <div className="flex flex-col items-center text-center mb-5">
          <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/25 flex items-center justify-center mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <h3 className="text-white font-bold text-lg mb-1">Hapus Mahasiswa?</h3>
          <p className="text-zinc-400 text-sm">Data <span className="text-white font-semibold">{mhs?.name}</span> akan dihapus permanen.</p>
        </div>
        <div className="bg-red-500/5 border border-red-500/15 rounded-xl px-4 py-3 mb-5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
            <span className="text-red-300 text-sm font-bold uppercase">{mhs?.name?.charAt(0)}</span>
          </div>
          <div>
            <p className="text-white text-sm font-semibold">{mhs?.name}</p>
            <p className="text-zinc-500 text-xs">{mhs?.nim} · {mhs?.jurusan}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-sm font-semibold transition-all">Batal</button>
          <button onClick={handleDelete} disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-500/80 hover:bg-red-500 text-white text-sm font-semibold transition-all disabled:opacity-50">
            {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Ya, Hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   MAIN PAGE
================================================================ */
export default function MahasiswaList() {
  const { addToast } = useToast();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [modalDetail, setModalDetail] = useState(null);
  const [modalUpdate, setModalUpdate] = useState(null);
  const [modalTambah, setModalTambah] = useState(false);
  const [modalDelete, setModalDelete] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await apiFetch("/mahasiswa");
      const json = await res.json();
      setData(json);
    } catch {
      setData([]);
      addToast({ type: "error", title: "Gagal Memuat Data", message: "Pastikan server backend sedang berjalan." });
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const filtered = data.filter((m) => {
    const q = search.toLowerCase();
    const matchSearch = m.name?.toLowerCase().includes(q) || m.nim?.toLowerCase().includes(q) || m.jurusan?.toLowerCase().includes(q);
    const matchStatus = filterStatus === "all" || (filterStatus === "active" && m.isactive) || (filterStatus === "inactive" && !m.isactive);
    return matchSearch && matchStatus;
  });

  const totalAktif = data.filter((m) => m.isactive).length;
  const totalNonaktif = data.filter((m) => !m.isactive).length;
  const rataIpk = data.length > 0 ? (data.reduce((sum, m) => sum + parseFloat(m.ipk || 0), 0) / data.length).toFixed(2) : "0.00";

  const avatarColors = [
    "from-blue-500 to-blue-700",
    "from-emerald-500 to-emerald-700",
    "from-teal-500 to-teal-700",
    "from-cyan-500 to-cyan-700",
    "from-indigo-500 to-indigo-700",
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">

        {/* Title */}
        <div className="mb-8">
          <h1 className="text-white text-2xl font-bold">Data Mahasiswa</h1>
          <p className="text-zinc-500 text-sm mt-1">Kelola seluruh data mahasiswa terdaftar</p>
        </div>

        {/* Stats — 4 kartu */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Mahasiswa", value: data.length,
              icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
              color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", iconBg: "bg-blue-500/15",
            },
            {
              label: "Aktif", value: totalAktif,
              icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
              color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", iconBg: "bg-emerald-500/15",
            },
            {
              label: "Tidak Aktif", value: totalNonaktif,
              icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
              color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20", iconBg: "bg-red-500/15",
            },
            {
              label: "Rata-rata IPK", value: rataIpk,
              icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
              color: "text-teal-400", bg: "bg-teal-500/10", border: "border-teal-500/20", iconBg: "bg-teal-500/15",
            },
          ].map((s, i) => (
            <div key={i} className={`${s.bg} border ${s.border} rounded-2xl px-5 py-4 flex items-center gap-4`}>
              <div className={`w-10 h-10 rounded-xl ${s.iconBg} flex items-center justify-center flex-shrink-0 ${s.color}`}>
                {s.icon}
              </div>
              <div>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-zinc-500 text-xs mt-0.5">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama, NIM, atau jurusan..."
              className="w-full bg-white/5 border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 rounded-xl pl-10 pr-4 py-3 text-white placeholder-zinc-600 text-sm outline-none transition-all"
            />
          </div>
          <select
            value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-zinc-300 text-sm outline-none focus:border-blue-500 transition-all"
          >
            <option value="all" className="bg-[#13131f]">Semua Status</option>
            <option value="active" className="bg-[#13131f]">Aktif</option>
            <option value="inactive" className="bg-[#13131f]">Tidak Aktif</option>
          </select>
          <button
            onClick={() => setModalTambah(true)}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-all shadow-lg shadow-emerald-500/20 active:scale-[0.97] flex-shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Tambah Mahasiswa
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-16 gap-3">
            <span className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-zinc-500 text-sm">Memuat data...</span>
          </div>
        )}

        {/* Empty */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-16 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-4xl mb-3">🎓</div>
            <p className="text-zinc-400 font-medium">Data tidak ditemukan</p>
            <p className="text-zinc-600 text-sm mt-1">Coba ubah kata kunci pencarian</p>
          </div>
        )}

        {/* Card Grid */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((mhs, idx) => {
              const avatarGrad = avatarColors[idx % avatarColors.length];
              return (
                <div key={mhs.id} className="bg-[#13131f] rounded-2xl border border-white/10 shadow-lg hover:shadow-xl hover:border-white/20 transition-all duration-200 overflow-hidden">

                  {/* Card Header — banner gradient dark */}
                  <div className={`bg-gradient-to-r ${avatarGrad} px-5 py-4 relative`}>
                    <p className="text-white font-bold text-base truncate pr-10">{mhs.name}</p>
                    <p className="text-white/60 text-xs mt-0.5">{mhs.jurusan}</p>
                    {/* Avatar */}
                    <div className="absolute right-4 bottom-0 translate-y-1/2 w-11 h-11 rounded-full bg-[#13131f] border-2 border-[#13131f] shadow-lg flex items-center justify-center">
                      <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarGrad} flex items-center justify-center`}>
                        <span className="text-white text-sm font-bold uppercase">{mhs.name?.charAt(0)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="px-5 pt-8 pb-4">
                    <div className="space-y-2.5 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500 text-xs">NIM</span>
                        <span className="text-zinc-300 text-xs font-semibold">{mhs.nim}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500 text-xs">IPK</span>
                        <span className="text-white text-xs font-bold">{Number(mhs.ipk).toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500 text-xs">Status</span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border ${mhs.isactive ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25" : "bg-red-500/10 text-red-400 border-red-500/25"}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${mhs.isactive ? "bg-emerald-400" : "bg-red-400"}`} />
                          {mhs.isactive ? "Aktif" : "Nonaktif"}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="border-t border-white/5 pt-3 flex items-center justify-end gap-2">
                      <button onClick={() => setModalDetail(mhs)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 text-xs font-semibold transition-all border border-blue-500/20">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        Detail
                      </button>
                      <button onClick={() => setModalUpdate(mhs)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-semibold transition-all border border-emerald-500/20">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Update
                      </button>
                      <button onClick={() => setModalDelete(mhs)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-semibold transition-all border border-red-500/20">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!loading && filtered.length > 0 && (
          <p className="text-zinc-600 text-xs mt-4 text-right">
            Menampilkan {filtered.length} dari {data.length} mahasiswa
          </p>
        )}
      </main>

      <Footer />

      {modalDetail && <ModalDetail mhs={modalDetail} onClose={() => setModalDetail(null)} />}
      {modalUpdate && <ModalUpdate mhs={modalUpdate} onClose={() => setModalUpdate(null)} onSaved={fetchData} />}
      {modalTambah && <ModalTambah onClose={() => setModalTambah(false)} onSaved={fetchData} />}
      {modalDelete && <ModalDelete mhs={modalDelete} onClose={() => setModalDelete(null)} onDeleted={fetchData} />}
    </div>
  );
}