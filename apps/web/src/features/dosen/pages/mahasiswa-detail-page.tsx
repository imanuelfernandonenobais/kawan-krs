import { Link } from "@tanstack/react-router";

import { useDosenState } from "../state";

import "./mahasiswa-detail-page.css";

type CourseItem = {
  code: string;
  name: string;
  sks: number;
  note: string;
};

function getCurrentMahasiswaId() {
  if (typeof window === "undefined") return "";
  const parts = window.location.pathname.split("/");
  return parts[parts.length - 1] ?? "";
}

function getSemesterLabel(cohort: string) {
  const semester = (2024 - Number(cohort)) * 2 + 1;
  return semester > 0 ? `Semester ${semester} (Ganjil 2024/2025)` : "-";
}

function getPhoto(name: string) {
  const photos: Record<string, string> = {
    "Nadya Salsabila":
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop",
    "Clarissa Kusuma":
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop",
    "Alya Wahyudi":
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
  };

  return photos[name] ?? "";
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getCurrentCourses(studentId: string): CourseItem[] {
  const courseMap: Record<string, CourseItem[]> = {
    "1": [
      {
        code: "CII449",
        name: "Skripsi / Tugas Akhir",
        sks: 6,
        note: "Acc Proposal Disetujui",
      },
      {
        code: "CII483",
        name: "Machine Learning Lanjutan",
        sks: 3,
        note: "Kehadiran: 100%",
      },
      {
        code: "CII442",
        name: "Etika Profesi & Hukum Siber",
        sks: 2,
        note: "Kehadiran: 95%",
      },
      {
        code: "CII473",
        name: "Kapita Selekta Kecerdasan Artifisial",
        sks: 3,
        note: "Kehadiran: 100%",
      },
      {
        code: "CII486",
        name: "Praktik Kerja Lapangan / Magang Industri",
        sks: 6,
        note: "Aktif Berjalan",
      },
    ],
    "2": [
      {
        code: "SII301",
        name: "Basis Data Lanjut",
        sks: 3,
        note: "Perlu Remedial",
      },
      {
        code: "SII320",
        name: "Analisis Proses Bisnis",
        sks: 3,
        note: "Kehadiran: 88%",
      },
      {
        code: "SII341",
        name: "Data Warehouse",
        sks: 3,
        note: "Aktif",
      },
      {
        code: "SII350",
        name: "Manajemen Proyek SI",
        sks: 3,
        note: "Aktif",
      },
      {
        code: "SII355",
        name: "Interaksi Manusia dan Komputer",
        sks: 3,
        note: "Aktif",
      },
      {
        code: "UNI210",
        name: "Kewirausahaan",
        sks: 3,
        note: "Aktif",
      },
    ],
  };

  return (
    courseMap[studentId] ?? [
      {
        code: "MK101",
        name: "Struktur Data",
        sks: 3,
        note: "Aktif",
      },
      {
        code: "MK102",
        name: "Pemrograman Lanjut",
        sks: 3,
        note: "Aktif",
      },
      {
        code: "MK103",
        name: "Basis Data",
        sks: 3,
        note: "Aktif",
      },
      {
        code: "MK104",
        name: "Sistem Operasi",
        sks: 3,
        note: "Aktif",
      },
      {
        code: "MK105",
        name: "Jaringan Komputer",
        sks: 3,
        note: "Aktif",
      },
    ]
  );
}

export function MahasiswaDetailPage() {
  const {
    students,
    notes,
    newNote,
    setNewNote,
    handleAddNote,
    semesters,
    openSemesterDetail,
    setOpenSemesterDetail,
  } = useDosenState();

  const mahasiswaId = getCurrentMahasiswaId();

  const student = students.find((item) => item.id === mahasiswaId);

  if (!student) {
    return (
      <div className="md-page">
        <div className="md-not-found">
          <h1>Mahasiswa tidak ditemukan</h1>
          <p>Data mahasiswa yang ingin dibuka tidak tersedia.</p>
          <Link
            to="/dosen/mahasiswa"
            className="md-button md-primary"
          >
            Kembali ke Daftar Mahasiswa
          </Link>
        </div>
      </div>
    );
  }

  const photo = getPhoto(student.name);
  const initials = getInitials(student.name);

  const currentCourses = getCurrentCourses(student.id);

  const [programStudy, cohortLabel] = student.prodi
    .split("•")
    .map((item) => item.trim());

  const completedSks = Number(student.sks.split("/")[0].trim());
  const totalSks = 144;
  const progressPercent = Math.min(
    Math.round((completedSks / totalSks) * 100),
    100
  );

  return (
    <div className="md-page">
      {/* NAVBAR */}
      <header className="md-navbar">
        <div className="md-navbar-content">
          <div className="md-navbar-left">
            <div className="md-brand">
              <div className="md-logo">K</div>
              <span>KawanKRS</span>
            </div>

            <Link
              to="/dosen/mahasiswa"
              className="md-back-link"
            >
              ← Kembali ke Daftar Mahasiswa
            </Link>
          </div>

          <div className="md-navbar-right">
            <div className="md-lecturer">
              <strong>Prof. Alfian Zahir</strong>
              <span>Dosen Pembimbing</span>
            </div>

            {photo ? (
              <img
                src={photo}
                alt={student.name}
                className="md-navbar-avatar"
              />
            ) : (
              <div className="md-navbar-avatar md-fallback-avatar">
                {initials}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="md-main">
        {/* HEADER PAGE */}
        <section className="md-heading">
          <h1>Detail Mahasiswa & Jalur Kelulusan</h1>
          <p>
            Tinjauan akademik, rencana studi semester berjalan,
            dan progres kelulusan mahasiswa bimbingan.
          </p>
        </section>

        {/* PROFILE CARD */}
        <section className="md-panel md-profile-card">
          <div className="md-profile-top">
            <div className="md-profile-left">
              {photo ? (
                <img
                  src={photo}
                  alt={student.name}
                  className="md-student-photo"
                />
              ) : (
                <div className="md-student-photo md-fallback-avatar">
                  {initials}
                </div>
              )}

              <div className="md-student-main-info">
                <h2>{student.name}</h2>
                <p>
                  NIM: {student.nim} • {programStudy} (PJJ)
                </p>
              </div>
            </div>

            <div className="md-status-badge">
              Status: Mahasiswa Aktif
            </div>
          </div>

          <div className="md-student-meta">
            <div>
              <span>Semester Saat Ini</span>
              <strong>{getSemesterLabel(student.cohort)}</strong>
            </div>

            <div>
              <span>Program Studi</span>
              <strong>{programStudy} • {cohortLabel}</strong>
            </div>

            <div>
              <span>Email Akademik</span>
              <strong>
                {student.name
                  .toLowerCase()
                  .replace(/\s+/g, ".")}
                @student.telkomuniversity.ac.id
              </strong>
            </div>

            <div>
              <span>Nomor Telepon / WhatsApp</span>
              <strong>+62 812-3456-7890</strong>
            </div>
          </div>

          <div className="md-summary-grid">
            <div className="md-summary-box">
              <span>IPK Kumulatif</span>
              <strong>{student.ipk}</strong>
              <p>Skala maksimal 4.00</p>
            </div>

            <div className="md-summary-box">
              <span>Total SKS Lulus</span>
              <strong>{student.sks}</strong>
              <p>Kurikulum {programStudy}</p>
            </div>

            <div className="md-summary-box">
              <span>Beban Semester Ini</span>
              <strong>{student.krsLoad}</strong>
              <p>{currentCourses.length} Mata Kuliah diambil</p>
            </div>
          </div>
        </section>

        {/* RENCANA STUDI */}
        <section className="md-panel">
          <div className="md-section-header">
            <div>
              <h3>Rencana Studi Semester Berjalan</h3>
              <p>
                Tahun Akademik 2024/2025 Ganjil • Total{" "}
                {student.krsLoad}
              </p>
            </div>
          </div>

          <div className="md-table-wrapper">
            <table className="md-table">
              <thead>
                <tr>
                  <th>Mata Kuliah</th>
                  <th>SKS</th>
                  <th>Status / Keterangan Akademik</th>
                </tr>
              </thead>
              <tbody>
                {currentCourses.map((course) => (
                  <tr key={course.code}>
                    <td>
                      <div className="md-course-name">
                        {course.name}
                      </div>
                      <div className="md-course-meta">
                        Kode: {course.code}
                      </div>
                    </td>
                    <td className="md-center">{course.sks}</td>
                    <td>{course.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CATATAN DOSEN */}
        <section className="md-panel">
          <div className="md-section-header">
            <div>
              <h3>Catatan Dosen Pembimbing (PA/Wali)</h3>
              <p>Tulis Catatan Akademik untuk {student.name}</p>
            </div>
          </div>

          <form
            className="md-note-form"
            onSubmit={handleAddNote}
          >
            <textarea
              value={newNote}
              onChange={(event) =>
                setNewNote(event.target.value)
              }
              placeholder={`Masukkan arahan studi, evaluasi beban SKS, atau persetujuan bimbingan untuk ${student.name}.`}
            />

            <div className="md-note-form-footer">
              <span>
                Catatan yang disimpan akan tercatat pada riwayat
                bimbingan mahasiswa.
              </span>

              <button
                type="submit"
                className="md-button md-primary"
              >
                Simpan Catatan
              </button>
            </div>
          </form>

          <div className="md-note-history">
            <h4>Riwayat Catatan Sebelumnya</h4>

            <div className="md-note-list">
              {notes.map((note, index) => (
                <article
                  className="md-note-card"
                  key={`${note.date}-${index}`}
                >
                  <div className="md-note-card-head">
                    <strong>{note.author}</strong>
                    <span>{note.date}</span>
                  </div>
                  <p>{note.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* JALUR KELULUSAN */}
        <section className="md-panel">
          <div className="md-section-header md-space-between">
            <div>
              <h3>Jalur Kelulusan Mahasiswa</h3>
              <p>
                Ringkasan pemenuhan syarat kelulusan Program Studi{" "}
                {programStudy}
              </p>
            </div>

            <div className="md-target-badge">
              Target Lulus: Agustus 2025
            </div>
          </div>

          <div className="md-progress-panel">
            <div className="md-progress-head">
              <span>Progres Total SKS Lulus</span>
              <strong>
                {completedSks} / {totalSks} SKS{" "}
                <small>({progressPercent}% Selesai)</small>
              </strong>
            </div>

            <div className="md-progress-bar">
              <div
                className="md-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p className="md-progress-caption">
              Status Akademik: Sesuai Jadwal (On-Track).
              Mahasiswa hanya membutuhkan {totalSks - completedSks} SKS
              lagi yang sedang diambil pada semester ini.
            </p>
          </div>

          <div className="md-requirements">
            <h4>Daftar Persyaratan Kelulusan</h4>

            <div className="md-requirement-list">
              <div className="md-requirement-item">
                <span>MK Wajib Universitas</span>
                <strong>Selesai (12 / 12 SKS)</strong>
              </div>

              <div className="md-requirement-item">
                <span>MK Wajib Fakultas</span>
                <strong>Selesai (18 / 18 SKS)</strong>
              </div>

              <div className="md-requirement-item">
                <span>Tugas Akhir / Skripsi</span>
                <strong>Sedang Berjalan (6 SKS Semester Ini)</strong>
              </div>

              <div className="md-requirement-item">
                <span>Kemampuan Bhs. Inggris</span>
                <strong>Lulus (TOEFL 540 — Memenuhi Syarat)</strong>
              </div>
            </div>
          </div>
        </section>

        {/* RIWAYAT STUDI */}
        <section className="md-panel">
          <div className="md-section-header">
            <div>
              <h3>Riwayat Studi Per Semester</h3>
              <p>
                Pilih tombol "Lihat Detail" pada masing-masing
                semester untuk melihat ringkasan hasil studi.
              </p>
            </div>
          </div>

          <div className="md-semester-list">
            {semesters.map((semester) => {
              const isOpen = openSemesterDetail === semester.sem;

              return (
                <div
                  className="md-semester-card"
                  key={semester.sem}
                >
                  <div className="md-semester-row">
                    <div>
                      <strong>{semester.title}</strong>
                      <p>
                        {semester.sks} • IPS: {semester.ips}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="md-button md-outline"
                      onClick={() =>
                        setOpenSemesterDetail(
                          isOpen ? null : semester.sem
                        )
                      }
                    >
                      {isOpen ? "Tutup Detail" : "Lihat Detail"}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="md-semester-detail">
                      <p>
                        Ringkasan semester {semester.sem}: performa
                        studi baik, capaian mata kuliah sesuai target,
                        dan progres akademik stabil.
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="md-footer">
          <span>KawanKRS • Sistem Bimbingan & Perwalian Akademik</span>
          <span>Fakultas Ilmu Komputer • Telkom University</span>
        </footer>
      </main>
    </div>
  );
}
