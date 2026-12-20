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
      "Kacamata pintar yang membacakan uang dan teks untuk pengguna tunanetra, dilengkapi aplikasi pendamping Flutter agar pendamping bisa memantau perangkat dan memvalidasi bacaannya dari mana saja.",
    overview:
      "SIGAP-NETRA adalah proyek tim untuk membangun kacamata pintar yang membacakan uang dan teks bagi pengguna tunanetra. Kacamata berjalan di MaixCAM dengan deteksi uang langsung di perangkat, OCR untuk teks dan menu, serta sensor jarak LiDAR, lalu menyuarakan hasilnya lewat headset. Bagian saya adalah perangkat lunak pendampingnya: aplikasi Flutter, lapisan cloud Firebase, dan klien telemetri di perangkat. Semuanya memungkinkan pendamping memeriksa kacamata dari jaringan mana pun, memvalidasi setiap bacaan, melihat riwayat, dan menyiapkan Wi-Fi dengan menunjukkan kode QR ke kamera kacamata.",
    status: {
      label: "Prototipe berfungsi · penyempurnaan UI",
      stage: "in-development",
    },
    categories: ["Assistive Technology", "IoT", "Mobile", "AI", "Accessibility"],
    featured: true,
    role: "Pengembang IoT & Aplikasi Mobile",
    period: "September 2026 – Februari 2027",
    problem:
      "Pengguna tunanetra bergantung pada bacaan suara yang cepat dan jelas untuk uang dan teks di sekitar mereka. Sementara itu, pendamping belum punya cara mudah untuk memastikan perangkat berfungsi, memeriksa apakah bacaan benar, atau menjaga koneksinya. Aplikasi pendamping sebelumnya hanya bisa dipakai bila ponsel dan kacamata berada di jaringan yang sama.",
    motivation:
      "Pendamping tidak punya cara untuk tahu apakah kacamata berfungsi atau membaca dengan benar, dan tim tidak punya data lapangan tentang akurasi model yang sebenarnya. Aplikasi ini menutup kedua celah tersebut.",
    solution:
      "Saya membangun ulang aplikasi pendamping dengan Flutter dan memindahkan datanya ke cloud. Firestore membawa status perangkat realtime dan riwayat bacaan, sehingga aplikasi bisa dipakai lintas jaringan. Pendamping membenarkan atau menolak setiap bacaan dengan satu ketukan, yang sekaligus menjadi data lapangan tentang akurasi sebenarnya. Kacamata tetap mandiri: membaca dan berbicara tidak bergantung pada internet, dan cloud hanya mengurus pemantauan dan validasi.",
    features: [
      "Status perangkat realtime lintas jaringan",
      "Bacaan uang dan teks beserta jarak",
      "Validasi sekali ketuk (cocok atau tidak cocok) dengan urungkan",
      "Riwayat deteksi per hari dengan filter",
      "Statistik dan grafik akurasi",
      "Ekspor CSV",
      "Penyiapan Wi-Fi lewat kode QR",
      "Perintah jarak jauh (sinkron, volume, ambang confidence)",
      "Log event dan error",
      "Unggah gambar opt-in untuk validasi",
    ],
    plannedFeatures: [
      "Validasi otomatis berbasis tingkat keyakinan, dipisahkan dari validasi manual",
      "Laporan akurasi per kelas untuk memandu pelatihan ulang model",
      "Peringatan baterai rendah dan perangkat offline",
      "Text-to-speech di dalam aplikasi",
      "Pembaruan model lewat jaringan (OTA)",
      "Pairing multi-perangkat",
      "Push notification",
    ],
    contributions: [
      "Membangun ulang aplikasi pendamping dengan Flutter, berdasarkan versi Kotlin sebelumnya.",
      "Merancang model data Firestore dan security rules.",
      "Menulis klien telemetri di sisi perangkat dengan Python untuk MaixCAM (heartbeat, bacaan, event, perintah jarak jauh) serta simulator perangkat di PC.",
      "Membangun alur validasi, riwayat, statistik, dan penyiapan Wi-Fi lewat QR.",
      "Merancang UI/UX aplikasi di atas design system Material 3.",
      "Menguji lintas jaringan dan mendokumentasikan arsitekturnya.",
    ],
    stack: [
      "Flutter",
      "Firebase / Firestore",
      "Python (MaixPy)",
      "MaixCAM",
      "LiDAR",
      "Computer vision (YOLO, OCR)",
    ],
    architecture:
      "Kacamata menulis ke Firestore lewat HTTPS menggunakan akun khusus perangkat, sehingga tidak butuh server sendiri maupun message broker. Aplikasi Flutter mendengarkan snapshot Firestore secara realtime dan hanya menulis status validasi dan perintah, yang dicek kacamata setiap 10 detik. Security rules bersifat tolak-secara-default, dan masing-masing sisi hanya boleh menulis field miliknya.",
    challenges: [
      {
        challenge: "Cloud tanpa mengganggu kacamata",
        solution:
          "Membaca dan berbicara tetap sepenuhnya di perangkat. Telemetri berjalan di thread terpisah, dengan antrean offline terbatas yang disinkronkan saat internet kembali.",
      },
      {
        challenge: "Sinkronisasi latensi rendah",
        solution:
          "Merancang pipeline dengan target kurang dari 5 detik (P95) dari kacamata ke aplikasi.",
      },
      {
        challenge: "Cloud tanpa biaya",
        solution:
          "Dengan dana terbatas, semuanya berjalan di paket gratis Firebase: tanpa server sendiri, penulisan di-throttle, query dibatasi, dan memakai polling sebagai pengganti MQTT.",
      },
      {
        challenge: "Privasi sejak awal",
        solution:
          "Tidak ada video, suara, atau lokasi yang dikumpulkan. Thumbnail bacaan hanya diunggah dengan persetujuan eksplisit (opt-in) dan dijaga tetap kecil.",
      },
      {
        challenge: "Kompatibilitas dengan perangkat yang ada",
        solution:
          "Menjaga format QR dan perilaku perangkat tetap kompatibel dengan firmware yang sudah berjalan.",
      },
    ],
    developmentProcess: [
      "Saya memulai dengan fase discovery pada aplikasi Kotlin dan firmware yang sudah ada, karena format QR dan field data harus tetap kompatibel dengan yang sudah berjalan. Lapisan cloud, klien perangkat, dan aplikasi lalu dibangun bertahap, dengan uji lintas jaringan (kacamata di satu jaringan, aplikasi di jaringan lain) sebagai ukuran keberhasilan utama.",
    ],
    results: [
      "Prototipe kacamata dan aplikasi pendamping yang berfungsi.",
      "Hasil deteksi sampai ke aplikasi dengan latensi rendah.",
      "Diuji di perangkat fisik.",
    ],
    cover: {
      src: "/images/projects/sigap-netra/cover.jpg",
      alt: "Aplikasi pendamping SIGAP-NETRA ditampilkan di tiga layar ponsel: dasbor utama, riwayat deteksi, dan kontrol status perangkat",
      width: 2000,
      height: 1125,
    },
    gallery: [
      {
        src: "/images/device/device-sigap-netra.jpeg",
        alt: "Prototipe kacamata pintar SIGAP-NETRA: bodi putih hasil cetak 3D dengan strap kepala, lensa kamera bulat, dan modul sensor kecil di bagian depan, tergeletak di atas meja kayu",
        width: 1280,
        height: 720,
      },
    ],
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
      "Aplikasi gizi anak untuk orang tua balita. Foto makanan menjadi checklist kelompok pangan, pertumbuhan mengikuti standar resmi, dan asisten AI menjawab pertanyaan gizi dalam batas aman yang jelas.",
    overview:
      'CekGizi adalah aplikasi Flutter untuk orang tua anak usia 6 sampai 59 bulan, dirancang sebagai alat bantu edukasi dan pemantauan, bukan alat diagnosis. Foto makanan menjadi "piring" kelompok pangan harian, pertumbuhan digambarkan dengan z-score dari Permenkes 2/2020, resep terkurasi tersedia dalam satu ketukan, dan asisten AI yang dibatasi menjawab pertanyaan gizi umum. Tabel referensi, perhitungan pertumbuhan, dan resep bisa dipakai offline.',
    status: {
      label: "Dalam pengembangan aktif",
      stage: "in-development",
    },
    categories: ["Mobile", "AI", "Health"],
    featured: true,
    role: "Pengembang Aplikasi Mobile",
    period: "September 2026 – Januari 2027",
    problem:
      "Stunting punya banyak penyebab, dan CekGizi tidak mengklaim menyelesaikannya. Aplikasi ini berfokus pada dua hal yang memang bisa dibantu perangkat lunak: orang tua sering tidak tahu apakah makanan anak sudah cukup beragam, terutama protein hewani, dan pemeriksaan tumbuh kembang hanya terjadi saat kunjungan Posyandu dengan hasil yang sulit dipahami.",
    motivation:
      "Orang tua berhak mendapat jawaban yang jelas dan tenang, bukan yang menakutkan. Aplikasi ini menghindari bahasa diagnosis, memakai kata-kata yang lembut, dan mengarahkan ke Posyandu atau tenaga kesehatan setiap kali hasil perlu diperiksa lebih lanjut.",
    solution:
      "Satu tampilan harian yang jelas: kelompok pangan mana yang sudah tercapai, dan bagaimana pertumbuhan dibandingkan standar resmi dengan bahasa yang tenang dan sederhana. AI hanya dipakai untuk mengenali isi piring. Skor kelompok pangan mengikuti aturan tetap yang bisa dijelaskan, dan status pertumbuhan dihitung lokal dari standar resmi, sehingga tidak ada hal klinis yang diserahkan ke model bahasa.",
    features: [
      "Grafik pertumbuhan anak dengan pita SD",
      "Catatan berat dan tinggi badan dengan z-score otomatis",
      "Analisis foto makanan yang bisa diedit sebelum disimpan",
      '"Piring Hari Ini": ring kelompok pangan harian dengan pemeriksaan protein hewani',
      "Pencatatan makan manual",
      "Resep terkurasi per rentang usia",
      "Asisten gizi AI dengan batas keamanan",
      "Tips harian untuk kelompok pangan yang belum tercapai",
      "Pengingat ukur bulanan dan catat makan harian",
      "Ekspor dan hapus data",
    ],
    plannedFeatures: [
      "Mode kader untuk mengelola banyak anak sekaligus",
      "Antrean offline untuk menyimpan data",
      "Ekspor PDF untuk Posyandu",
      "Push notification dari server",
      "Build iOS",
      "Bahasa daerah",
    ],
    contributions: [
      "Mendefinisikan produk: PRD, panduan UI, dan aturan domain.",
      "Membangun aplikasi Flutter dengan Clean Architecture dan Riverpod.",
      "Mengimplementasikan perhitungan pertumbuhan (z-score, kategori, koreksi cara ukur) sebagai Dart murni yang diuji unit sepenuhnya.",
      "Merancang skema Supabase, row-level security, dan kuota AI per pengguna.",
      "Menulis Edge Functions yang menjadi proxy Gemini untuk analisis makanan dan tanya jawab gizi.",
      "Merancang model privasi: consent, ekspor data, dan hapus data.",
      "Menangani pengujian dan dokumentasi.",
    ],
    stack: [
      "Flutter",
      "Riverpod",
      "Supabase (Postgres, Auth, Edge Functions)",
      "SQL",
      "Gemini API",
    ],
    architecture:
      "Aplikasi Flutter dengan Clean Architecture dan Riverpod. Seluruh aturan pertumbuhan dan gizi berada di domain layer Dart murni yang dipakai semua layar dan diuji unit. Supabase menyediakan Postgres dengan row-level security dan sesi anonim per instalasi, sehingga tidak ada akun yang perlu dibuat. Gemini tidak pernah dipanggil dari aplikasi: Edge Functions memvalidasi setiap permintaan, menegakkan kuota harian, menjalankan pemeriksaan keamanan, dan memaksa output terstruktur.",
    challenges: [
      {
        challenge: "Keamanan integrasi AI",
        solution:
          "Memindahkan pemanggilan Gemini ke Supabase Edge Functions agar API key tidak pernah berada di dalam aplikasi.",
      },
      {
        challenge: "Akurasi data gizi",
        solution:
          "Mengekstrak tabel SD Permenkes 2/2020 secara programatik dari PDF resmi, lengkap dengan validasi dan anchor test.",
      },
      {
        challenge: "Klasifikasi pertumbuhan",
        solution:
          "Menerapkan z-score dan kategori dengan penanganan nilai di luar rentang, sehingga ukuran yang tidak masuk akal diminta diperiksa ulang, bukan diberi label yang menyesatkan.",
      },
      {
        challenge: "Keamanan AI",
        solution:
          "Menambahkan pemeriksaan gejala gawat di sisi server sebelum AI dipanggil, ditambah kuota harian per pengguna dan batasan topik yang ketat, agar asisten tetap bersifat edukatif.",
      },
      {
        challenge: "Privasi sejak awal",
        solution:
          "Foto makanan dibuang setelah dianalisis dengan data EXIF dihapus, dan foto profil anak tidak pernah meninggalkan perangkat.",
      },
      {
        challenge: "Konten yang jujur",
        solution:
          "Menandai konten gizi terkurasi sebagai belum ditinjau ahli gizi, agar aplikasi tetap jujur tentang sumbernya.",
      },
    ],
    developmentProcess: [
      "Aplikasi dibangun dalam batch kecil yang ditinjau, berdasarkan PRD yang rinci: design system dan uji keamanan backend lebih dulu, lalu domain pertumbuhan, lalu pemindai dan chat. Setiap batch harus lolos analisis dan tes sebelum batch berikutnya dimulai, dan seluruh data gizi berasal dari file yang saya sediakan, bukan tebakan yang dihasilkan AI.",
    ],
    results: [
      "Pemindaian makanan dengan AI dan chat gizi berjalan end-to-end di perangkat fisik.",
      "Grafik pertumbuhan dan z-score dicocokkan dengan tabel resmi Permenkes.",
      "Tabel referensi dan resep bisa dipakai offline.",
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
      "Aplikasi Flutter yang membantu orang memeriksa informasi sebelum membagikannya. Verifikasi teks, screenshot, dan URL, baca vonis yang jelas, dan bangun literasi digital sambil jalan.",
    overview:
      "LiterasiAI memverifikasi informasi dalam bentuk teks, screenshot, dan URL. Setiap pemeriksaan menghasilkan satu dari empat vonis (Hoaks, Perlu Dicek, Valid, atau Tidak Dapat Dipastikan) dengan tingkat keyakinan, penjelasan singkat, dan saran langkah berikutnya. Asisten chat, contoh hoaks populer, mini-course, dan skor literasi membantu pengguna belajar mengenali misinformasi sendiri.",
    status: {
      label: "Selesai",
      stage: "completed",
    },
    categories: ["AI", "Education", "Mobile"],
    featured: true,
    role: "Pengembang Aplikasi Mobile",
    period: "Agustus 2026 – November 2026",
    problem:
      "Misinformasi menyebar cepat, sering lewat grup chat, dan kebanyakan orang tidak punya cara cepat dan tepercaya untuk memeriksa klaim sebelum meneruskannya.",
    motivation:
      'Kebanyakan dari kita meneruskan dulu, baru bertanya-tanya kemudian. Saya ingin pemeriksaan cukup cepat untuk dilakukan sebelum membagikan, dan cukup jujur untuk berkata "saya tidak bisa memastikan" saat buktinya belum jelas.',
    solution:
      "Memadukan verifikasi berbantuan AI dengan penjelasan bahasa sederhana dan pelajaran singkat, sehingga klaim bisa dicek dalam hitungan detik. Hasilnya bisa dibagikan sebagai gambar langsung ke chat tempat klaim itu berasal, dan pengguna perlahan belajar mengenali hoaks sendiri.",
    features: [
      "Quick Check untuk klaim teks, screenshot, dan URL (membaca judul dan deskripsi tautan)",
      "Vonis empat tingkat dengan keyakinan, penjelasan, dan langkah berikutnya",
      "Kartu hasil yang bisa dibagikan ke WhatsApp",
      'Asisten chat AI untuk pertanyaan literasi digital, dengan pintasan "Verifikasi ini"',
      "Riwayat tersimpan per pengguna, dengan filter dan geser untuk hapus",
      "Contoh hoaks populer, terkurasi dan tersedia offline",
      "Tiga mini-course dengan kuis dan badge",
      "Skor literasi dengan empat level: Pemula, Waspada, Kritis, Ahli",
      "Mode demo offline dan opsi bring-your-own-key",
    ],
    contributions: [
      "Mendefinisikan produk: PRD, AGENTS.md, dan panduan UI/UX.",
      "Membangun aplikasi Flutter dengan Clean Architecture, termasuk UI/UX, state management Riverpod, dan routing.",
      "Mengintegrasikan Gemini API untuk analisis teks, gambar, dan URL.",
      "Menyiapkan Firebase Auth dan Firestore untuk riwayat.",
      "Menulis logika domain untuk vonis, penanganan tingkat keyakinan, dan konten belajar.",
      "Menangani pengujian dan dokumentasi.",
    ],
    stack: ["Flutter", "Riverpod", "Firebase (Auth, Firestore)", "Gemini API (termasuk Vision)"],
    architecture:
      "Clean Architecture berbasis fitur (data, domain, presentation) dengan Riverpod untuk state. Datasource Gemini mengembalikan JSON terstruktur yang dipetakan menjadi hasil verifikasi. Firestore menyimpan riwayat setiap pengguna berdasarkan user ID, dan kartu share dirender dari widget menjadi gambar.",
    challenges: [
      {
        challenge: "Akurasi AI",
        solution: "Menambahkan output terstruktur dan vonis cadangan untuk kasus yang tidak jelas.",
      },
      {
        challenge: "Mode offline",
        solution: "Membuat mode demo agar aplikasi tetap bisa dipakai tanpa API key.",
      },
      {
        challenge: "Penanganan gambar dan tautan",
        solution:
          "Memakai Gemini Vision untuk membaca klaim dari screenshot, dan mengambil metadata halaman untuk menilai tautan.",
      },
      {
        challenge: "Penanganan error",
        solution: "Mengubah error API menjadi pesan yang mudah dipahami pengguna.",
      },
      {
        challenge: "Pembingkaian yang bertanggung jawab",
        solution:
          "Menampilkan aplikasi sebagai asisten literasi AI dengan disclaimer yang jelas, bukan sebagai pendeteksi hoaks yang mutlak.",
      },
    ],
    developmentProcess: [
      "Saya menulis PRD dan AGENTS.md lebih dulu lalu membangun bertahap: fondasi dan design system, kemudian Quick Check mode teks, gambar, dan URL, lalu riwayat, chat, dan layar beranda, dan terakhir mini-course serta onboarding. Saya sengaja tidak membuat verifikasi komunitas, leaderboard, dan retrieval di perangkat agar cakupannya tetap realistis untuk pengembangan solo.",
    ],
    results: [
      "Aplikasi berfungsi untuk memverifikasi teks, gambar, dan URL.",
      "Asisten chat dan modul belajar berjalan sesuai rencana.",
      "Diuji di perangkat fisik.",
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
      "Aplikasi keuangan pribadi untuk mahasiswa dan anak kos. Catat pengeluaran dalam hitungan detik, dapat peringatan sebelum anggaran terlampaui, dan jaga target tabungan tetap terlihat.",
    overview:
      "Dompetku adalah aplikasi keuangan pribadi Flutter untuk mahasiswa dan anak kos. Saat dibuka, aplikasi langsung menampilkan sisa anggaran dan saldo, menambah transaksi hanya butuh hitungan detik, peringatan muncul saat pengeluaran mencapai 80% batas bulanan, target tabungan dilacak dengan alokasi dana, dan riwayat tetap bisa dicari serta difilter. Refactor UI/UX khusus kemudian mengubahnya menjadi design system yang tenang dan konsisten, dengan tema gelap yang dirancang tersendiri.",
    status: {
      label: "Selesai",
      stage: "completed",
    },
    categories: ["Finance", "Mobile"],
    featured: false,
    role: "Pengembang Aplikasi Mobile",
    period: "Agustus 2026 – November 2026",
    problem:
      'Pengeluaran kecil harian "bocor halus" tanpa terasa. Pelajar sering baru sadar ke mana uangnya pergi setelah anggaran habis.',
    motivation:
      "Saya ingin seluruh alurnya terasa secepat mengirim chat: buka aplikasi, lihat sisa anggaran, tambah transaksi, dan lihat dashboard langsung ter-update.",
    solution:
      "Membuat pencatatan secepat mengirim chat, memberi peringatan sebelum anggaran terlampaui, dan menjaga target tabungan tetap terlihat agar setiap rupiah punya tujuan.",
    features: [
      "Pencatatan pemasukan dan pengeluaran",
      "Anggaran bulanan dengan peringatan di 80% pemakaian",
      "Insight anggaran: siklus aktif dan rata-rata pengeluaran per hari",
      "Rincian pengeluaran per kategori",
      "Target tabungan dengan alokasi dana, tab Aktif dan Selesai, pengurutan, dan arsip",
      "Riwayat per tanggal dengan pencarian, filter, edit, dan geser untuk hapus",
      "Ekspor CSV",
      "Tema terang dan gelap",
      "Mode privasi",
      "Onboarding dan pemilihan avatar",
    ],
    plannedFeatures: ["Urungkan setelah menghapus transaksi"],
    contributions: [
      "Mendefinisikan produk dan merancang UI/UX.",
      "Membangun aplikasi dengan Flutter dan Riverpod di atas Clean Architecture.",
      "Mengintegrasikan Firebase Auth dan Firestore.",
      "Menulis logika domain untuk perhitungan anggaran dan tabungan.",
      "Memimpin refactor UI/UX: design token, komponen bersama, aksesibilitas, dan tema gelap, tanpa menyentuh domain maupun data layer.",
      "Menangani pengujian dan dokumentasi.",
    ],
    stack: ["Flutter", "Riverpod", "Firebase Auth", "Firestore", "SharedPreferences"],
    architecture:
      "Clean Architecture dengan Riverpod: use case di domain layer, implementasi repository di data layer, dan notifier di presentation, sehingga widget hanya membaca state dan memanggil notifier. Transaksi dan target tabungan disimpan di Firestore, sedangkan pengaturan seperti mode gelap dan anggaran bulanan di SharedPreferences. Warna, tipografi, dan spacing berasal dari satu lapisan tema.",
    challenges: [
      {
        challenge: "Input cepat",
        solution: "Merancang alur quick-add agar mencatat transaksi terasa ringan.",
      },
      {
        challenge: "Konsistensi data",
        solution: "Memakai transaksi pada alokasi tabungan agar saldo selalu konsisten.",
      },
      {
        challenge: "Design system dan mode gelap",
        solution:
          "Mengganti warna dan gradient yang ditulis langsung dengan tema berbasis token, sehingga tema terang dan gelap dirancang terpisah namun tetap konsisten.",
      },
      {
        challenge: "Aksesibilitas",
        solution:
          "Membuat target ketuk minimal 48dp, menguji layout di lebar 360dp dengan teks lebih besar, dan memberi setiap nominal label untuk pembaca layar.",
      },
      {
        challenge: "Refactor yang aman",
        solution:
          "Mendesain ulang setiap layar dalam batch kecil yang ditinjau, sambil menjaga domain dan data layer tetap utuh.",
      },
    ],
    developmentProcess: [
      "Empat fase pertama menghasilkan fitur inti: dashboard, peringatan anggaran, target tabungan, riwayat, dan pengaturan. Fase kelima adalah refactor UI/UX khusus, berdasarkan audit tertulis tentang apa yang bermasalah (kartu bersarang, gradient, label terpotong, dan navigasi melayang yang menutupi konten) serta sistem design token, diterapkan satu layar demi satu layar.",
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
