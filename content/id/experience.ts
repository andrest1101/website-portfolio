import type { Experience } from "@/types/content";

/**
 * Entri pengalaman yang dikonfirmasi dari CONTENT.md, dalam bahasa Indonesia.
 *
 * PKM-KC adalah proyek mahasiswa kolaboratif, bukan klaim individu.
 * Field yang belum dikonfirmasi tetap dihilangkan.
 */
export const experience: Experience[] = [
  {
    title: "PKM-KC — Kacamata Pintar untuk Pengguna Tunanetra",
    organization: "Politeknik Negeri Batam",
    role: "Ketua Tim & Pengembang",
    period: "Oktober 2026 – Oktober 2027",
    type: "collaborative-project",
    description:
      "Proyek kolaboratif yang mengembangkan kacamata pintar untuk pengguna tunanetra. Perangkat ini menggunakan bentuk wearable yang tipis dan dirancang untuk mendeteksi objek serta teks di depan pengguna, lalu meneruskan hasilnya ke aplikasi pendamping. Proyek ini menggabungkan perangkat keras tertanam, computer vision, dan aplikasi mobile untuk mendukung navigasi serta kegiatan membaca sehari-hari.",
    contributions: [
      "Memimpin tim sebagai ketua proyek, mengoordinasikan perencanaan, pembagian tugas, dan penyelesaian.",
      "Mengembangkan aplikasi mobile pendamping dan integrasi perangkat lunak.",
      "Berkontribusi pada komunikasi perangkat ke aplikasi dan pipeline hasil deteksi.",
      "Mendukung pengujian dan dokumentasi.",
    ],
  },
  {
    title: "Proyek Perangkat Lunak Mandiri",
    role: "Pengembang & Desainer Produk",
    period: "2026",
    type: "other",
    description:
      "Merancang dan membangun beberapa aplikasi pribadi (CekGizi, LiterasiAI, Dompetku, aplikasi pendamping Sigap Netra, website Sign Language Learning) yang mencakup pengembangan mobile, integrasi AI, desain UI/UX, dan penyiapan backend.",
    technologies: ["Flutter", "Supabase", "Firebase", "Gemini API", "Figma"],
  },
  {
    title: "Desain UI/UX",
    role: "Desainer UI/UX",
    type: "other",
    description:
      "Merancang wireframe, user flow, dan mockup high-fidelity untuk aplikasi mobile dan web.",
    technologies: ["Figma"],
  },
  {
    title: "Desain Grafis",
    role: "Desainer Grafis",
    type: "other",
    description: "Membuat poster dan materi visual untuk keperluan akademik dan proyek pribadi.",
    technologies: ["Canva"],
  },
  {
    title: "Desain Teknik",
    role: "Desainer Mekanik",
    type: "other",
    description: "Membuat model 3D dan gambar teknik untuk perkuliahan dan proyek mekatronika.",
    technologies: ["SolidWorks", "AutoCAD"],
  },
  {
    title: "Pemrograman & Pengembangan Perangkat Lunak",
    role: "Pengembang",
    type: "other",
    description:
      "Membangun aplikasi mobile dan web menggunakan Flutter, Dart, TypeScript, React/Next.js, Supabase, dan Firebase. Mengintegrasikan AI API dan mengimplementasikan logika domain dengan pengujian otomatis.",
    technologies: [
      "Flutter",
      "Dart",
      "TypeScript",
      "Python",
      "Supabase",
      "Firebase",
      "Git",
      "GitHub",
      "VS Code",
      "OpenCode",
    ],
  },
];
