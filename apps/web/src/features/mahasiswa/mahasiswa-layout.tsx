import { Outlet, Link, useLocation } from "@tanstack/react-router";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";

import {
  MahasiswaStateContext,
  useMahasiswaFeatureState,
} from "./state";

export function MahasiswaLayout() {
  const state = useMahasiswaFeatureState();

  const pathname = useLocation({
    select: (location) => location.pathname,
  });

  const menuStyle = (isActive: boolean): React.CSSProperties => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",

    minHeight: "44px",
    padding: "10px 18px",

    border: isActive
      ? "1px solid #991B1B"
      : "1px solid #9CA3AF",

    borderRadius: "6px",

    backgroundColor: isActive
      ? "#991B1B"
      : "#FFFFFF",

    color: isActive
      ? "#FFFFFF"
      : "#111111",

    fontFamily: "Inter, Arial, sans-serif",
    fontSize: "16px",
    fontWeight: 500,

    textDecoration: "none",
    whiteSpace: "nowrap",
    boxShadow: "none",
    cursor: "pointer",
  });

  return (
    <MahasiswaStateContext value={state}>

      <div
        className="min-h-screen pb-16 font-sans"
        style={{
          background: "#F8FAFC",
          color: "#111111",
        }}
      >

        {/* =============================
            NAVBAR MAHASISWA
        ============================== */}

        <header
          className="sticky top-0 z-30 bg-white"
          style={{
            borderBottom: "1px solid #D1D5DB",
          }}
        >

          <div
            className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between px-4 sm:px-6 lg:px-8"
            style={{
              minHeight: "76px",
              paddingTop: "12px",
              paddingBottom: "12px",
              gap: "20px",
            }}
          >

            {/* LOGO DAN PERIODE */}

            <div className="flex flex-wrap items-center gap-3">

              <div className="flex items-center gap-2">

                <div
                  className="flex items-center justify-center"
                  style={{
                    width: "38px",
                    height: "38px",
                    background: "#991B1B",
                    color: "#FFFFFF",
                    border: "1px solid #991B1B",
                    borderRadius: "7px",
                    fontSize: "18px",
                    fontWeight: 700,
                  }}
                >
                  K
                </div>

                <span
                  style={{
                    color: "#111111",
                    fontFamily: "Poppins, Arial, sans-serif",
                    fontSize: "18px",
                    fontWeight: 600,
                  }}
                >
                  KawanKRS
                </span>

              </div>

              <div
                style={{
                  border: "1px solid #D1D5DB",
                  background: "#F8FAFC",
                  borderRadius: "6px",
                  padding: "9px 12px",
                  color: "#111111",
                  fontSize: "14px",
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                }}
              >
                Periode: 2024/2025 Ganjil
              </div>

            </div>

            {/* =============================
                MENU NAVIGASI
            ============================== */}

            <nav
              aria-label="Navigasi mahasiswa"
              className="flex flex-wrap items-center justify-center"
              style={{
                gap: "12px",
              }}
            >

              {/* REKOMENDASI DI SEBELAH KIRI */}

              <Link
                to="/mahasiswa/rekomendasi"
                activeOptions={{ exact: true }}
                style={menuStyle(
                  pathname === "/mahasiswa/rekomendasi"
                )}
              >
                Rekomendasi Paket KRS
              </Link>

              {/* RIWAYAT STUDI DI SEBELAH KANAN */}

              <Link
                to="/mahasiswa/riwayat"
                activeOptions={{ exact: true }}
                style={menuStyle(
                  pathname === "/mahasiswa/riwayat"
                )}
              >
                Riwayat Studi
              </Link>

            </nav>

            {/* =============================
                PROFIL MAHASISWA
            ============================== */}

            <details className="relative">

              <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">

                <div className="text-right leading-tight">

                  <p
                    style={{
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "#111111",
                    }}
                  >
                    Nadya Salsabila
                  </p>

                  <p
                    style={{
                      fontSize: "13px",
                      color: "#374151",
                      marginTop: "4px",
                    }}
                  >
                    NIM 2106721094
                  </p>

                </div>

                <Avatar
                  style={{
                    width: "44px",
                    height: "44px",
                  }}
                >

                  <AvatarImage
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                    alt="Nadya Salsabila"
                  />

                  <AvatarFallback>
                    NS
                  </AvatarFallback>

                </Avatar>

              </summary>

              {/* MENU PROFIL */}

              <div
                className="absolute right-0 top-full mt-2 w-44 rounded-md bg-white p-2"
                style={{
                  border: "1px solid #D1D5DB",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                }}
              >

                <Link
                  to="/login"
                  className="block rounded-md px-3 py-2 text-sm text-red-700 hover:bg-red-50"
                >
                  Keluar / Logout
                </Link>

              </div>

            </details>

          </div>

        </header>

        {/* KONTEN HALAMAN */}

        <Outlet />

        {/* =============================
            FOOTER
        ============================== */}

        <footer
          className="mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-between px-4 pt-6 sm:px-6 lg:px-8"
          style={{
            borderTop: "1px solid #D1D5DB",
            color: "#374151",
            fontSize: "14px",
            gap: "16px",
          }}
        >

          <p>
            KawanKRS • Sistem Perencanaan Studi Cerdas
            &amp; Rekomendasi KRS Mahasiswa •
            Fakultas Ilmu Komputer UI
          </p>

          <span
            className="flex items-center gap-2"
            style={{
              color: "#166534",
              fontWeight: 500,
            }}
          >
            STATUS SERVER: AKTIF

            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#16A34A",
              }}
            />

          </span>

        </footer>

      </div>

    </MahasiswaStateContext>
  );
}
