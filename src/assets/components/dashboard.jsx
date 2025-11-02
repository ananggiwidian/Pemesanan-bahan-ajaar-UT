import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { dataPengguna, dataTracking, dataBahanAjar } from "../../data";
import UTLogo from "../Foto/UT.png";

export default function Dashboard({ userEmail, onLogout }) {
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState("");
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // HERO / tracking states
  const [doNumber, setDoNumber] = useState("");
  const [trackingResult, setTrackingResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  // Stats states
  const [stats, setStats] = useState({
    totalBahanAjar: 0,
    bahanAjarTersedia: 0,
    dalamPengiriman: 0,
    transaksiBulanIni: 0,
  });

  // Recent activities
  const [recentActivities, setRecentActivities] = useState([]);

  // Ambil data user berdasarkan email login
  useEffect(() => {
    const foundUser = dataPengguna.find((u) => u.email === userEmail);
    setUser(foundUser);
  }, [userEmail]);

  // Greeting otomatis
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 11) setGreeting("Selamat Pagi ☀️");
    else if (hour < 15) setGreeting("Selamat Siang 🌤️");
    else if (hour < 19) setGreeting("Selamat Sore 🌇");
    else setGreeting("Selamat Malam 🌙");
  }, []);

  // Calculate stats
  useEffect(() => {
    // Total bahan ajar
    const totalBahanAjar = dataBahanAjar.length;

    // Bahan ajar tersedia (stok > 0)
    const bahanAjarTersedia = dataBahanAjar.filter(
      (item) => item.stok > 0
    ).length;

    // Dalam pengiriman (tracking yang statusnya belum selesai)
    const dalamPengiriman = Object.values(dataTracking).filter(
      (item) =>
        !item.status.toLowerCase().includes("selesai") &&
        !item.status.toLowerCase().includes("delivered")
    ).length;

    // Transaksi bulan ini (contoh sederhana)
    const transaksiBulanIni = Math.floor(Math.random() * 50) + 20;

    setStats({
      totalBahanAjar,
      bahanAjarTersedia,
      dalamPengiriman,
      transaksiBulanIni,
    });

    // Recent activities
    const activities = [
      {
        id: 1,
        type: "peminjaman",
        user: "John Doe",
        item: "Pengantar Ekonomi",
        time: "2 jam lalu",
      },
      {
        id: 2,
        type: "pengembalian",
        user: "Jane Smith",
        item: "Matematika Dasar",
        time: "5 jam lalu",
      },
      {
        id: 3,
        type: "pengiriman",
        user: "System",
        item: "DO-20240001",
        time: "1 hari lalu",
      },
      {
        id: 4,
        type: "update",
        user: "Admin",
        item: "Stok buku diperbarui",
        time: "1 hari lalu",
      },
      {
        id: 5,
        type: "peminjaman",
        user: "Robert Johnson",
        item: "Sejarah Indonesia",
        time: "2 hari lalu",
      },
    ];
    setRecentActivities(activities);
  }, []);

  // Cari tracking berdasarkan nomor DO
  const handleSearchDO = (e) => {
    e && e.preventDefault();
    setTrackingResult(null);
    setErrorMsg("");

    const key = doNumber?.trim();
    if (!key) {
      setErrorMsg("Masukkan Nomor DO terlebih dahulu.");
      return;
    }

    const found = dataTracking[key];
    if (!found) {
      setErrorMsg("Nomor DO tidak ditemukan.");
      return;
    }

    setTrackingResult(found);
  };

  // helper: status -> percent + color
  const statusToProgress = (status) => {
    if (!status) return { pct: 0, color: "bg-gray-300" };
    const s = status.toLowerCase();
    if (
      s.includes("dikirim") ||
      s.includes("selesai") ||
      s.includes("delivered")
    ) {
      return { pct: 100, color: "bg-green-500" };
    }
    if (
      s.includes("dalam perjalanan") ||
      s.includes("on the way") ||
      s.includes("transit")
    ) {
      return { pct: 60, color: "bg-yellow-400" };
    }
    if (
      s.includes("pickup") ||
      s.includes("received") ||
      s.includes("terima")
    ) {
      return { pct: 30, color: "bg-blue-400" };
    }
    return { pct: 10, color: "bg-gray-400" };
  };

  // helper navigate wrapper to keep code concise
  const go = (path) => {
    setMenuOpen(false); // close mobile menu if open
    navigate(path);
  };

  // Get activity icon based on type
  const getActivityIcon = (type) => {
    switch (type) {
      case "peminjaman":
        return "📚";
      case "pengembalian":
        return "🔄";
      case "pengiriman":
        return "🚚";
      case "update":
        return "📝";
      default:
        return "📌";
    }
  };

  // Get activity color based on type
  const getActivityColor = (type) => {
    switch (type) {
      case "peminjaman":
        return "text-blue-600";
      case "pengembalian":
        return "text-green-600";
      case "pengiriman":
        return "text-orange-600";
      case "update":
        return "text-purple-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          {/* Logo kiri (sekarang tombol menuju /dashboard) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => go("/dashboard")}
            onKeyDown={(e) => {
              if (e.key === "Enter") go("/dashboard");
            }}
            className="flex items-center space-x-2 sm:space-x-3 cursor-pointer select-none"
          >
            <img
              src={UTLogo}
              alt="Logo SITTA"
              className="w-8 h-8 sm:w-10 sm:h-10"
            />
            <h1 className="text-lg sm:text-xl font-bold text-blue-600 tracking-wide">
              SITTA
            </h1>
          </div>

          {/* Tombol hamburger untuk HP */}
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

          {/* Menu navigasi (desktop) */}
          <div className="hidden md:flex space-x-2 lg:space-x-4 items-center">
            <button
              onClick={() => go("/informasi")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 lg:px-4 lg:py-2 rounded-lg transition text-sm lg:text-base"
            >
              Informasi
            </button>

            <button
              onClick={() => go("/tracking")}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 lg:px-4 lg:py-2 rounded-lg transition text-sm lg:text-base"
            >
              Tracking
            </button>

            <div className="relative group">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 lg:px-4 lg:py-2 rounded-lg transition text-sm lg:text-base">
                Laporan
              </button>
              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-md mt-2 w-48 lg:w-60 right-0">
                <button
                  onClick={() => go("/laporan/progress")}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                >
                  Monitoring Progress DO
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
              Histori
            </button>
          </div>
        </div>

        {/* Menu navigasi (mobile) */}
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
                Monitoring Progress DO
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

      {/* =========================
          MAIN CARDS — DI ATAS HERO
         ========================= */}
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          {/* Horizontal scroll row: single-line with 4 cards */}
          <div className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar py-4 px-1">
            {/* Card 1 */}
            <div
              onClick={() => go("/informasi")}
              role="button"
              className="min-w-[240px] sm:min-w-[260px] lg:min-w-0 cursor-pointer flex-1 bg-white shadow rounded-xl p-4 sm:p-6 hover:shadow-md transition-all"
            >
              <h3 className="font-semibold text-base sm:text-lg mb-2 text-blue-600">
                📚 Informasi Bahan Ajar
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Lihat daftar bahan ajar terbaru, status, dan detail penerbitan.
              </p>
            </div>

            {/* Card 2 */}
            <div
              onClick={() => go("/tracking")}
              role="button"
              className="min-w-[240px] sm:min-w-[260px] lg:min-w-0 cursor-pointer flex-1 bg-white shadow rounded-xl p-4 sm:p-6 hover:shadow-md transition-all"
            >
              <h3 className="font-semibold text-base sm:text-lg mb-2 text-green-600">
                🚚 Tracking Pengiriman
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Pantau pengiriman bahan ajar dari gudang ke lokasi tujuan.
              </p>
            </div>

            {/* Card 3 */}
            <div
              onClick={() => go("/laporan/progress")}
              role="button"
              className="min-w-[240px] sm:min-w-[260px] lg:min-w-0 cursor-pointer flex-1 bg-white shadow rounded-xl p-4 sm:p-6 hover:shadow-md transition-all"
            >
              <h3 className="font-semibold text-base sm:text-lg mb-2 text-yellow-600">
                📊 Laporan Progress
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Monitoring DO bahan ajar dan rekap laporan pengiriman.
              </p>
            </div>

            {/* Card 4 */}
            <div
              onClick={() => go("/histori")}
              role="button"
              className="min-w-[240px] sm:min-w-[260px] lg:min-w-0 cursor-pointer flex-1 bg-white shadow rounded-xl p-4 sm:p-6 hover:shadow-md transition-all"
            >
              <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-600">
                📋 Histori Transaksi
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Lihat catatan transaksi bahan ajar sebelumnya untuk pelacakan.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          HERO SECTION (CENTERED)
         ========================= */}
      <div className="relative bg-yellow-50">
        <div className="py-12 sm:py-16 flex items-center justify-center">
          <div className="max-w-5xl w-full px-3 sm:px-6">
            <div className="bg-yellow-50 rounded-2xl p-6 sm:p-8 md:p-12 flex flex-col-reverse lg:flex-row items-center gap-6 sm:gap-8">
              {/* Left: text + search (centered) */}
              <div className="w-full lg:w-1/2 text-center lg:text-left">
                <div className="mb-4">
                  <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl text-yellow-900 leading-tight">
                    {greeting}, {user?.nama || "Pengguna"}!
                  </h1>
                  <p className="text-yellow-700 mt-2 text-sm sm:text-base">
                    Selamat datang di Sistem Informasi Tracking & Transaksi
                    Bahan Ajar
                  </p>
                </div>

                <h2 className="font-bold text-xl sm:text-2xl md:text-3xl text-yellow-900 mb-4 sm:mb-6">
                  Cari status pengiriman bahan ajar dengan cepat
                </h2>

                <form onSubmit={handleSearchDO} className="w-full">
                  <div className="relative flex items-center p-1 rounded-full bg-white border border-yellow-200 shadow-md sm:p-2">
                    <input
                      placeholder="Masukkan Nomor Delivery Order..."
                      className="w-full p-3 sm:p-4 rounded-full text-sm focus:outline-none"
                      type="text"
                      value={doNumber}
                      onChange={(e) => setDoNumber(e.target.value)}
                    />

                    <button
                      type="submit"
                      title="Cari"
                      className="ml-auto py-2 sm:py-3 px-4 sm:px-6 rounded-full text-center transition bg-gradient-to-b from-yellow-200 to-yellow-300 hover:to-yellow-400 active:from-yellow-400 focus:from-yellow-400"
                    >
                      <span className="hidden text-yellow-900 font-semibold sm:block">
                        Cari
                      </span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 mx-auto text-yellow-900 sm:hidden"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                      >
                        <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
                      </svg>
                    </button>
                  </div>
                </form>

                <p className="mt-4 sm:mt-6 text-gray-700 text-sm sm:text-base">
                  Masukkan nomor Delivery Order untuk melihat nama penerima,
                  status pengiriman, dan detail ekspedisi.
                </p>

                {/* Error message */}
                {errorMsg && (
                  <div className="mt-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                    {errorMsg}
                  </div>
                )}

                {/* Tracking result (ke bawah form) */}
                {trackingResult && (
                  <div className="mt-6 bg-white rounded-xl shadow p-4 sm:p-5 text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                          {trackingResult.nama}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Nomor DO: {trackingResult.nomorDO}
                        </p>
                      </div>
                      {/* status badge */}
                      <div className="text-right">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            statusToProgress(trackingResult.status).color ===
                            "bg-green-500"
                              ? "bg-green-100 text-green-800"
                              : statusToProgress(trackingResult.status)
                                  .color === "bg-yellow-400"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {trackingResult.status}
                        </span>
                      </div>
                    </div>

                    {/* progress bar */}
                    <div className="mt-4">
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className={`${
                            statusToProgress(trackingResult.status).color
                          } h-3 rounded-full`}
                          style={{
                            width: `${
                              statusToProgress(trackingResult.status).pct
                            }%`,
                          }}
                        />
                      </div>
                      <div className="mt-1 text-xs text-gray-500">
                        {statusToProgress(trackingResult.status).pct}% complete
                      </div>
                    </div>

                    {/* details */}
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                      <div>
                        <strong>Ekspedisi:</strong> {trackingResult.ekspedisi}
                      </div>
                      <div>
                        <strong>Tanggal Kirim:</strong>{" "}
                        {trackingResult.tanggalKirim}
                      </div>
                      <div>
                        <strong>Paket:</strong> {trackingResult.paket}
                      </div>
                      <div>
                        <strong>Total:</strong> {trackingResult.total}
                      </div>
                    </div>

                    {/* perjalanan (timeline) */}
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-gray-800 mb-2">
                        Riwayat Perjalanan
                      </h4>
                      <ul className="text-sm text-gray-600 space-y-2">
                        {trackingResult.perjalanan &&
                        trackingResult.perjalanan.length > 0 ? (
                          trackingResult.perjalanan.map((p, idx) => (
                            <li
                              key={idx}
                              className="bg-gray-50 border rounded p-2"
                            >
                              <div className="text-xs text-gray-400">
                                {p.waktu}
                              </div>
                              <div>{p.keterangan}</div>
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

              {/* Right: Illustration/Image */}
              <div className="w-full lg:w-1/2 flex justify-center">
                <div className="w-full max-w-md">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-yellow-200">
                    <div className="text-center">
                      <div className="text-6xl mb-4">📦</div>
                      <h3 className="text-xl font-bold text-yellow-800 mb-2">
                        Sistem Tracking Terintegrasi
                      </h3>
                      <p className="text-yellow-700 text-sm">
                        Pantau semua pengiriman bahan ajar dalam satu platform
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          STATISTICS SECTION
         ========================= */}
      <div className="bg-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8 sm:mb-12">
            📊 Statistik Sistem
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Stat 1 */}
            <div className="bg-blue-50 rounded-xl p-4 sm:p-6 text-center border border-blue-200">
              <div className="text-3xl text-blue-600 mb-2">📚</div>
              <h3 className="text-lg sm:text-xl font-bold text-blue-800">
                {stats.totalBahanAjar}
              </h3>
              <p className="text-blue-600 text-sm sm:text-base">
                Total Bahan Ajar
              </p>
            </div>

            {/* Stat 2 */}
            <div className="bg-green-50 rounded-xl p-4 sm:p-6 text-center border border-green-200">
              <div className="text-3xl text-green-600 mb-2">✅</div>
              <h3 className="text-lg sm:text-xl font-bold text-green-800">
                {stats.bahanAjarTersedia}
              </h3>
              <p className="text-green-600 text-sm sm:text-base">Tersedia</p>
            </div>

            {/* Stat 3 */}
            <div className="bg-orange-50 rounded-xl p-4 sm:p-6 text-center border border-orange-200">
              <div className="text-3xl text-orange-600 mb-2">🚚</div>
              <h3 className="text-lg sm:text-xl font-bold text-orange-800">
                {stats.dalamPengiriman}
              </h3>
              <p className="text-orange-600 text-sm sm:text-base">
                Dalam Pengiriman
              </p>
            </div>

            {/* Stat 4 */}
            <div className="bg-purple-50 rounded-xl p-4 sm:p-6 text-center border border-purple-200">
              <div className="text-3xl text-purple-600 mb-2">📈</div>
              <h3 className="text-lg sm:text-xl font-bold text-purple-800">
                {stats.transaksiBulanIni}
              </h3>
              <p className="text-purple-600 text-sm sm:text-base">
                Transaksi Bulan Ini
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          RECENT ACTIVITIES & QUICK ACTIONS
         ========================= */}
      <div className="bg-gray-50 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Recent Activities */}
            <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center">
                <span className="mr-2">🕐</span>
                Aktivitas Terbaru
              </h3>
              <div className="space-y-3">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <span className="text-lg">
                      {getActivityIcon(activity.type)}
                    </span>
                    <div className="flex-1">
                      <p
                        className={`text-sm font-medium ${getActivityColor(
                          activity.type
                        )}`}
                      >
                        {activity.user} - {activity.item}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => go("/histori")}
                className="w-full mt-4 text-center text-blue-600 hover:text-blue-700 text-sm font-medium py-2"
              >
                Lihat Semua Aktivitas →
              </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center">
                <span className="mr-2">⚡</span>
                Akses Cepat
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <button
                  onClick={() => go("/informasi")}
                  className="bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg p-4 text-center transition-colors"
                >
                  <div className="text-2xl text-blue-600 mb-2">📚</div>
                  <p className="text-blue-800 font-medium text-sm">
                    Cari Bahan Ajar
                  </p>
                </button>

                <button
                  onClick={() => go("/tracking")}
                  className="bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg p-4 text-center transition-colors"
                >
                  <div className="text-2xl text-green-600 mb-2">🔍</div>
                  <p className="text-green-800 font-medium text-sm">
                    Tracking DO
                  </p>
                </button>

                <button
                  onClick={() => go("/laporan/progress")}
                  className="bg-yellow-50 hover:bg-yellow-100 border border-yellow-200 rounded-lg p-4 text-center transition-colors"
                >
                  <div className="text-2xl text-yellow-600 mb-2">📊</div>
                  <p className="text-yellow-800 font-medium text-sm">Laporan</p>
                </button>

                <button
                  onClick={() => go("/histori")}
                  className="bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg p-4 text-center transition-colors"
                >
                  <div className="text-2xl text-purple-600 mb-2">📋</div>
                  <p className="text-purple-800 font-medium text-sm">Histori</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-white border-t py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="text-center text-gray-500 text-sm">
            <p className="mb-2">
              © {new Date().getFullYear()} SITTA - Sistem Informasi Tracking &
              Transaksi Bahan Ajar
            </p>
            <p className="text-xs text-gray-400">
              Universitas Terbuka - Melayani dengan Teknologi
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
