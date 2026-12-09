import { Outlet, Link, useLocation } from "@tanstack/react-router";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";

import { MahasiswaStateContext, useMahasiswaFeatureState } from "./state";

export function MahasiswaLayout() {
  const state = useMahasiswaFeatureState();
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <MahasiswaStateContext value={state}>
      <div
        className="text-foreground min-h-screen pb-16 font-sans"
        style={{
          background:
            "radial-gradient(circle at 10% 10%, rgba(168, 38, 43, 0.10), transparent 32%), linear-gradient(135deg, #FFF9FA 0%, #FCE7EB 50%, #FFF9FA 100%)",
        }}
      >
        {/* Navbar */}
        <header className="border-border sticky top-0 z-30 border-b bg-white">
          <div className="mx-auto flex min-h-14 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">

            {/* Logo dan Periode */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-md text-sm font-bold">
                  K
                </div>

                <span className="text-sm font-bold">
                  KawanKRS
                </span>
              </div>

              <div className="border-border bg-muted/40 rounded-md border px-3 py-1.5 text-xs font-medium">
                Periode: 2024/2025 Ganjil
              </div>
            </div>

            {/* Menu Navigasi */}
            <nav className="flex flex-wrap items-center gap-2">
              <Link
                to="/mahasiswa/riwayat"
                activeOptions={{ exact: true }}
                className={buttonVariants({
                  variant:
                    pathname === "/mahasiswa/riwayat"
                      ? "default"
                      : "outline",
                  size: "sm",
                  className: "rounded-md text-xs font-medium",
                })}
              >
                Riwayat Studi
              </Link>

              <Link
                to="/mahasiswa/rekomendasi"
                activeOptions={{ exact: true }}
                className={buttonVariants({
                  variant:
                    pathname === "/mahasiswa/rekomendasi"
                      ? "default"
                      : "outline",
                  size: "sm",
                  className: "rounded-md text-xs font-medium",
                })}
              >
                Rekomendasi Paket KRS
              </Link>
            </nav>

            {/* Profil Mahasiswa */}
            <details className="relative">
              <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
                <div className="text-right leading-tight">
                  <p className="text-sm font-semibold">
                    Nadya Salsabila
                  </p>
                  <p className="text-muted-foreground text-[11px]">
                    NIM 2106721094
                  </p>
                </div>

                <Avatar className="size-9">
                  <AvatarImage
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                    alt="Nadya"
                  />
                  <AvatarFallback>NS</AvatarFallback>
                </Avatar>
              </summary>

              {/* Menu Profil */}
              <div className="border-border absolute right-0 top-full mt-2 w-40 rounded-md border bg-white p-1 shadow-sm">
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

        <Outlet />

        {/* Persistent Footer */}
        <footer className="border-border text-muted-foreground mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-between border-t px-4 pt-6 text-xs sm:px-6 lg:px-8">
          <p>
            KawanKRS • Sistem Perencanaan Studi Cerdas &amp; Rekomendasi KRS
            Mahasiswa • Fakultas Ilmu Komputer UI
          </p>

          <span className="text-foreground flex items-center gap-1.5 font-medium">
            STATUS SERVER: AKTIF{" "}
            <span className="size-1.5 rounded-full bg-emerald-500"></span>
          </span>
        </footer>
      </div>
    </MahasiswaStateContext>
  );
}
