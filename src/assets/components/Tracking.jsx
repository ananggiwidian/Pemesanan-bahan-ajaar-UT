// src/pages/Tracking.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { dataPengguna, dataTracking } from "../../data";
import UTLogo from "../Foto/UT.png";

export default function Tracking({ userEmail, onLogout }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // search state
  const [doNumber, setDoNumber] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [result, setResult] = useState(null);

  // recent quick list (most available DOs)
  const recentDOs = Object.values(dataTracking || {}).slice(0, 6);

  useEffect(() => {
    const found = dataPengguna.find((u) => u.email === userEmail);
    setUser(found);
  }, [userEmail]);

  // reusable navigation
  const go = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  // helper to map status to progress and color
  const statusToProgress = (status) => {
    if (!status)
      return {
        pct: 0,
        color: "bg-gray-300",
        labelColor: "bg-gray-100 text-gray-700",
      };
    const s = status.toLowerCase();
    if (
      s.includes("dikirim") ||
      s.includes("selesai") ||
      s.includes("delivered")
    )
      return {
        pct: 100,
        color: "bg-green-500",
        labelColor: "bg-green-100 text-green-800",
      };
    if (
      s.includes("dalam perjalanan") ||
      s.includes("transit") ||
      s.includes("on the way")
    )
      return {
        pct: 60,
        color: "bg-yellow-400",
        labelColor: "bg-yellow-100 text-yellow-800",
      };
    if (s.includes("pickup") || s.includes("terima") || s.includes("received"))
      return {
        pct: 30,
        color: "bg-blue-400",
        labelColor: "bg-blue-100 text-blue-800",
      };
    return {
      pct: 10,
      color: "bg-gray-400",
      labelColor: "bg-gray-100 text-gray-700",
    };
  };

  const handleSearchDO = (e) => {
    e && e.preventDefault();
    setErrorMsg("");
    setResult(null);

    const key = (doNumber || "").trim();
    if (!key) {
      setErrorMsg("Masukkan Nomor DO terlebih dahulu.");
      return;
    }

    const found = dataTracking[key];
    if (!found) {
      setErrorMsg("Nomor DO tidak ditemukan.");
      return;
    }

    setResult(found);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div
            role="button"
            tabIndex={0}
            onClick={() => go("/dashboard")}
            onKeyDown={(e) => {
              if (e.key === "Enter") go("/dashboard");
            }}
            className="flex items-center space-x-3 cursor-pointer select-none"
          >
            <img src={UTLogo} alt="UT Logo" className="w-10 h-10" />
            <h1 className="text-xl font-bold text-blue-600 tracking-wide">
              SITTA Dashboard
            </h1>
          </div>

          {/* mobile toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="focus:outline-none"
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

          {/* desktop nav */}
          <div className="hidden md:flex space-x-4 items-center">
            <button
              onClick={() => go("/informasi")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
            >
              Informasi Bahan Ajar
            </button>
            <button
              onClick={() => go("/tracking")}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
            >
              Tracking Pengiriman
            </button>
            <div className="relative group">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition">
                Laporan
              </button>
              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-md mt-2 w-56">
                <button
                  onClick={() => go("/laporan/progress")}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Monitoring Progress
                </button>
                <button
                  onClick={() => go("/laporan/rekap")}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Rekap Bahan Ajar
                </button>
              </div>
            </div>
            <button
              onClick={() => go("/histori")}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition"
            >
              Histori Transaksi
            </button>
          </div>
        </div>

        {/* mobile nav content */}
        {menuOpen && (
          <div className="md:hidden bg-white shadow-md">
            <div className="flex flex-col items-start px-6 py-4 space-y-3">
              <button
                onClick={() => go("/informasi")}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-left"
              >
                Informasi Bahan Ajar
              </button>
              <button
                onClick={() => go("/tracking")}
                className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-left"
              >
                Tracking Pengiriman
              </button>
              <button
                onClick={() => go("/laporan/progress")}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-left"
              >
                Monitoring Progress DO
              </button>
              <button
                onClick={() => go("/laporan/rekap")}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-left"
              >
                Rekap Bahan Ajar
              </button>
              <button
                onClick={() => go("/histori")}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-left"
              >
                Histori Transaksi
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* MAIN: Top quick cards row (consistent with dashboard) */}
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 overflow-x-auto no-scrollbar py-4">
            <div
              onClick={() => go("/informasi")}
              role="button"
              className="min-w-[240px] cursor-pointer flex-1 bg-white shadow rounded-xl p-5"
            >
              <h4 className="text-blue-600 font-semibold">
                Informasi Bahan Ajar
              </h4>
              <p className="text-sm text-gray-600 mt-2">
                Daftar & stok bahan ajar.
              </p>
            </div>
            <div
              className="min-w-[240px] cursor-pointer flex-1 bg-white shadow rounded-xl p-5"
              onClick={() => go("/tracking")}
            >
              <h4 className="text-green-600 font-semibold">
                Tracking Pengiriman
              </h4>
              <p className="text-sm text-gray-600 mt-2">
                Cari nomor DO dan pantau status.
              </p>
            </div>
            <div
              className="min-w-[240px] cursor-pointer flex-1 bg-white shadow rounded-xl p-5"
              onClick={() => go("/laporan/progress")}
            >
              <h4 className="text-yellow-600 font-semibold">
                Laporan Progress
              </h4>
              <p className="text-sm text-gray-600 mt-2">
                Monitoring DO & rekap.
              </p>
            </div>
            <div
              className="min-w-[240px] cursor-pointer flex-1 bg-white shadow rounded-xl p-5"
              onClick={() => go("/histori")}
            >
              <h4 className="text-purple-600 font-semibold">
                Histori Transaksi
              </h4>
              <p className="text-sm text-gray-600 mt-2">
                Catatan transaksi sebelumnya.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* TRACKING HERO (centered, polished) */}
      <section className="relative bg-yellow-50">
        <div className="min-h-[calc(100vh-64px-160px)] flex items-center justify-center px-6">
          <div className="w-full max-w-6xl bg-gradient-to-b from-yellow-50 to-white rounded-2xl shadow-lg p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Search panel */}
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl font-bold text-yellow-900">
                Lacak Pengiriman Anda
              </h2>
              <p className="text-gray-600">
                Masukkan nomor Delivery Order (DO) untuk melihat status, detail
                ekspedisi, dan riwayat perjalanan.
              </p>

              <form onSubmit={handleSearchDO} className="mt-4 flex gap-3">
                <input
                  value={doNumber}
                  onChange={(e) => setDoNumber(e.target.value)}
                  className="flex-1 p-3 rounded-full border border-yellow-200 shadow-sm focus:outline-none"
                  placeholder="Contoh: 2023001234"
                  type="text"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-gradient-to-b from-yellow-200 to-yellow-300 hover:to-yellow-400 font-semibold"
                >
                  Cari
                </button>
              </form>

              {errorMsg && (
                <div className="text-sm text-red-600 mt-2">{errorMsg}</div>
              )}

              {/* result card */}
              {result && (
                <div className="mt-4 bg-white border rounded-xl p-4 shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {result.nama}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Nomor DO: {result.nomorDO}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`${
                          statusToProgress(result.status).labelColor
                        } px-3 py-1 rounded-full text-sm font-medium`}
                      >
                        {result.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="w-full bg-gray-200 h-3 rounded-full">
                      <div
                        className={`${
                          statusToProgress(result.status).color
                        } h-3 rounded-full`}
                        style={{
                          width: `${statusToProgress(result.status).pct}%`,
                        }}
                      />
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {statusToProgress(result.status).pct}% complete
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700">
                    <div>
                      <strong>Ekspedisi:</strong> {result.ekspedisi}
                    </div>
                    <div>
                      <strong>Tanggal:</strong> {result.tanggalKirim}
                    </div>
                    <div>
                      <strong>Paket:</strong> {result.paket}
                    </div>
                    <div>
                      <strong>Total:</strong> {result.total}
                    </div>
                  </div>

                  <div className="mt-3">
                    <h4 className="text-sm font-medium text-gray-800 mb-2">
                      Riwayat
                    </h4>
                    <ul className="space-y-2">
                      {result.perjalanan && result.perjalanan.length ? (
                        result.perjalanan.map((p, i) => (
                          <li key={i} className="border rounded p-2 bg-gray-50">
                            <div className="text-xs text-gray-400">
                              {p.waktu}
                            </div>
                            <div className="text-sm">{p.keterangan}</div>
                          </li>
                        ))
                      ) : (
                        <li className="text-gray-500">
                          Belum ada riwayat perjalanan.
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Right: recent DOs + visual */}
            <div className="flex flex-col gap-4">
              <div className="bg-white rounded-xl p-4 shadow">
                <h4 className="font-semibold text-gray-800">Pencarian Cepat</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Klik salah satu DO di bawah untuk melihat detail.
                </p>

                <div className="mt-3 grid grid-cols-1 gap-3 max-h-64 overflow-auto pr-2">
                  {recentDOs.length ? (
                    recentDOs.map((d, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setResult(d);
                          setDoNumber(d.nomorDO);
                        }}
                        className="w-full text-left p-3 rounded-md hover:bg-gray-50 border flex justify-between items-start"
                      >
                        <div>
                          <div className="font-medium text-gray-800">
                            {d.nama}
                          </div>
                          <div className="text-xs text-gray-500">
                            DO: {d.nomorDO}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-500">
                            {d.ekspedisi}
                          </div>
                          <div className="text-xs mt-1">
                            <span
                              className={`${
                                statusToProgress(d.status).labelColor
                              } px-2 py-1 rounded-full text-xs`}
                            >
                              {d.status}
                            </span>
                          </div>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="text-sm text-gray-500">
                      Tidak ada data DO.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="pt-8 px-6 md:px-8">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm py-6">
          © {new Date().getFullYear()} SITTA - Sistem Informasi Tracking &
          Transaksi Bahan Ajar
        </div>
      </footer>
    </div>
  );
}
