const gambarKategori = {
  Elektronik:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  Pakaian:
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600",
  Buku:
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600",
  Perabot:
    "https://images.unsplash.com/photo-1503602642458-232111445657?w=600",
  Lainnya:
    "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=600",
};

export default function BarangCard({ barang, onUbahStatus, onHapus }) {
  const gambar =
    gambarKategori[barang.kategori] || gambarKategori.Lainnya;

  return (
    <article className="barang-card">
      <div className="barang-image">
        <img
          src={gambar}
          alt={`Ilustrasi kategori ${barang.kategori}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="barang-body">
        <span className="category-tag">
          {barang.kategori}
        </span>

        <h3>{barang.nama}</h3>

        <p>{barang.alasan}</p>

        <div className="barang-footer">
          <span className="barang-date">
            {barang.tanggalMasuk}
          </span>

          <span
            className={`status-tag status-${barang.status.toLowerCase()}`}
          >
            {barang.status}
          </span>
        </div>

        <div className="barang-actions" style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
          <select
            aria-label={`Ubah status ${barang.nama}`}
            value={barang.status}
            onChange={(e) => onUbahStatus?.(barang.id, e.target.value)}
            style={{ flex: 1, padding: "0.35rem 0.5rem", borderRadius: "6px" }}
          >
            <option value="Dipertimbangkan">Dipertimbangkan</option>
            <option value="Didonasikan">Didonasikan</option>
            <option value="Disimpan">Disimpan</option>
            <option value="Dibuang">Dibuang</option>
          </select>

          <button
            type="button"
            onClick={() => {
              if (window.confirm(`Yakin ingin menghapus "${barang.nama}"?`)) {
                onHapus?.(barang.id);
              }
            }}
            style={{
              padding: "0.35rem 0.75rem",
              borderRadius: "6px",
              border: "1px solid #dc2626",
              background: "transparent",
              color: "#dc2626",
              cursor: "pointer",
            }}
          >
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
}