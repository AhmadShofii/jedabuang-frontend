import { useEffect, useState } from "react";
import Header from "./components/Header";
import AuthPanel from "./components/AuthPanel";
import DashboardSummary from "./components/DashboardSummary";
import BarangForm from "./components/BarangForm";
import BarangList from "./components/BarangList";
import "./App.css";

const API_URL = "http://localhost:3000/barang";
const AI_API_URL = "http://localhost:3000/ai/draft-barang";

export default function App() {
  const [token, setToken] = useState("");
  const [barangList, setBarangList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();

    async function fetchBarang() {
      try {
        const res = await fetch(API_URL, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error("Gagal mengambil data barang dari server.");
        }
        const data = await res.json();
        setBarangList(data);
        setError("");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Terjadi kesalahan koneksi ke backend.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchBarang();
    return () => controller.abort();
  }, [token]);

  function handleAuthenticated(accessToken) {
    setError("");
    setLoading(true);
    setToken(accessToken);
  }

  function handleLogout() {
    setToken("");
    setBarangList([]);
    setError("");
    setLoading(false);
  }

  async function handleBantuAI(description) {
    let response;
    try {
      response = await fetch(AI_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ description }),
      });
    } catch {
      throw new Error("Tidak dapat terhubung ke backend AI. Coba lagi nanti.");
    }

    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error("Backend AI mengirim response yang tidak dapat dibaca.");
    }

    if (!response.ok) {
      throw new Error(
        Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message || "Draf AI gagal dibuat.",
      );
    }

    return data;
  }

  async function handleTambahBarang(barangBaru) {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nama: barangBaru.nama,
          kategori: barangBaru.kategori,
          alasan: barangBaru.alasan,
          tanggalMasuk: barangBaru.tanggalMasuk,
          status: barangBaru.status,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const pesan = Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message || "Gagal menambahkan barang.";
        alert(pesan);
        return;
      }

      setBarangList((sebelumnya) => [data, ...sebelumnya]);
    } catch {
      alert("Tidak dapat terhubung ke server backend.");
    }
  }

  async function handleUbahStatus(id, statusBaru) {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: statusBaru }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Gagal mengubah status barang.");
        return;
      }

      setBarangList((sebelumnya) =>
        sebelumnya.map((item) => (item.id === id ? data : item))
      );
    } catch {
      alert("Tidak dapat terhubung ke server backend.");
    }
  }

  async function handleHapusBarang(id) {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.message || "Gagal menghapus barang.");
        return;
      }

      setBarangList((sebelumnya) =>
        sebelumnya.filter((item) => item.id !== id)
      );
    } catch {
      alert("Tidak dapat terhubung ke server backend.");
    }
  }

  return (
    <>
      <Header isAuthenticated={Boolean(token)} />

      <main className="container main-content">
        {!token ? (
          <AuthPanel onAuthenticated={handleAuthenticated} />
        ) : (
          <>
            <div className="session-bar">
              <span>Anda login dan dapat mengelola data barang.</span>
              <button type="button" onClick={handleLogout}>
                Logout
              </button>
            </div>
            <DashboardSummary barangList={barangList} />

            <BarangForm
              onTambah={handleTambahBarang}
              onBantuAI={handleBantuAI}
            />

            {error && (
              <p style={{ color: "#b91c1c", marginBottom: "1rem" }}>{error}</p>
            )}

            {loading ? (
              <p>Memuat daftar barang...</p>
            ) : (
              <BarangList
                barangList={barangList}
                onUbahStatus={handleUbahStatus}
                onHapus={handleHapusBarang}
              />
            )}
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <strong>JedaBuang.</strong>
          <span>Barang lama, kesempatan baru.</span>
          <small>© 2026 JedaBuang</small>
        </div>
      </footer>
    </>
  );
}
