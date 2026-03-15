import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  // Verifikasi token ke backend saat pertama kali app dibuka
  useEffect(() => {
    const verify = async () => {
      const savedUser = localStorage.getItem("user");
      if (!savedUser) {
        // Tidak ada data di localStorage → belum login
        setReady(true);
        return;
      }
      try {
        // Cek apakah cookie/token masih valid ke backend
        const res = await fetch("http://localhost:3000/mahasiswa", {
          method: "GET",
          credentials: "include",
        });
        if (res.ok) {
          // Token masih valid → set user
          setUser(JSON.parse(savedUser));
        } else {
          // Token expired atau tidak valid → hapus data lokal
          localStorage.removeItem("user");
          localStorage.removeItem("token");
          setUser(null);
        }
      } catch {
        // Jika server mati, tetap cek localStorage saja
        setUser(JSON.parse(savedUser));
      } finally {
        setReady(true);
      }
    };
    verify();
  }, []);

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);
  };

  const logout = async () => {
    try {
      await fetch("http://localhost:3000/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // tetap lanjut logout meski server error
    }
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  // Tampilkan loading spinner dulu sampai verifikasi selesai
  if (!ready) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <div style={{
          width: 32,
          height: 32,
          border: "2px solid #7c3aed",
          borderTopColor: "transparent",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);