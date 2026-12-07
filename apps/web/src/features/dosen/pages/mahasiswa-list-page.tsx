import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { useFeedback } from "@/components/feedback-provider";
import { useDosenState } from "../state";

import "./mahasiswa-list-page.css";

const PAGE_SIZE = 6;

function getSemester(cohort: string) {
  const semester = (2024 - Number(cohort)) * 2 + 1;

  return semester > 0
    ? `Semester ${semester}`
    : "-";
}

export function MahasiswaListPage() {
  const notify = useFeedback();

  const {
    students,
    filteredStudents,
    searchQuery,
    setSearchQuery,
    selectedStatus,
    setSelectedStatus,
    selectedCohort,
    setSelectedCohort,
  } = useDosenState();

  const [page, setPage] = useState(1);

  /* PERHITUNGAN STATISTIK */

  const validIpk = students
    .filter((student) => student.ipk !== "-")
    .map((student) => Number(student.ipk))
    .filter(Number.isFinite);

  const averageIpk = validIpk.length
    ? (
        validIpk.reduce(
          (total, ipk) => total + ipk,
          0
        ) / validIpk.length
      ).toFixed(2)
    : "-";

  const needsHelp = students.filter(
    (student) => student.statusType === "needs-help"
  ).length;

  const recordedKrs = students.filter(
    (student) => Boolean(student.krsLoad)
  ).length;

  /* PAGINATION */

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const startIndex =
    (currentPage - 1) * PAGE_SIZE;

  const visibleStudents = filteredStudents.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  /* UNDUH LAPORAN AKADEMIK */

  function downloadReport() {
    const rows = [
      [
        "Nama Mahasiswa",
        "NIM",
        "Semester",
        "IPK",
        "SKS Lulus",
        "Status Akademik",
      ],

      ...students.map((student) => [
        student.name,
        student.nim,
        getSemester(student.cohort),
        student.ipk,
        student.sks.split("/")[0].trim(),
        student.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download =
      "laporan-akademik-kawankrs.csv";

    document.body.appendChild(link);

    link.click();
    link.remove();

    window.setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );

    notify("Laporan akademik berhasil disiapkan.");
  }

  return (
    <div className="dw-page">

      {/* ==============================
          NAVBAR DOSEN WALI
      ============================== */}

      <header className="dw-navbar">

        <div className="dw-navbar-content">

          <div className="dw-brand">

            <div className="dw-logo">
              K
            </div>

            <span>KawanKRS</span>

          </div>

          <div className="dw-navbar-right">

            <span className="dw-period">
              Semester Ganjil 2024/2025
            </span>

            <button
              type="button"
              className="dw-button dw-outline"
              onClick={downloadReport}
            >
              Unduh Rekap
            </button>

            <div className="dw-profile">

              <strong>
                Prof. Wisnu Jatmiko
              </strong>

              <span>
                Dosen Pembimbing
              </span>

            </div>

            <Link
              to="/login"
              activeOptions={{ exact: true }}
              className="dw-logout"
              title="Keluar dari akun"
            >
              Keluar
            </Link>

          </div>

        </div>

      </header>

      <main className="dw-main">

        {/* ==============================
            HEADER DASHBOARD
        ============================== */}

        <section className="dw-panel dw-welcome">

          <div className="dw-welcome-text">

            <h1>
              Dashboard Dosen Wali
            </h1>

            <h2>
              Selamat datang, Prof. Wisnu Jatmiko.
            </h2>

            <p>
              Pantau perkembangan akademik,
              status pengisian KRS, dan mahasiswa
              bimbingan Anda.
            </p>

          </div>

          <div className="dw-welcome-actions">

            <p>
              Tahun Akademik: Ganjil 2024/2025
            </p>

            <button
              type="button"
              className="dw-button dw-primary"
              onClick={downloadReport}
            >
              Unduh Laporan Akademik
            </button>

          </div>

        </section>

        {/* ==============================
            STATISTIK AKADEMIK
        ============================== */}

        <section
          className="dw-stat-grid"
          aria-label="Ringkasan akademik"
        >

          <article className="dw-panel dw-stat">

            <p>Total Bimbingan</p>

            <strong>{students.length}</strong>

            <span>Mahasiswa terdaftar</span>

          </article>

          <article className="dw-panel dw-stat">

            <p>Rata-rata IPK</p>

            <strong>{averageIpk}</strong>

            <span>Skala 4.00</span>

          </article>

          <article className="dw-panel dw-stat">

            <p>Data KRS</p>

            <strong className="dw-green">
              {recordedKrs}/{students.length}
            </strong>

            <span>Beban SKS tercatat</span>

          </article>

          <article className="dw-panel dw-stat">

            <p>Perlu Perhatian</p>

            <strong className="dw-red">
              {needsHelp}
            </strong>

            <span>Butuh bimbingan</span>

          </article>

        </section>

        {/* ==============================
            PENCARIAN DAN FILTER
        ============================== */}

        <section
          className="dw-panel dw-filters"
          aria-label="Filter mahasiswa"
        >

          <input
            type="search"
            aria-label="Cari nama atau NIM mahasiswa"
            placeholder="Cari nama atau NIM mahasiswa..."
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setPage(1);
            }}
          />

          <select
            aria-label="Status akademik"
            value={selectedStatus}
            onChange={(event) => {
              const value = event.target.value;

              if (
                value === "all" ||
                value === "on-track" ||
                value === "needs-help"
              ) {
                setSelectedStatus(value);
                setPage(1);
              }
            }}
          >

            <option value="all">
              Status Akademik: Semua
            </option>

            <option value="on-track">
              On-Track / Mahasiswa Baru
            </option>

            <option value="needs-help">
              Perlu Bimbingan
            </option>

          </select>

          <select
            aria-label="Angkatan mahasiswa"
            value={selectedCohort}
            onChange={(event) => {
              setSelectedCohort(event.target.value);
              setPage(1);
            }}
          >

            <option value="all">
              Angkatan: Semua Angkatan
            </option>

            <option value="2024">
              Angkatan 2024
            </option>

            <option value="2023">
              Angkatan 2023
            </option>

            <option value="2022">
              Angkatan 2022
            </option>

            <option value="2021">
              Angkatan 2021
            </option>

          </select>

        </section>

        {/* ==============================
            DAFTAR MAHASISWA BIMBINGAN
        ============================== */}

        <section className="dw-students">

          <h2>
            Daftar Mahasiswa Bimbingan
          </h2>

          <div
            className="dw-table-wrapper"
            tabIndex={0}
            role="region"
            aria-label="Tabel mahasiswa bimbingan"
          >

            <table className="dw-table">

              <thead>

                <tr>
                  <th scope="col">Nama Mahasiswa</th>
                  <th scope="col">NIM</th>
                  <th scope="col">Semester</th>
                  <th scope="col">IPK</th>
                  <th scope="col">SKS</th>
                  <th scope="col">Status Akademik</th>
                  <th scope="col">Aksi</th>
                </tr>

              </thead>

              <tbody>

                {visibleStudents.map((student) => (

                  <tr key={student.id}>

                    <td className="dw-student-name">
                      {student.name}
                    </td>

                    <td className="dw-nowrap">
                      {student.nim}
                    </td>

                    <td className="dw-nowrap">
                      {getSemester(student.cohort)}
                    </td>

                    <td className="dw-student-ipk">
                      {student.ipk}
                    </td>

                    <td>
                      {student.sks.split("/")[0].trim()}
                    </td>

                    <td>

                      <span
                        className={
                          student.status === "Mahasiswa Baru"
                            ? "dw-neutral"
                            : student.statusType === "needs-help"
                              ? "dw-warning"
                              : "dw-green"
                        }
                      >

                        {student.status === "Mahasiswa Baru"
                          ? "Mahasiswa Baru"
                          : student.statusType === "needs-help"
                            ? "Perlu Bimbingan"
                            : "On-Track (Aman)"}

                      </span>

                    </td>

                    <td>

                      <Link
                        to="/dosen/mahasiswa/$mahasiswaId"
                        activeOptions={{ exact: true }}
                        params={{
                          mahasiswaId: student.id,
                        }}
                        className="dw-button dw-primary dw-detail"
                        aria-label={`Detail ${student.name}`}
                      >
                        Detail Mahasiswa
                      </Link>

                    </td>

                  </tr>

                ))}

                {visibleStudents.length === 0 && (

                  <tr>

                    <td
                      colSpan={7}
                      className="dw-empty"
                    >
                      Tidak ada mahasiswa yang sesuai
                      dengan pencarian atau filter.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </section>

        {/* ==============================
            PAGINATION
        ============================== */}

        <section
          className="dw-pagination"
          aria-label="Navigasi halaman mahasiswa"
        >

          <p aria-live="polite">

            Menampilkan{" "}

            {filteredStudents.length === 0
              ? 0
              : startIndex + 1}

            –{Math.min(
              startIndex + PAGE_SIZE,
              filteredStudents.length
            )}

            {" "}dari {filteredStudents.length} mahasiswa

          </p>

          <div className="dw-pagination-buttons">

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() =>
                setPage(currentPage - 1)
              }
            >
              Sebelumnya
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((number) => (

              <button
                key={number}
                type="button"
                aria-current={
                  currentPage === number
                    ? "page"
                    : undefined
                }
                className={
                  currentPage === number
                    ? "dw-active-page"
                    : ""
                }
                onClick={() => setPage(number)}
              >
                {number}
              </button>

            ))}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() =>
                setPage(currentPage + 1)
              }
            >
              Berikutnya
            </button>

          </div>

        </section>

      </main>

      {/* ==============================
          FOOTER
      ============================== */}

      <footer className="dw-footer">

        <span>
          KawanKRS • Sistem Bimbingan Akademik
        </span>

        <button
          type="button"
          className="dw-button dw-outline"
          onClick={() =>
            notify("Membuka modal agenda konsultasi baru")
          }
        >
          Agenda Konsultasi Baru
        </button>

      </footer>

    </div>
  );
}
