import { useEffect, useState } from "react";
import Header from "./components/Header";
import DashboardSummary from "./components/DashboardSummary";
import BarangForm from "./components/BarangForm";
import BarangList from "./components/BarangList";
import "./App.css";

const API_URL = "http://localhost:3000/barang";

export default function App() {
  const [barangList, setBarangList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBarang() {
      try {
        setLoading(true);
        const res = await fetch(API_URL);
        if (!res.ok) {
          throw new Error("Gagal mengambil data barang dari server.");
        }
        const data = await res.json();
        setBarangList(data);
        setError("");
      } catch (err) {
        setError(err.message || "Terjadi kesalahan koneksi ke backend.");
      } finally {
        setLoading(false);
      }
    }

    fetchBarang();
  }, []);

  async function handleTambahBarang(barangBaru) {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
        headers: { "Content-Type": "application/json" },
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
      <Header />

      <main className="container main-content">
        <DashboardSummary barangList={barangList} />

        <BarangForm onTambah={handleTambahBarang} />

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
