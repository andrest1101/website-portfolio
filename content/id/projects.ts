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
    slug: "cek-gizi",
    title: "CekGizi",
    summary:
      "Aplikasi edukasi dan pemantauan gizi anak yang dirancang untuk membantu orang tua memahami perkembangan gizi anak dan pilihan makanannya.",
    overview:
      "CekGizi adalah aplikasi edukasi dan pemantauan gizi anak yang dirancang untuk membantu orang tua memahami perkembangan gizi anak dan pilihan makanannya. Aplikasi ini berfokus pada penyajian informasi gizi yang lebih mudah dipahami melalui pengalaman digital yang aksesibel.",
    status: {
      label: "Dalam pengembangan / penyempurnaan",
      stage: "in-development",
    },
    categories: ["Mobile", "AI", "Health", "Education"],
    featured: true,
    role: "Pengembang Aplikasi Mobile",
    period: "September 2026 – Januari 2027",
    problem:
      "Orang tua bisa kesulitan memahami perkembangan gizi anak secara konsisten dan menilai kualitas gizi makanan sehari-hari.",
    solution:
      "Menyediakan pengalaman edukasi dan pemantauan yang menggabungkan catatan pertumbuhan anak, informasi pangan, dan analisis makanan berbantuan AI.",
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
    slug: "sigap-netra",
    title: "Sigap Netra",
    summary:
      "Proyek teknologi asistif untuk mendukung pengguna tunanetra melalui kacamata pintar dan aplikasi mobile pendamping.",
    overview:
      "Sigap Netra adalah proyek teknologi asistif yang dirancang untuk mendukung pengguna tunanetra melalui kacamata pintar dan aplikasi mobile pendamping. Proyek ini menggabungkan perangkat lunak, teknologi tertanam, dan kemampuan terkait AI untuk menghadirkan pengalaman pengguna yang aksesibel.",
    status: {
      label: "Dikembangkan / penyempurnaan UI",
      stage: "in-development",
    },
    categories: ["Assistive Technology", "AI", "IoT"],
    featured: true,
    role: "Pengembang IoT & Aplikasi Mobile",
    period: "September 2026 – Februari 2027",
    problem:
      "Penyandang tunanetra bisa menghadapi kesulitan saat mengenali dan memahami objek serta informasi di sekitarnya.",
    solution:
      "Mengembangkan sistem kacamata pintar yang didukung aplikasi pendamping untuk interaksi perangkat dan penyampaian informasi yang relevan kepada pengguna.",
    features: [
      "Aplikasi mobile pendamping",
      "Koneksi perangkat kacamata pintar",
      "Status dan konfigurasi perangkat",
      "Pengenalan objek",
      "Deskripsi atau validasi objek yang terdeteksi",
      "Riwayat deteksi",
    ],
    contributions: [
      "Pengembangan aplikasi mobile (Flutter).",
      "Komunikasi perangkat ke aplikasi dan alur data.",
      "Implementasi backend/database untuk riwayat deteksi.",
      "Integrasi AI di sisi perangkat.",
      "UI/UX aplikasi pendamping.",
      "Pengujian dan dokumentasi.",
    ],
    stack: ["Flutter", "Perangkat keras tertanam", "AI / computer vision", "Teknologi komunikasi"],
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
      alt: "Aplikasi pendamping Sigap Netra ditampilkan di tiga layar ponsel: dasbor utama, riwayat deteksi, dan kontrol status perangkat",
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
    slug: "literasi-ai",
    title: "LiterasiAI",
    summary:
      "Konsep aplikasi yang berfokus pada peningkatan literasi AI dan membantu pengguna menilai informasi yang berpotensi menyesatkan atau keliru.",
    overview:
      "LiterasiAI adalah konsep aplikasi yang berfokus pada peningkatan literasi AI dan membantu pengguna menilai informasi yang berpotensi menyesatkan atau keliru.",
    status: {
      label: "Selesai / siap portofolio",
      stage: "completed",
    },
    categories: ["AI", "Education", "Mobile"],
    featured: true,
    role: "Pengembang Aplikasi Mobile",
    period: "Agustus 2026 – November 2026",
    problem:
      "Orang menghadapi begitu banyak informasi daring dan bisa kesulitan menilai kredibilitas sebuah klaim.",
    solution:
      "Menyediakan pengalaman digital yang aksesibel untuk membantu pengguna memeriksa informasi dan memahami potensi misinformasi.",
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
    stack: ["Flutter", "Firebase / Firestore", "Integrasi AI"],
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
      "Aplikasi keuangan pribadi yang membantu pelajar dan dewasa muda melacak pengeluaran, anggaran, dan target tabungan.",
    overview:
      "Dompetku adalah proyek aplikasi keuangan pribadi yang dibangun seputar pencatatan uang yang cepat, peringatan anggaran, target tabungan, dan ringkasan yang jelas.",
    status: {
      label: "Selesai / siap portofolio",
      stage: "completed",
    },
    categories: ["Finance", "Mobile"],
    featured: false,
    role: "Pengembang Aplikasi Mobile",
    period: "Agustus 2026 – November 2026",
    problem:
      "Pelajar dan dewasa muda sering kehilangan jejak pengeluaran kecil yang sering terjadi dan kesulitan memahami ke mana uang mereka pergi.",
    solution:
      "Menyediakan pengalaman pencatatan uang yang cepat dan sederhana, dengan peringatan anggaran, target tabungan, dan ringkasan yang jelas.",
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
