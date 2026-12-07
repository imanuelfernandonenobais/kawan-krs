import { Download, ChevronDown, ChevronUp } from "lucide-react";
import { useFeedback } from "@/components/feedback-provider";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";

import { useMahasiswaState } from "../state";
import "./riwayat-page.css";

const semesters = [
  {
    id: 5,
    period: "Ganjil 2023/2024",
    description:
      "20 SKS Diselesaikan • Kecerdasan Artifisial, Jaringan Komputer, dll.",
    ips: "3.85",
  },
  {
    id: 4,
    period: "Genap 2022/2023",
    description:
      "22 SKS Diselesaikan • Desain Algoritma, Sistem Operasi, Grafika Komputer",
    ips: "3.90",
  },
  {
    id: 3,
    period: "Ganjil 2022/2023",
    description:
      "21 SKS Diselesaikan • Struktur Data & Algoritma, Aljabar Linier",
    ips: "3.75",
  },
  {
    id: 2,
    period: "Genap 2021/2022",
    description:
      "21 SKS Diselesaikan • Matematika Diskret, Dasar Pemrograman 2, dll.",
    ips: "3.78",
  },
  {
    id: 1,
    period: "Ganjil 2021/2022",
    description:
      "20 SKS Diselesaikan • Dasar Pemrograman 1, Kalkulus, Pengantar Sistem Digital",
    ips: "3.85",
  },
];

export function RiwayatPage() {
  const notify = useFeedback();

  const {
    openSemester,
    setOpenSemester,
    inputMatkul,
    setInputMatkul,
    inputSks,
    setInputSks,
    inputNilai,
    setInputNilai,
    transkripSem6,
    handleAddNilai,
    handleDeleteNilai,
  } = useMahasiswaState();

  function resetForm() {
    setInputMatkul("");
    setInputSks("3");
    setInputNilai("A");
  }

  return (
    <main className="riwayat-redesign">

      {/* JUDUL HALAMAN */}

      <header className="rw-page-header">

        <div>
          <h1>Riwayat Studi &amp; Jalur Kelulusan</h1>

          <p>
            Pantau riwayat nilai, perkembangan akademik,
            dan persiapan kelulusan Anda.
          </p>
        </div>

        <button
          type="button"
          className="rw-btn rw-btn-outline"
          onClick={() =>
            notify("Fitur unduh PDF belum tersedia.")
          }
        >
          <Download size={18} aria-hidden="true" />
          Unduh Ringkasan
        </button>

      </header>

      {/* PROFIL MAHASISWA */}

      <section className="rw-panel rw-profile">

        <Avatar className="rw-profile-avatar">
          <AvatarImage
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
            alt="Foto Nadya Salsabila"
          />
          <AvatarFallback>NS</AvatarFallback>
        </Avatar>

        <div className="rw-profile-info">

          <div className="rw-profile-name">
            <h2>Nadya Salsabila</h2>

            <span className="rw-badge rw-badge-red">
              Aktif Semester 7
            </span>
          </div>

          <p>
            NIM <strong>2106721094</strong> •
            S1 Ilmu Komputer (Angkatan 2021) • Reguler
          </p>

          <p>
            Dosen Pembimbing Akademik:{" "}
            <strong>
              Prof. Dr. Ir. Wisnu Jatmiko, M.Eng.
            </strong>
          </p>

        </div>

      </section>

      {/* RINGKASAN AKADEMIK */}

      <section
        className="rw-stats"
        aria-label="Ringkasan akademik"
      >

        <article className="rw-panel rw-stat">

          <p>IP Kumulatif</p>

          <div className="rw-stat-value">
            <strong>3.82</strong>
            <span>/ 4.00</span>
          </div>

          <small className="rw-green">
            Predikat Cumlaude
          </small>

        </article>

        <article className="rw-panel rw-stat">

          <p>SKS Telah Lulus</p>

          <div className="rw-stat-value">
            <strong>124</strong>
            <span>/ 144 SKS</span>
          </div>

          <small>86.1% Selesai</small>

        </article>

        <article className="rw-panel rw-stat">

          <p>Beban SKS Saat Ini</p>

          <div className="rw-stat-value">
            <strong>20</strong>
            <span>SKS</span>
          </div>

          <small>5 Mata Kuliah</small>

        </article>

        <article className="rw-panel rw-stat">

          <p>Target Lulus</p>

          <div className="rw-stat-value">
            <strong>Jul / Agu 2025</strong>
          </div>

          <small className="rw-green">
            Tepat Waktu (8 Semester)
          </small>

        </article>

        <article className="rw-panel rw-stat">

          <p>Sisa SKS Kurikulum</p>

          <div className="rw-stat-value">
            <strong>0</strong>
            <span>SKS Defisit</span>
          </div>

          <small>
            Proyeksi tercukupi 144 SKS
          </small>

        </article>

      </section>

      {/* RIWAYAT TRANSKRIP STUDI */}

      <section className="rw-section">

        <div className="rw-heading">

          <h2>Riwayat Transkrip Studi</h2>

          <p>
            Daftar perolehan nilai dan simulasi
            akademik mahasiswa.
          </p>

        </div>

        {/* SEMESTER 6 */}

        <article className="rw-semester">

          <button
            type="button"
            className="rw-semester-header"
            aria-expanded={openSemester === 6}
            aria-controls="rw-transkrip-sem6"
            onClick={() =>
              setOpenSemester(
                openSemester === 6 ? null : 6
              )
            }
          >

            <div className="rw-semester-left">

              <span className="rw-semester-number active">
                6
              </span>

              <div>
                <h3>
                  Semester 6 — Genap 2023/2024
                </h3>

                <p>
                  {transkripSem6.reduce(
                    (total, course) =>
                      total + Number(course.sks),
                    0
                  )}{" "}
                  SKS • {transkripSem6.length} Mata Kuliah
                </p>
              </div>

            </div>

            <div className="rw-semester-right">

              <div className="rw-ips">
                <span>IPS Semester</span>
                <strong className="rw-red">3.80</strong>
              </div>

              {openSemester === 6 ? (
                <ChevronUp size={22} aria-hidden="true" />
              ) : (
                <ChevronDown size={22} aria-hidden="true" />
              )}

            </div>

          </button>

          {openSemester === 6 && (

            <div
              id="rw-transkrip-sem6"
              className="rw-table-wrapper"
            >

              <table className="rw-table">

                <thead>
                  <tr>
                    <th scope="col">Kode &amp; Mata Kuliah</th>
                    <th scope="col">SKS</th>
                    <th scope="col">Nilai</th>
                    <th scope="col">Bobot</th>
                    <th scope="col">Aksi</th>
                  </tr>
                </thead>

                <tbody>

                  {transkripSem6.map((course, idx) => (

                    <tr key={idx}>

                      <td>
                        <strong>{course.code}</strong>
                        {" — "}
                        {course.name}
                      </td>

                      <td className="rw-center">
                        {course.sks}
                      </td>

                      <td className="rw-center">

                        <strong
                          className={
                            String(course.grade).startsWith("A")
                              ? "rw-green"
                              : "rw-warning"
                          }
                        >
                          {course.grade}
                        </strong>

                      </td>

                      <td className="rw-center">
                        {course.weight}
                      </td>

                      <td>

                        <div className="rw-actions">

                          <button
                            type="button"
                            className="rw-btn rw-btn-outline"
                            aria-label={`Edit ${course.name}`}
                            onClick={() =>
                              notify(
                                `Fitur edit ${course.name} belum tersedia.`
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="rw-btn rw-btn-danger"
                            aria-label={`Hapus ${course.name}`}
                            onClick={() =>
                              handleDeleteNilai(idx)
                            }
                          >
                            Hapus
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                  {transkripSem6.length === 0 && (
                    <tr>
                      <td colSpan={5}>
                        Belum ada data mata kuliah.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          )}

        </article>

        {/* SEMESTER 5 SAMPAI 1 */}

        {semesters.map((semester) => (

          <article
            className="rw-semester"
            key={semester.id}
          >

            <div className="rw-semester-header">

              <div className="rw-semester-left">

                <span className="rw-semester-number">
                  {semester.id}
                </span>

                <div>

                  <h3>
                    Semester {semester.id} —{" "}
                    {semester.period}
                  </h3>

                  <p>{semester.description}</p>

                </div>

              </div>

              <div className="rw-semester-right">

                <div className="rw-ips">
                  <span>IPS Semester</span>
                  <strong>{semester.ips}</strong>
                </div>

              </div>

            </div>

          </article>

        ))}

      </section>

      {/* INPUT / PERBARUI NILAI MANDIRI */}

      <section className="rw-panel rw-section">

        <div className="rw-heading">

          <h2>Input / Perbarui Nilai Mandiri</h2>

          <p>
            Tambahkan nilai mata kuliah untuk simulasi
            akademik semester 6.
          </p>

        </div>

        <form
          className="rw-grade-form"
          onSubmit={handleAddNilai}
        >

          <div className="rw-form-grid">

            <div className="rw-field">

              <label htmlFor="rw-semester-target">
                Semester Target
              </label>

              <select
                id="rw-semester-target"
                defaultValue="6"
              >

                <option value="6">
                  Semester 6 (2023/2024)
                </option>

                <option value="7" disabled>
                  Semester 7 (2024/2025)
                </option>

              </select>

            </div>

            <div className="rw-field">

              <label htmlFor="rw-matkul">
                Kode / Nama Mata Kuliah
              </label>

              <input
                id="rw-matkul"
                type="text"
                value={inputMatkul}
                required
                placeholder="Contoh: CS320 Pembelajaran Mesin"
                onChange={(e) =>
                  setInputMatkul(e.target.value)
                }
              />

            </div>

            <div className="rw-field">

              <label htmlFor="rw-sks">
                Beban SKS
              </label>

              <select
                id="rw-sks"
                value={inputSks}
                onChange={(e) =>
                  setInputSks(e.target.value)
                }
              >
                <option value="2">2 SKS</option>
                <option value="3">3 SKS</option>
                <option value="4">4 SKS</option>
                <option value="6">6 SKS</option>
              </select>

            </div>

            <div className="rw-field">

              <label htmlFor="rw-nilai">
                Nilai Huruf
              </label>

              <select
                id="rw-nilai"
                value={inputNilai}
                onChange={(e) =>
                  setInputNilai(e.target.value)
                }
              >
                <option value="A">A (4.00)</option>
                <option value="A-">A- (3.70)</option>
                <option value="B+">B+ (3.30)</option>
                <option value="B">B (3.00)</option>
              </select>

            </div>

          </div>

          <div className="rw-form-actions">

            <button
              type="button"
              className="rw-btn rw-btn-outline"
              onClick={resetForm}
            >
              Reset
            </button>

            <button
              type="submit"
              className="rw-btn rw-btn-primary"
            >
              Simpan Nilai
            </button>

          </div>

        </form>

      </section>

      {/* PANEL JALUR DAN SYARAT KELULUSAN */}

      <div className="rw-two-columns">

        {/* JALUR KELULUSAN */}

        <section className="rw-panel rw-section">

          <div className="rw-heading">

            <h2>Jalur Kelulusan Mahasiswa</h2>

            <p>
              Audit kurikulum dan proyeksi
              penyelesaian studi tepat waktu.
            </p>

          </div>

          <div className="rw-success-panel">

            <span className="rw-success-label">
              STATUS PROSPEK KELULUSAN
            </span>

            <h3>
              Sangat Tinggi (Predikat Cumlaude)
            </h3>

            <p>
              Menyelesaikan 20 SKS pada semester 7
              akan menggenapkan total 144 SKS
              sebagai syarat kelulusan.
            </p>

          </div>

          <div className="rw-progress-section">

            <div className="rw-progress-heading">

              <strong>
                Proyeksi Progres SKS Kurikulum
              </strong>

              <strong className="rw-red">
                144 / 144 SKS (100%)
              </strong>

            </div>

            <div
              className="rw-progress"
              role="img"
              aria-label="124 SKS lulus dan 20 SKS sedang berjalan dari target 144 SKS"
            >

              <div
                className="rw-progress-complete"
                style={{ width: "86.1%" }}
              />

              <div
                className="rw-progress-current"
                style={{ width: "13.9%" }}
              />

            </div>

            <p className="rw-small">
              124 SKS Lulus (86.1%) •
              20 SKS Berjalan (13.9%) •
              Target 144 SKS
            </p>

          </div>

          <div className="rw-mini-grid">

            <article className="rw-mini-panel">

              <p>Sisa Semester</p>

              <strong>1 Semester</strong>

              <small>
                Semester 8 (Feb–Jul 2025)
              </small>

            </article>

            <article className="rw-mini-panel">

              <p>Kebutuhan SKS Semester 8</p>

              <strong>0–4 SKS</strong>

              <small>Sidang / Publikasi</small>

            </article>

          </div>

        </section>

        {/* SYARAT KELULUSAN */}

        <section className="rw-panel rw-section">

          <div className="rw-heading">

            <h2>Syarat Kelulusan S1 Fasilkom</h2>

            <p>
              Daftar periksa persyaratan
              yudisium sarjana.
            </p>

          </div>

          <article className="rw-requirement">

            <div className="rw-requirement-heading">

              <h3>Jumlah SKS 144</h3>

              <span className="rw-badge rw-badge-green">
                Dalam Proyeksi Terpenuhi
              </span>

            </div>

            <p>
              124 / 144 SKS telah lulus.
              Target 144 SKS diproyeksikan tercapai
              setelah menyelesaikan 20 SKS
              pada semester 7.
            </p>

          </article>

          <article className="rw-requirement">

            <div className="rw-requirement-heading">

              <h3>Tugas Akhir / Skripsi (6 SKS)</h3>

              <span className="rw-badge rw-badge-warning">
                Belum Terpenuhi
              </span>

            </div>

            <p>
              Sedang berjalan — tahap bimbingan Bab 3
              dan pengumpulan korpus data Model AI.
            </p>

          </article>

        </section>

      </div>

      {/* CATATAN KONSULTASI DOSEN PA */}

      <section className="rw-panel rw-section">

        <div className="rw-consultation-header">

          <h2>Catatan Konsultasi Dosen PA</h2>

          <time dateTime="2024-10-12">
            12 Oktober 2024
          </time>

        </div>

        <div className="rw-lecturer">

          <div className="rw-lecturer-avatar">
            WJ
          </div>

          <div>

            <h3>
              Prof. Dr. Ir. Wisnu Jatmiko, M.Eng.
            </h3>

            <p>
              Guru Besar Fasilkom UI •
              Dosen Pembimbing Akademik
            </p>

          </div>

        </div>

        <blockquote className="rw-note">

          “Pencapaian akademis Nadya sejauh ini sangat
          konsisten di zona Cumlaude. Untuk semester 7 ini,
          fokus utama adalah mematangkan pipeline eksperimen
          pada transformer model untuk skripsimu.
          Jika draft bab 4 dapat diselesaikan di Desember,
          kamu siap mendaftar sidang perdana
          di bulan Mei/Juni 2025.”

        </blockquote>

        <div className="rw-consultation-footer">

          <span className="rw-badge rw-badge-green">
            Disetujui untuk Akselerasi Skripsi
          </span>

          <button
            type="button"
            className="rw-btn rw-btn-outline"
            onClick={() =>
              notify("Log bimbingan belum tersedia.")
            }
          >
            Lihat Log Bimbingan
          </button>

        </div>

      </section>

    </main>
  );
}
