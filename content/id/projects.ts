import type { Project } from "@/types/content";

/**
 * Konten proyek dalam bahasa Indonesia, diterjemahkan dari CONTENT.md.
 *
 * Hanya field yang dikonfirmasi owner yang diisi. Field yang masih bertanda
 * `[NEEDS INPUT]` di CONTENT.md tetap undefined dan dihilangkan dari tampilan.
 * Nama proyek, teknologi, URL, dan slug tidak diterjemahkan.
 */
export const projects: Project[] = [
  {
    slug: "sigap-netra",
    title: "SIGAP-NETRA",
    summary:
      "Kacamata pintar yang membacakan uang dan teks untuk pengguna tunanetra, dipasangkan dengan aplikasi pendamping Flutter untuk pemantauan realtime dan validasi.",
    overview:
      "SIGAP-NETRA memadukan kacamata pintar berbasis MaixCAM dengan aplikasi pendamping Flutter. Kacamata membacakan uang dan teks lewat suara langsung dari perangkat, sementara aplikasi memantau perangkat lintas jaringan, memvalidasi setiap bacaan, menyimpan riwayat, dan menyiapkan Wi-Fi melalui kode QR.",
    status: {
      label: "Dikembangkan / penyempurnaan UI",
      stage: "in-development",
    },
    categories: ["Assistive Technology", "AI", "IoT"],
    featured: true,
    role: "Pengembang IoT & Aplikasi Mobile",
    period: "September 2026 – Februari 2027",
    problem:
      "Pengguna tunanetra bergantung pada bacaan uang dan teks di sekitarnya yang cepat dan jelas lewat suara. Pendamping belum punya cara mudah untuk memeriksa perangkat, menilai apakah bacaan benar, atau menjaga koneksinya.",
    solution:
      "Membangun aplikasi pendamping di atas Firebase: status perangkat realtime, validasi bacaan sekali ketuk yang sekaligus menjadi data akurasi lapangan, riwayat deteksi, perintah jarak jauh, dan pengaturan Wi-Fi lewat QR, sementara kacamata tetap bekerja offline.",
    features: [
      "Pemantauan perangkat realtime lintas jaringan",
      "Koneksi dan status kacamata pintar",
      "Bacaan uang dan teks",
      "Validasi bacaan (cocok atau tidak cocok)",
      "Riwayat deteksi dengan filter",
      "Penyiapan Wi-Fi melalui kode QR",
      "Perintah perangkat jarak jauh",
    ],
    contributions: [
      "Pengembangan aplikasi mobile (Flutter).",
      "Komunikasi perangkat ke aplikasi dan alur data.",
      "Implementasi backend/database untuk riwayat deteksi.",
      "Integrasi AI di sisi perangkat.",
      "UI/UX aplikasi pendamping.",
      "Pengujian dan dokumentasi.",
    ],
    stack: ["Flutter", "Firebase / Firestore", "Perangkat keras tertanam", "AI / computer vision"],
    challenges: [
      {
        challenge: "Sinkronisasi latensi rendah",
        solution:
          "Merancang pipeline agar hasil deteksi sampai ke aplikasi dalam waktu kurang dari 5 detik.",
      },
      {
        challenge: "Integrasi perangkat keras dan lunak",
        solution:
          "Mengoordinasikan output deteksi tertanam dengan aplikasi Flutter melalui backend bersama.",
      },
      {
        challenge: "Aksesibilitas",
        solution:
          "Berfokus pada UI yang jelas dan sederhana untuk pengguna tunanetra dan pendampingnya.",
      },
    ],
    results: [
      "Prototipe kacamata pintar dan aplikasi pendamping yang berfungsi.",
      "Hasil deteksi diterima aplikasi dengan latensi rendah.",
      "Terverifikasi di perangkat fisik.",
    ],
    cover: {
      src: "/images/projects/sigap-netra/cover.jpg",
      alt: "Aplikasi pendamping SIGAP-NETRA ditampilkan di tiga layar ponsel: dasbor utama, riwayat deteksi, dan kontrol status perangkat",
      width: 2000,
      height: 1125,
    },
    links: {
      repository: "https://github.com/andrest1101/sigap-netra",
      extra: [
        {
          label: "Repositori perangkat",
          href: "https://github.com/andrest1101/sigap-netra-device",
        },
      ],
    },
  },
  {
    slug: "cek-gizi",
    title: "CekGizi",
    summary:
      "Aplikasi gizi anak untuk orang tua balita: foto makanan menjadi checklist kelompok pangan, pertumbuhan mengikuti standar resmi, dan asisten AI menjawab pertanyaan gizi secara aman.",
    overview:
      "CekGizi adalah aplikasi Flutter untuk orang tua anak usia 6 sampai 59 bulan. Aplikasi mengubah foto makanan menjadi checklist kelompok pangan harian, menggambarkan pertumbuhan dengan z-score Permenkes 2/2020, menyediakan resep terkurasi, dan menjawab pertanyaan gizi lewat asisten AI yang dibatasi.",
    status: {
      label: "Dalam pengembangan / penyempurnaan",
      stage: "in-development",
    },
    categories: ["Mobile", "AI", "Health", "Education"],
    featured: true,
    role: "Pengembang Aplikasi Mobile",
    period: "September 2026 – Januari 2027",
    problem:
      "Orang tua sering tidak tahu apakah makan anak sudah cukup beragam, terutama protein hewani. Pemeriksaan tumbuh kembang hanya terjadi saat kunjungan Posyandu, dan hasilnya sulit dipahami.",
    solution:
      "Memberi orang tua satu tampilan harian yang jelas: kelompok pangan mana yang tercapai, posisi pertumbuhan terhadap standar resmi dengan bahasa yang tenang, dan jawaban edukatif singkat yang tidak menggantikan tenaga kesehatan.",
    features: [
      "Pemantauan pertumbuhan anak",
      "Catatan berat dan tinggi badan",
      "Analisis foto makanan",
      "Konten edukasi terkait gizi",
      "Informasi resep",
      "Asisten gizi berbasis AI",
      "Rekomendasi terkait makanan",
    ],
    stack: ["Flutter", "Supabase", "SQL", "Supabase Edge Functions", "Integrasi AI"],
    challenges: [
      {
        challenge: "Keamanan integrasi AI",
        solution:
          "Pemanggilan Gemini dipindahkan ke Supabase Edge Functions agar API key tidak pernah berada di aplikasi.",
      },
      {
        challenge: "Akurasi data gizi",
        solution:
          "Tabel SD Permenkes 2/2020 diekstrak secara programatik dari PDF resmi, lengkap dengan validasi dan anchor test.",
      },
      {
        challenge: "Klasifikasi pertumbuhan",
        solution:
          "Menerapkan z-score dan kategori dengan penanganan nilai di luar rentang agar label tidak menyesatkan.",
      },
      {
        challenge: "Peringatan keamanan pangan",
        solution:
          "Menambahkan aturan keamanan pangan terkurasi dengan reviewed_by: null agar status review konten tetap jujur.",
      },
      {
        challenge: "Kompleksitas autentikasi",
        solution:
          "Merombak pemetaan error dan penanganan sesi tamu agar data tidak hilang saat percobaan login gagal.",
      },
    ],
    results: [
      "Pemindaian makanan dan chat gizi berbasis AI terverifikasi end-to-end di perangkat fisik.",
      "Grafik pertumbuhan dan z-score terverifikasi terhadap tabel resmi Permenkes.",
      "Perilaku offline-first untuk tabel referensi dan resep.",
    ],
    cover: {
      src: "/images/projects/cek-gizi/cover.jpg",
      alt: "Aplikasi CekGizi pada tiga layar ponsel: beranda dengan profil anak dan progres piring harian, pencatatan makan dengan foto makanan, dan chat asisten gizi AI",
      width: 2000,
      height: 1125,
    },
    links: {
      repository: "https://github.com/andrest1101/cek-gizi",
    },
  },
  {
    slug: "literasi-ai",
    title: "LiterasiAI",
    summary:
      "Aplikasi Flutter yang membantu orang memeriksa informasi sebelum membagikannya: verifikasi teks, screenshot, dan URL, baca vonis yang jelas, dan pelajari literasi digital.",
    overview:
      "LiterasiAI adalah aplikasi Flutter untuk memverifikasi informasi dalam bentuk teks, screenshot, dan URL. Setiap pemeriksaan menghasilkan vonis dengan keyakinan, penjelasan singkat, dan langkah berikutnya, sementara asisten chat, contoh hoaks terkurasi, dan mini-course membangun literasi digital.",
    status: {
      label: "Selesai / siap portofolio",
      stage: "completed",
    },
    categories: ["AI", "Education", "Mobile"],
    featured: true,
    role: "Pengembang Aplikasi Mobile",
    period: "Agustus 2026 – November 2026",
    problem:
      "Misinformasi menyebar cepat, dan sebagian besar orang tidak punya cara cepat dan tepercaya untuk memeriksa klaim sebelum meneruskannya.",
    solution:
      "Memadukan verifikasi berbantuan AI dengan penjelasan bahasa sederhana dan pelajaran singkat, sehingga klaim bisa dicek dalam hitungan detik dan pengguna belajar mengenali hoaks sendiri.",
    features: [
      "Quick Check untuk klaim teks, gambar, dan URL",
      "Tampilan vonis dengan keyakinan, penjelasan, dan saran",
      "Asisten Chat AI untuk pertanyaan literasi digital",
      "Riwayat pemeriksaan dengan filter",
      "Bagikan kartu hasil sebagai gambar",
      "Contoh hoaks populer terkurasi",
      "Modul pembelajaran dengan kuis",
      "Skor literasi dan gamifikasi",
      "Mode demo offline dan opsi BYOK",
    ],
    contributions: [
      "Definisi produk: PRD, AGENTS.md, panduan UIUX.",
      "Pengembangan Flutter: UI/UX, manajemen state Riverpod, routing.",
      "Integrasi AI: Gemini API untuk analisis teks, gambar, dan URL.",
      "Integrasi Firebase: Auth dan Firestore untuk riwayat.",
      "Logika domain: pemetaan vonis, penanganan keyakinan, konten edukasi.",
      "Pengujian dan dokumentasi.",
    ],
    stack: ["Flutter", "Riverpod", "Firebase / Firestore", "Integrasi AI"],
    challenges: [
      {
        challenge: "Akurasi AI",
        solution: "Menambahkan output terstruktur dan vonis cadangan untuk kasus yang tidak jelas.",
      },
      {
        challenge: "Mode offline",
        solution: "Menyediakan mode demo agar aplikasi tetap bisa dipakai tanpa API key.",
      },
      {
        challenge: "Penanganan gambar",
        solution: "Menggunakan Gemini Vision untuk klaim berbasis screenshot.",
      },
      {
        challenge: "Penanganan error",
        solution: "Memetakan error API menjadi pesan yang mudah dipahami pengguna.",
      },
    ],
    results: [
      "Aplikasi berfungsi untuk verifikasi teks, gambar, dan URL.",
      "Asisten chat dan modul pembelajaran berfungsi.",
      "Terverifikasi di perangkat fisik.",
    ],
    cover: {
      src: "/images/projects/literasi-ai/cover.jpg",
      alt: "Aplikasi LiterasiAI ditampilkan di tiga layar ponsel: beranda pemeriksa klaim, hasil verifikasi hoaks, dan asisten chat literasi AI",
      width: 2000,
      height: 1125,
    },
    links: {
      repository: "https://github.com/andrest1101/literasi-ai",
    },
  },
  {
    slug: "dompetku",
    title: "Dompetku",
    summary:
      "Aplikasi keuangan pribadi untuk pelajar: catat pengeluaran dalam hitungan detik, dapat peringatan anggaran, dan target tabungan tetap terlihat.",
    overview:
      "Dompetku adalah aplikasi keuangan pribadi Flutter untuk pelajar dan dewasa muda. Pencatatan transaksi dibuat cepat, peringatan muncul sebelum anggaran bulanan terlampaui, target tabungan dilacak dengan alokasi dana, dan riwayat tetap bisa dicari serta difilter.",
    status: {
      label: "Selesai / siap portofolio",
      stage: "completed",
    },
    categories: ["Finance", "Mobile"],
    featured: false,
    role: "Pengembang Aplikasi Mobile",
    period: "Agustus 2026 – November 2026",
    problem:
      "Pengeluaran kecil harian bocor diam-diam. Pelajar sering baru sadar ke mana uangnya pergi setelah anggaran habis.",
    solution:
      "Membuat pencatatan secepat mengetik chat, memberi peringatan sebelum anggaran terlampaui, dan menjaga target tabungan tetap terlihat agar setiap rupiah punya tujuan.",
    features: [
      "Pencatatan pemasukan dan pengeluaran",
      "Peringatan batas anggaran dan pengeluaran berlebih",
      "Target tabungan dengan alokasi dana",
      "Riwayat dengan pengelompokan, pencarian, dan filter",
      "Ekspor ke CSV",
      "Mode gelap dan mode privasi",
      "Onboarding dan pemilihan avatar",
      "Target tabungan yang diarsipkan",
    ],
    contributions: [
      "Definisi produk dan desain UI/UX.",
      "Pengembangan Flutter dengan Riverpod.",
      "Integrasi Firebase Auth dan Firestore.",
      "Logika domain untuk perhitungan anggaran dan tabungan.",
      "Pengujian dan dokumentasi.",
    ],
    stack: ["Flutter", "Riverpod", "Firebase Auth", "Firestore"],
    challenges: [
      {
        challenge: "Input cepat",
        solution: "Merancang alur quick-add untuk mengurangi friksi saat mencatat transaksi.",
      },
      {
        challenge: "Konsistensi data",
        solution: "Menggunakan transaksi untuk alokasi tabungan agar saldo tetap konsisten.",
      },
    ],
    results: ["Aplikasi berfungsi dengan 69 automated test yang lolos."],
    cover: {
      src: "/images/projects/dompetku/cover.jpg",
      alt: "Aplikasi Dompetku ditampilkan di tiga layar ponsel: onboarding anggaran, dasbor utama, dan riwayat transaksi",
      width: 2000,
      height: 1125,
    },
    links: {
      repository: "https://github.com/andrest1101/dompetku-app",
    },
  },
  {
    slug: "sign-language-learning",
    title: "Sign Language Learning Website",
    summary:
      "Proyek website yang bertujuan mendukung pembelajaran bahasa isyarat dan meningkatkan aksesibilitas komunikasi.",
    overview:
      "Proyek website yang bertujuan mendukung pembelajaran bahasa isyarat dan meningkatkan aksesibilitas komunikasi.",
    status: {
      label: "Dalam pengembangan",
      stage: "in-development",
    },
    categories: ["Web", "Education", "Accessibility"],
    featured: false,
    problem:
      "Hambatan komunikasi bisa mempersulit interaksi antara pengguna bahasa isyarat dan orang yang belum mengenalnya.",
    stack: [],
    links: {},
  },
];
