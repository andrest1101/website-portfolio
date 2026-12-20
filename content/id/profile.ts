import type { Profile } from "@/types/content";

/**
 * Informasi profil terverifikasi dari CONTENT.md, dalam bahasa Indonesia.
 *
 * Hanya detail yang dikonfirmasi owner yang dipublikasikan. Unduhan CV tetap
 * disembunyikan sampai file PDF tersedia di public/cv/.
 */
export const profile: Profile = {
  fullName: "Andre Robert Silitonga",
  displayName: "Andre",
  professionalTitle: "Mahasiswa Teknik Mekatronika & Pengembang Perangkat Lunak",
  tagline:
    "Membangun produk digital yang matang melalui perangkat lunak, rekayasa, dan pembelajaran berkelanjutan.",
  location: "Batam, Indonesia",
  institution: "Politeknik Negeri Batam",
  program: "D4 Teknik Mekatronika",
  availability: "Terbuka untuk magang, freelance, dan peluang full-time",
  email: "andresilitonga1101@gmail.com",
  photo: {
    src: "/images/profile/andre-portrait.webp",
    alt: "Potret Andre Robert Silitonga dalam setelan jas hitam dan dasi bergaris",
    width: 1400,
    height: 1869,
  },
  photoOverlay: {
    src: "/images/profile/andre-dragon.webp",
    alt: "",
    width: 1400,
    height: 1869,
  },
  photoAbout: {
    src: "/images/profile/andre-about-side.jpg",
    alt: "Andre Robert Silitonga mengenakan kaus putih menoleh ke samping di tepi pantai",
    width: 1920,
    height: 1532,
  },
  bio: [
    "Saya mahasiswa Teknik Mekatronika di Politeknik Negeri Batam dengan minat besar pada pengembangan perangkat lunak, kecerdasan buatan, dan produk digital.",
    "Proyek saya sejauh ini mencakup aplikasi gizi anak, pemeriksa misinformasi, pencatat keuangan untuk pelajar, dan perangkat lunak pendamping kacamata pintar untuk pengguna tunanetra.",
    "Minat saya mencakup pengembangan aplikasi mobile, aplikasi berbasis AI, dan pembuatan pengalaman digital yang bermanfaat.",
    "Saya terus belajar, bereksperimen, dan meningkatkan kemampuan untuk mengubah ide menjadi produk yang berfungsi.",
  ],
  extendedBio: [
    "Saya mahasiswa Teknik Mekatronika di Politeknik Negeri Batam dengan minat besar pada pengembangan perangkat lunak, AI, dan produk digital. Saya senang mengeksplorasi bagaimana teknologi dapat menyelesaikan masalah nyata, mulai dari aplikasi mobile dan integrasi AI hingga teknologi asistif yang menggabungkan perangkat keras dan perangkat lunak.",
    "Selama setahun terakhir, saya membangun proyek-proyek pribadi untuk mengubah ide menjadi aplikasi yang berfungsi. Saya belajar bahwa membangun produk yang berguna bukan hanya soal kode, tetapi juga memahami masalah, merancang pengalaman, dan jujur terhadap keterbatasan.",
    "Saya masih di awal perjalanan, tetapi saya berkomitmen untuk terus belajar dan meningkatkan alat yang saya bangun. Tujuan jangka panjang saya adalah mengembangkan teknologi yang praktis, aksesibel, dan dirancang dengan matang: alat yang benar-benar membantu orang.",
  ],
  currentFocus: [
    "Pengembangan perangkat lunak",
    "Aplikasi mobile dan web",
    "Integrasi kecerdasan buatan",
    "Pengembangan produk digital",
    "Dasar-dasar rekayasa perangkat lunak",
  ],
  interests: [
    "Teknologi",
    "Arsitektur perangkat lunak",
    "Aplikasi AI",
    "Desain produk dan UI/UX",
    "Rekayasa dan pemecahan masalah",
    "Pembelajaran berkelanjutan",
  ],
  personalFacts: [
    "Berbasis di Batam, Indonesia.",
    "Menempuh D4 Teknik Mekatronika di Politeknik Negeri Batam.",
    "Tertarik pada pengembangan perangkat lunak, AI, dan produk digital.",
    "Belajar paling baik lewat membangun proyek nyata, dan menulis PRD sebelum mulai ngoding.",
    "Saat ini mengeksplorasi aplikasi mobile, pengembangan web, dan integrasi AI.",
  ],
  cv: {
    fileName: "andre-cv.pdf",
    label: "Unduh CV",
  },
};
