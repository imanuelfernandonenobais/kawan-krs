import { useFeedback } from "@/components/feedback-provider";
import { Slider } from "@/components/ui/slider";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

import { useMahasiswaState } from "../state";
import "./rekomendasi-page.css";

type PlanId = "A" | "B" | "C";

type Plan = {
  id: PlanId;
  title: string;
  description: string;
  label: string;
  sks: number;
  cost: string;
  courses: {
    name: string;
    detail: string;
    sks: number;
  }[];
};

const plans: Plan[] = [
  {
    id: "A",
    title: "Optimal Graduation & Fast Track",
    description:
      "Menyelesaikan sisa kewajiban skripsi dengan waktu riset maksimal dan persiapan sidang tepat waktu.",
    label: "Rekomendasi Utama",
    sks: 18,
    cost: "6.750.000",
    courses: [
      {
        name: "CS402 Sidang Skripsi",
        detail: "Wajib Prodi • Lab Kecerdasan Artifisial",
        sks: 6,
      },
      {
        name: "CS432 Deep Learning Terapan",
        detail: "Pilihan Jalur AI • Senin 08.00",
        sks: 3,
      },
      {
        name: "CS445 Natural Language Proc.",
        detail: "Pilihan Jalur AI • Rabu 13.30",
        sks: 3,
      },
      {
        name: "CS490 Seminar Riset Fasilkom",
        detail: "Wajib Kolokium • Kamis 10.00",
        sks: 2,
      },
      {
        name: "MBKM Proyek Independen",
        detail: "Riset AI Terapan • Asynchronous",
        sks: 4,
      },
    ],
  },
  {
    id: "B",
    title: "Fokus Karir & Magang Industri",
    description:
      "Untuk mahasiswa yang ingin mengonversi magang industri dengan beban kuliah teori yang terkelola rapi.",
    label: "Seimbang",
    sks: 20,
    cost: "7.200.000",
    courses: [
      {
        name: "CS402 Sidang Skripsi",
        detail: "Wajib Prodi • Topik Case Study Mitra",
        sks: 6,
      },
      {
        name: "CS450 PKL / Magang Lanjut",
        detail: "Eksplorasi Penuh Industri Mitra",
        sks: 6,
      },
      {
        name: "CS428 Manajemen Proyek TI",
        detail: "Kelas Daring • Selasa Malam",
        sks: 4,
      },
      {
        name: "CS435 Cloud & DevOps",
        detail: "Praktikum Lab Online • Jumat 14.00",
        sks: 4,
      },
    ],
  },
  {
    id: "C",
    title: "Pengayaan Akademik & Lanjut Studi",
    description:
      "Persiapan studi master atau fast track dengan fokus pada publikasi ilmiah.",
    label: "Hemat",
    sks: 16,
    cost: "5.850.000",
    courses: [
      {
        name: "CS402 Sidang Skripsi",
        detail: "Wajib Prodi • Target Paper IEEE",
        sks: 6,
      },
      {
        name: "CS480 Kapita Selekta AI",
        detail: "Tingkat Pascasarjana • Rabu 08.00",
        sks: 4,
      },
      {
        name: "CS485 Metodologi Riset Lanjut",
        detail: "Seminar Lanjut • Kamis 13.00",
        sks: 3,
      },
      {
        name: "CS492 Penulisan Ilmiah",
        detail: "Review Paper • Jumat 09.00",
        sks: 3,
      },
    ],
  },
];

export function RekomendasiPage() {
  const notify = useFeedback();

  const {
    targetSks,
    setTargetSks,
    budget,
    setBudget,
    selectedSemester,
    setSelectedSemester,
    selectedPlan,
    setSelectedPlan,
  } = useMahasiswaState();

  function choosePlan(id: PlanId) {
    setSelectedPlan(id);
    notify(`Paket ${id} dipilih!`);
  }

  return (
    <main className="krs-redesign">

      {/* Judul Halaman */}

      <header className="krs-heading">
        <h1>Generator Paket KRS</h1>

        <p>
          Susun rekomendasi paket mata kuliah sesuai
          target semester, prasyarat, dan anggaran Anda.
        </p>
      </header>

      {/* Informasi Mahasiswa */}

      <section
        className="krs-panel krs-profile"
        aria-label="Profil mahasiswa"
      >
        <div>
          <h2>Nadya Salsabila</h2>

          <p>
            NIM 2106721094 • S1 Ilmu Komputer •
            Fakultas Ilmu Komputer UI
          </p>
        </div>

        <span className="krs-status">
          Status: Mahasiswa Aktif
        </span>
      </section>

      {/* Statistik Akademik */}

      <section
        className="krs-grid"
        aria-label="Ringkasan akademik"
      >
        <div className="krs-panel krs-stat">
          <p>Indeks Prestasi Kumulatif (IPK)</p>

          <div>
            <strong>3.82</strong>
            <span> / 4.00</span>
          </div>
        </div>

        <div className="krs-panel krs-stat">
          <p>SKS Lulus</p>

          <div>
            <strong>124</strong>
            <span> / 144 SKS</span>
          </div>
        </div>

        <div className="krs-panel krs-stat">
          <p>Beban Maksimal per Semester</p>

          <div>
            <strong className="krs-red">
              24 SKS
            </strong>
          </div>
        </div>
      </section>

      {/* Pilihan Mode Rekomendasi */}

      <Tabs
        defaultValue="parameters"
        className="krs-tabs"
      >
        <TabsList
          aria-label="Mode rekomendasi"
          className="krs-tablist"
        >
          <TabsTrigger
            value="parameters"
            className="krs-tab"
          >
            Mode 1: Formulir Parameter Studi &amp; Budget
          </TabsTrigger>

          <TabsTrigger
            value="ai"
            className="krs-tab"
          >
            Mode 2: Deskripsi &amp; Cerita Minat (AI)
          </TabsTrigger>
        </TabsList>

        {/* Mode 1 */}

        <TabsContent
          value="parameters"
          className="krs-tabpanel"
        >
          <section className="krs-panel krs-form">

            <h2>
              Parameter Rencana Studi &amp; Budget
            </h2>

            <div className="krs-form-grid">

              <div className="krs-field">
                <label htmlFor="krs-semester">
                  Target Semester
                </label>

                <select
                  id="krs-semester"
                  value={selectedSemester}
                  onChange={(e) =>
                    setSelectedSemester(e.target.value)
                  }
                >
                  <option>
                    Semester 8 (Genap 2024/2025)
                  </option>

                  <option>
                    Semester 7 (Ganjil 2024/2025)
                  </option>
                </select>
              </div>

              <div className="krs-field">
                <label htmlFor="krs-budget">
                  Budget Biaya Semester / UKT
                </label>

                <div className="krs-money-input">
                  <span aria-hidden="true">Rp</span>

                  <input
                    id="krs-budget"
                    type="text"
                    inputMode="numeric"
                    value={budget}
                    onChange={(e) =>
                      setBudget(e.target.value)
                    }
                  />
                </div>
              </div>

            </div>

            {/* Slider Target SKS */}

            <div className="krs-slider-field">

              <div className="krs-slider-heading">
                <span>Target Beban SKS</span>

                <strong>
                  {targetSks} / Maks. 24 SKS
                </strong>
              </div>

              <Slider
                className="krs-slider"
                aria-label="Target Beban SKS"
                thumbAlignment="center"
                min={12}
                max={24}
                step={2}
                value={[targetSks]}
                onValueChange={(values) =>
                  setTargetSks(
                    Array.isArray(values)
                      ? values[0]
                      : values
                  )
                }
              />

              <div className="krs-slider-labels">
                <span>12 SKS (Minimal)</span>
                <span>18 SKS (Standar)</span>
                <span>24 SKS (Maksimal)</span>
              </div>

            </div>

            <button
              type="button"
              className="krs-button krs-button-primary"
              onClick={() =>
                notify(
                  "Parameter diperbarui. Tiga paket yang tampil masih menggunakan data contoh."
                )
              }
            >
              Generate Rekomendasi Paket KRS
            </button>

          </section>
        </TabsContent>

        {/* Mode 2 */}

        <TabsContent
          value="ai"
          className="krs-tabpanel"
        >
          <section className="krs-panel krs-form">

            <h2>
              Ceritakan Minat dan Rencana Studi
            </h2>

            <p>
              Tuliskan minat, mata kuliah pilihan,
              serta tujuan akademik Anda.
            </p>

            <div className="krs-field">

              <label htmlFor="cerita-minat">
                Cerita Minat Mahasiswa
              </label>

              <textarea
                id="cerita-minat"
                rows={5}
                placeholder="Contoh: Saya tertarik dengan AI dan pengembangan web. Saya ingin mengambil 20 SKS semester ini..."
              />

            </div>

            <p className="krs-notice">
              Analisis dan rekomendasi otomatis dengan AI
              belum terhubung ke backend. Mode 1 saat ini
              menampilkan paket contoh.
            </p>

          </section>
        </TabsContent>
      </Tabs>

      {/* Paket Rekomendasi */}

      <section
        className="krs-section"
        aria-labelledby="krs-packages-title"
      >
        <div className="krs-heading">

          <h2 id="krs-packages-title">
            Paket Rekomendasi
          </h2>

          <p>
            Pilih salah satu paket mata kuliah yang
            paling sesuai dengan target kelulusan
            dan anggaran Anda.
          </p>

        </div>

        <div className="krs-grid krs-packages">

          {plans.map((plan) => (

            <article
              key={plan.id}
              data-kawan-paket-card="true"
              data-kawan-selected={
                selectedPlan === plan.id
              }
              className={`krs-panel krs-package${
                plan.id === "A"
                  ? " krs-recommended"
                  : ""
              }${
                selectedPlan === plan.id
                  ? " krs-selected"
                  : ""
              }`}
            >

              <div className="krs-package-heading">

                <div className="krs-package-label">

                  <strong>
                    PAKET {plan.id}
                  </strong>

                  <span
                    className={`krs-tag krs-tag-${plan.id.toLowerCase()}`}
                  >
                    {plan.label}
                  </span>

                </div>

                <h3>{plan.title}</h3>

              </div>

              {/* Ringkasan Paket */}

              <dl className="krs-metrics">

                <div>
                  <dt>Beban</dt>
                  <dd>{plan.sks} SKS</dd>
                </div>

                <div>
                  <dt>Biaya</dt>
                  <dd>Rp {plan.cost}</dd>
                </div>

                <div>
                  <dt>Proyeksi</dt>

                  <dd className="krs-green">
                    Juli 2025
                  </dd>
                </div>

              </dl>

              {/* Daftar Mata Kuliah */}

              <div className="krs-courses">

                <h4>Daftar Mata Kuliah:</h4>

                <ul>

                  {plan.courses.map((course) => (

                    <li key={course.name}>

                      <span>{course.name}</span>

                      <strong>
                        {course.sks} SKS
                      </strong>

                    </li>

                  ))}

                </ul>

                <details className="krs-details">

                  <summary>Detail paket</summary>

                  <p>{plan.description}</p>

                  <ul>

                    {plan.courses.map((course) => (

                      <li key={course.name}>

                        <span>
                          {course.name}: {course.detail}
                        </span>

                      </li>

                    ))}

                  </ul>

                </details>

              </div>

              <button
                data-kawan-paket="true"
                type="button"
                aria-label={`Pilih Paket ${plan.id}`}
                aria-pressed={
                  selectedPlan === plan.id
                }
                onClick={() =>
                  choosePlan(plan.id)
                }
                className={`krs-button ${
                  plan.id === "A" ||
                  selectedPlan === plan.id
                    ? "krs-button-primary"
                    : "krs-button-outline"
                }`}
              >
                {selectedPlan === plan.id
                  ? "Paket Terpilih"
                  : "Pilih Paket Ini"}
              </button>

            </article>

          ))}

        </div>
      </section>

      {/* Alasan Rekomendasi */}

      <section
        className="krs-section"
        aria-labelledby="krs-reasons-title"
      >

        <div className="krs-heading">

          <h2 id="krs-reasons-title">
            Alasan Rekomendasi AI
          </h2>

          <p>
            Contoh pertimbangan mengapa Paket A
            direkomendasikan.
          </p>

        </div>

        <div className="krs-grid krs-reasons">

          <article className="krs-panel">

            <h3>Riwayat Nilai Unggul</h3>

            <p>
              Nilai A pada Machine Learning dan
              Desain &amp; Analisis Algoritma
              mendukung pengambilan spesialisasi
              AI lanjutan.
            </p>

          </article>

          <article className="krs-panel">

            <h3>Efisiensi Finansial</h3>

            <p>
              Beban 18 SKS dengan estimasi biaya
              Rp 6.750.000, yaitu 10% di bawah
              contoh anggaran Rp 7.500.000.
            </p>

          </article>

          <article className="krs-panel">

            <h3>Waktu Kuliah Fleksibel</h3>

            <p>
              Jadwal kuliah pilihan pada Senin dan
              Rabu memberi ruang waktu untuk
              pengerjaan skripsi dan riset.
            </p>

          </article>

        </div>
      </section>

    </main>
  );
}
