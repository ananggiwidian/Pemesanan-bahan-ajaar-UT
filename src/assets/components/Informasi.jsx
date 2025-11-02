// src/pages/Informasi.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { dataPengguna, dataBahanAjar } from "../../data";
import UTLogo from "../Foto/UT.png";

// ✅ Modern way to import all images from src/assets/Foto using Vite's import.meta.glob
const modules = import.meta.glob("../../assets/Foto/*.{png,jpg,jpeg}", {
  eager: true,
  as: "url",
});

const localImages = {};
Object.entries(modules).forEach(([path, url]) => {
  const filename = path.split("/").pop();
  localImages[filename] = url;
});

// Helper to resolve cover source
const resolveCoverSrc = (coverValue) => {
  const filename = coverValue ? coverValue.split("/").pop() : "placeholder.png";
  return localImages[filename] || "/img/placeholder.png";
};

export default function Informasi({ userEmail }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // katalog states
  const [query, setQuery] = useState("");
  const [jenisFilter, setJenisFilter] = useState("");
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const found = dataPengguna.find((u) => u.email === userEmail);
    setUser(found || null);
    setItems(dataBahanAjar || []);
  }, [userEmail]);

  const go = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  const filtered = items.filter((it) => {
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      (it.namaBarang && it.namaBarang.toLowerCase().includes(q)) ||
      (it.kodeBarang && it.kodeBarang.toLowerCase().includes(q)) ||
      (it.kodeLokasi && it.kodeLokasi.toLowerCase().includes(q));
    const matchJenis = !jenisFilter || it.jenisBarang === jenisFilter;
    return matchQ && matchJenis;
  });

  const jenisOptions = Array.from(
    new Set((items || []).map((i) => i.jenisBarang))
  ).filter(Boolean);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR - Improved for mobile */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div
            role="button"
            tabIndex={0}
            onClick={() => go("/dashboard")}
            onKeyDown={(e) => {
              if (e.key === "Enter") go("/dashboard");
            }}
            className="flex items-center space-x-2 cursor-pointer select-none"
          >
            <img
              src={UTLogo}
              alt="UT Logo"
              className="w-8 h-8 sm:w-10 sm:h-10"
            />
            <h1 className="text-xl font-bold text-blue-600 tracking-wide">
              SITTA Dashboard
            </h1>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex space-x-2 lg:space-x-4 items-center">
            <button
              onClick={() => go("/informasi")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 lg:px-4 lg:py-2 rounded-lg transition text-sm lg:text-base"
            >
              Informasi Bahan Ajar
            </button>
            <button
              onClick={() => go("/tracking")}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 lg:px-4 lg:py-2 rounded-lg transition text-sm lg:text-base"
            >
              Tracking Pengiriman
            </button>
            <div className="relative group">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 lg:px-4 lg:py-2 rounded-lg transition text-sm lg:text-base">
                Laporan
              </button>
              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-md mt-2 w-48 lg:w-56 right-0">
                <button
                  onClick={() => go("/laporan/progress")}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                >
                  Monitoring Progress
                </button>
                <button
                  onClick={() => go("/laporan/rekap")}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                >
                  Rekap Bahan Ajar
                </button>
              </div>
            </div>
            <button
              onClick={() => go("/histori")}
              className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-2 lg:px-4 lg:py-2 rounded-lg transition text-sm lg:text-base"
            >
              Histori Transaksi
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <div className="md:hidden bg-white shadow-lg border-t">
            <div className="flex flex-col items-stretch px-4 py-3 space-y-2">
              <button
                onClick={() => go("/informasi")}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg text-left transition"
              >
                Informasi Bahan Ajar
              </button>
              <button
                onClick={() => go("/tracking")}
                className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-lg text-left transition"
              >
                Tracking Pengiriman
              </button>
              <button
                onClick={() => go("/laporan/progress")}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-3 rounded-lg text-left transition"
              >
                Monitoring Progress
              </button>
              <button
                onClick={() => go("/laporan/rekap")}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-3 rounded-lg text-left transition"
              >
                Rekap Bahan Ajar
              </button>
              <button
                onClick={() => go("/histori")}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white px-4 py-3 rounded-lg text-left transition"
              >
                Histori Transaksi
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* PAGE CONTENT - Improved responsive layout */}
      <main className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          {/* Header Section - Improved for mobile */}
          <div className="flex flex-col gap-4 mb-6">
            <div className="text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
                Katalog Bahan Ajar
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Daftar bahan ajar yang tersedia — cari, filter, dan lihat
                detail.
              </p>
            </div>

            {/* Search and Filter - Stack on mobile */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center sm:justify-between">
              {/* Search Bar */}
              <div className="flex items-center bg-white rounded-full px-3 shadow-sm border w-full sm:w-auto">
                <input
                  className="px-3 py-2 rounded-full outline-none w-full text-sm"
                  placeholder="Cari nama buku / kode..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="text-sm text-gray-500 px-2 hover:text-gray-700"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Filter and Reset */}
              <div className="flex gap-2 items-center">
                <select
                  value={jenisFilter}
                  onChange={(e) => setJenisFilter(e.target.value)}
                  className="rounded-lg border px-3 py-2 bg-white text-sm w-full sm:w-auto"
                >
                  <option value="">Semua Jenis</option>
                  {jenisOptions.map((j) => (
                    <option key={j} value={j}>
                      {j}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => {
                    setQuery("");
                    setJenisFilter("");
                  }}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm whitespace-nowrap transition"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Grid katalog - Improved responsive grid */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filtered.length ? (
              filtered.map((b, idx) => {
                const src = resolveCoverSrc(b.cover);

                return (
                  <div
                    key={idx}
                    className="bg-white shadow rounded-lg overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-200"
                  >
                    {/* Book Cover */}
                    <div className="h-40 sm:h-44 bg-gray-100 flex items-center justify-center overflow-hidden">
                      <img
                        src={src}
                        alt={b.namaBarang}
                        className="object-cover w-full h-full"
                        onError={(e) => {
                          e.currentTarget.src = "/img/placeholder.png";
                        }}
                      />
                    </div>

                    {/* Book Info */}
                    <div className="p-3 sm:p-4 flex-1 flex flex-col">
                      <h3 className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-2">
                        {b.namaBarang}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {b.kodeBarang} • {b.kodeLokasi}
                      </p>

                      <div className="mt-2 sm:mt-3 flex items-center justify-between text-xs sm:text-sm text-gray-700">
                        <div>ed. {b.edisi}</div>
                        <div>
                          stok: <span className="font-medium">{b.stok}</span>
                        </div>
                      </div>

                      <div className="mt-3 sm:mt-4 flex items-center justify-between gap-2">
                        <button
                          onClick={() => setSelected(b)}
                          className="text-xs sm:text-sm bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-md flex-1 text-center transition"
                        >
                          Detail
                        </button>
                        <button className="text-xs sm:text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 sm:px-3 sm:py-2 rounded-md flex-1 text-center transition">
                          Pinjam
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full text-center text-gray-500 py-12">
                <div className="text-lg font-medium mb-2">Tidak ada hasil</div>
                <p className="text-sm">
                  Coba ubah kata kunci pencarian atau filter
                </p>
              </div>
            )}
          </div>

          {/* Results count */}
          {filtered.length > 0 && (
            <div className="mt-6 text-center text-sm text-gray-500">
              Menampilkan {filtered.length} dari {items.length} bahan ajar
            </div>
          )}
        </div>
      </main>

      {/* Modal: detail bahan ajar - Improved for mobile */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-4">
          <div
            className="bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between p-4 border-b sticky top-0 bg-white">
              <h3 className="text-lg font-semibold pr-4">
                {selected.namaBarang}
              </h3>
              <button
                onClick={() => setSelected(null)}
                className="text-gray-500 hover:text-red-500 text-xl p-1"
              >
                ✕
              </button>
            </div>

            <div className="p-4 flex flex-col sm:flex-row gap-4">
              <div className="sm:w-1/3">
                <img
                  src={resolveCoverSrc(selected.cover)}
                  alt={selected.namaBarang}
                  className="w-full h-48 sm:h-56 object-cover rounded-lg"
                  onError={(e) => {
                    e.currentTarget.src = "/img/placeholder.png";
                  }}
                />
              </div>

              <div className="sm:w-2/3 space-y-3">
                <div className="grid grid-cols-1 gap-2">
                  <InfoItem label="Kode Lokasi" value={selected.kodeLokasi} />
                  <InfoItem label="Kode Barang" value={selected.kodeBarang} />
                  <InfoItem label="Jenis" value={selected.jenisBarang} />
                  <InfoItem label="Edisi" value={selected.edisi} />
                  <InfoItem label="Stok" value={selected.stok} />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg flex-1 text-center transition">
                    Pinjam Buku
                  </button>
                  <button
                    onClick={() => setSelected(null)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg flex-1 text-center transition"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper component for modal info items
const InfoItem = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-gray-100">
    <span className="text-sm font-medium text-gray-600">{label}:</span>
    <span className="text-sm text-gray-800 mt-1 sm:mt-0">{value || "-"}</span>
  </div>
);
