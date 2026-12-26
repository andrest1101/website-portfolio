import type { Locale } from "@/i18n/routing";

import { driveDownloadUrl } from "@content/links";

/**
 * Design collection shown in the homepage teaser and the /design gallery.
 *
 * Files live under `public/images/design/<category>/`. CAD works and posters
 * are published as single images without invented titles, dates, or
 * descriptions. Figma works are project albums: each one carries its own
 * metadata (sourced from the owner's README files) and a set of static UI
 * screens exported from Figma. Nothing here claims a working app or an
 * interactive prototype.
 *
 * Every work links to the owner-supplied source: a Google Drive file for the
 * image works and the Figma design file for each album.
 */
export type DesignCategory = "solidworks" | "autocad" | "figma" | "poster";

type LocalizedText = { readonly en: string; readonly id: string };

export type DesignImage = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
};

export type ImageDesignWork = DesignImage & {
  readonly kind: "image";
  readonly id: string;
  readonly category: "solidworks" | "autocad" | "poster";
  /** Real title printed on the work (currently only posters). Used for alt text. */
  readonly title?: string;
  /** Owner-supplied Google Drive file that the visitor can download from. */
  readonly downloadUrl: string;
};

export type FigmaScreen = DesignImage & {
  readonly label: string;
};

export type FigmaProjectWork = {
  readonly kind: "figma";
  readonly id: string;
  readonly category: "figma";
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly description: string;
  readonly responsibility: string;
  readonly learning: string;
  readonly year: string;
  readonly role: string;
  readonly team: string;
  readonly tools: string;
  /** Owner-supplied Figma design file for this album. */
  readonly figmaUrl: string;
  readonly cover: DesignImage;
  readonly screens: readonly FigmaScreen[];
};

export type DesignWork = ImageDesignWork | FigmaProjectWork;

/**
 * Category display order. The gallery only shows filters for categories that
 * currently have at least one work, so empty planned categories stay hidden.
 */
export const designCategories: readonly DesignCategory[] = [
  "solidworks",
  "autocad",
  "figma",
  "poster",
];

type ImageWorkSource = DesignImage & {
  readonly category: ImageDesignWork["category"];
  readonly title?: LocalizedText;
  readonly downloadUrl: string;
};

type FigmaScreenSource = DesignImage & {
  readonly label: LocalizedText;
};

type FigmaProjectSource = {
  readonly slug: string;
  readonly title: string;
  readonly summary: LocalizedText;
  readonly description: LocalizedText;
  readonly responsibility: LocalizedText;
  readonly learning: LocalizedText;
  readonly year: LocalizedText;
  readonly role: LocalizedText;
  readonly team: LocalizedText;
  readonly tools: string;
  readonly figmaUrl: string;
  /** Index into `screens` of the screen used as the gallery card cover. */
  readonly coverIndex: number;
  readonly screens: readonly FigmaScreenSource[];
};

// Links follow the owner's README files in gallery order. The SOLIDWORKS
// link file lists 14 Drive files for 13 images: `11` and `12` repeat the
// same file id as supplied, and `14` has no matching image yet.
const imageWorkSources: readonly ImageWorkSource[] = [
  {
    src: "/images/design/solidworks/design_1.png",
    width: 1365,
    height: 747,
    category: "solidworks",
    // README 01
    downloadUrl: driveDownloadUrl("1Dq7APLOBetkPb8CHc6Ihh7z7hef7x8US"),
  },
  {
    src: "/images/design/solidworks/design_2.png",
    width: 651,
    height: 741,
    category: "solidworks",
    // README 02
    downloadUrl: driveDownloadUrl("1i203FJapAoO9HY2sXb4yahRQxthAAoy3"),
  },
  {
    src: "/images/design/solidworks/design_3.png",
    width: 1056,
    height: 737,
    category: "solidworks",
    // README 03
    downloadUrl: driveDownloadUrl("1V-ygqUYRq2dYBPwdI5XKXDQYnngnD1c_"),
  },
  {
    src: "/images/design/solidworks/design_4.png",
    width: 720,
    height: 773,
    category: "solidworks",
    // README 04
    downloadUrl: driveDownloadUrl("1NBBV1GgKEw1OG6Vxfl-esvDg6DxMbwPV"),
  },
  {
    src: "/images/design/solidworks/design_5.png",
    width: 1045,
    height: 610,
    category: "solidworks",
    // README 05
    downloadUrl: driveDownloadUrl("1GoAPaPj-EjwyZLCZpQvlk_4-Z86uHgUj"),
  },
  {
    src: "/images/design/solidworks/design_6.png",
    width: 1068,
    height: 712,
    category: "solidworks",
    // README 06
    downloadUrl: driveDownloadUrl("1cDbX00h_CUpHUqwMT3HNycYBLL921WDd"),
  },
  {
    src: "/images/design/solidworks/design_7.png",
    width: 737,
    height: 766,
    category: "solidworks",
    // README 07
    downloadUrl: driveDownloadUrl("17w2G2RzUOsUlJYiWE63PGjMh0AtJjhdr"),
  },
  {
    src: "/images/design/solidworks/design_8A.png",
    width: 1152,
    height: 772,
    category: "solidworks",
    // README 08
    downloadUrl: driveDownloadUrl("1hZ1nCQCSqixwuT9_4qAFt2XPt9fVE1L3"),
  },
  {
    src: "/images/design/solidworks/design_8B.png",
    width: 911,
    height: 793,
    category: "solidworks",
    // README 09
    downloadUrl: driveDownloadUrl("1_t69X--95Tdkw8f6GfK-fxuCfFPM2YQ_"),
  },
  {
    src: "/images/design/solidworks/design_8C.png",
    width: 807,
    height: 690,
    category: "solidworks",
    // README 10
    downloadUrl: driveDownloadUrl("17788R08zOUT4-SJ5zRlO_k57aXU-jrMD"),
  },
  {
    src: "/images/design/solidworks/design_8D.png",
    width: 868,
    height: 832,
    category: "solidworks",
    // README 11
    downloadUrl: driveDownloadUrl("1ad3ck-S02hzb0dA28lwtCg8-oaScd6Ea"),
  },
  {
    src: "/images/design/solidworks/design_8E.png",
    width: 997,
    height: 592,
    category: "solidworks",
    // README 12
    downloadUrl: driveDownloadUrl("1ad3ck-S02hzb0dA28lwtCg8-oaScd6Ea"),
  },
  {
    src: "/images/design/solidworks/assembly_8A_to_8E.png",
    width: 1085,
    height: 802,
    category: "solidworks",
    // README 13
    downloadUrl: driveDownloadUrl("1bz6K4NLVryS1nglUNLY5_E0lSaeEIK2q"),
  },
  {
    src: "/images/design/autocad/design_1.png",
    width: 1058,
    height: 702,
    category: "autocad",
    // README 01
    downloadUrl: driveDownloadUrl("1C9uwAjzDTq3_I4yhnP28MPc7rsYPStf0"),
  },
  {
    src: "/images/design/autocad/design_2.png",
    width: 691,
    height: 682,
    category: "autocad",
    // README 02
    downloadUrl: driveDownloadUrl("1mxzhIKA3UeZ4B_xvEUygBzuz0G0eph9-"),
  },
  {
    src: "/images/design/autocad/design_3.png",
    width: 596,
    height: 686,
    category: "autocad",
    // README 03
    downloadUrl: driveDownloadUrl("13CgKyD-1rAnbp8RycUuvKqF2jytQrdDp"),
  },
  {
    src: "/images/design/autocad/design_4.png",
    width: 877,
    height: 666,
    category: "autocad",
    // README 04
    downloadUrl: driveDownloadUrl("1AGSdpbFfSUPhFI96KpeH71zRPQ80cRez"),
  },
  {
    src: "/images/design/autocad/design_5.png",
    width: 701,
    height: 692,
    category: "autocad",
    // README 05
    downloadUrl: driveDownloadUrl("1Gu5u-MaYBHfWLu0MmzgBkEX5P_83IdIh"),
  },
  {
    src: "/images/design/autocad/design_6.png",
    width: 958,
    height: 671,
    category: "autocad",
    // README 06
    downloadUrl: driveDownloadUrl("105URdcmcMdGyRSQtXG7pGbLMIU_oFapd"),
  },
  {
    src: "/images/design/autocad/design_7.png",
    width: 836,
    height: 700,
    category: "autocad",
    // README 07
    downloadUrl: driveDownloadUrl("1Tz0fBwv2keeKFDxFt3OuHkjurtysB_dr"),
  },
  {
    src: "/images/design/autocad/design_8.png",
    width: 897,
    height: 701,
    category: "autocad",
    // README 08
    downloadUrl: driveDownloadUrl("1_M82Y6teU04mOOCthURj8zItxaCapz1k"),
  },
  {
    src: "/images/design/poster/stop-distraksi-handphone.webp",
    width: 2000,
    height: 2828,
    category: "poster",
    // README 01
    downloadUrl: driveDownloadUrl("1zJiVR6e60eBDl2TO4XjBOADDYe72SyKC"),
    title: {
      en: "Stop Distraksi Handphone",
      id: "Stop Distraksi Handphone",
    },
  },
  {
    src: "/images/design/poster/cartesian-mesin-kendali.webp",
    width: 2000,
    height: 2828,
    category: "poster",
    // README 02
    downloadUrl: driveDownloadUrl("1nTLVFy8wJ1KhgJ9Zou1g0tUpvOiMoPtd"),
    title: {
      en: "Cartesian: Mesin Kendali Konvensional Manual-Automatic System",
      id: "Cartesian: Mesin Kendali Konvensional Manual-Automatic System",
    },
  },
];

const figmaProjectSources: readonly FigmaProjectSource[] = [
  {
    slug: "habify",
    title: "Habify",
    summary: {
      en: "A mobile habit-building concept for college students, exploring sleep tracking, meal logging, and in-app learning.",
      id: "Konsep aplikasi pembentuk kebiasaan untuk mahasiswa, menjelajahi pelacakan tidur, catatan makan, dan pembelajaran dalam aplikasi.",
    },
    description: {
      en: "Habify is a self-initiated mobile app concept that explores how college students could build healthier daily routines. The UI covers onboarding, account setup, a daily dashboard, progress tracking, a sleep tracker, a nutrition log, and an academy section with short reads.",
      id: "Habify adalah konsep aplikasi mobile yang saya rancang sendiri untuk menjelajahi bagaimana mahasiswa dapat membangun rutinitas harian yang lebih sehat. UI-nya mencakup onboarding, pembuatan akun, dasbor harian, pelacakan progres, pelacak tidur, catatan nutrisi, dan bagian akademi dengan bacaan singkat.",
    },
    responsibility: {
      en: "Individual project. I handled the design process from idea to UI.",
      id: "Proyek individu. Saya menangani proses desain dari ide hingga UI.",
    },
    learning: {
      en: "I learned to design habit-building experiences that educate, not just remind.",
      id: "Saya belajar merancang pengalaman pembentuk kebiasaan yang mengedukasi, bukan sekadar mengingatkan.",
    },
    year: { en: "June 2026", id: "Juni 2026" },
    role: { en: "User Interface Designer", id: "Desainer UI" },
    team: { en: "Individual project", id: "Proyek individu" },
    tools: "Figma",
    figmaUrl:
      "https://www.figma.com/design/0RxTSHlumGARqDG6VWHPKM/Habify?node-id=2002-14&t=8sObPCtrC4p7eV3A-1",
    // 06-home.png: the daily dashboard is the most representative cover.
    coverIndex: 5,
    screens: [
      {
        src: "/images/design/figma/habify-app/01-onboarding.png",
        width: 512,
        height: 1110,
        label: { en: "Onboarding", id: "Pengenalan" },
      },
      {
        src: "/images/design/figma/habify-app/02-sign-up.png",
        width: 1179,
        height: 2556,
        label: { en: "Sign up", id: "Daftar akun" },
      },
      {
        src: "/images/design/figma/habify-app/03-login.png",
        width: 1572,
        height: 3408,
        label: { en: "Log in", id: "Masuk" },
      },
      {
        src: "/images/design/figma/habify-app/04-goal-question.png",
        width: 1179,
        height: 2556,
        label: { en: "Goal question", id: "Pertanyaan tujuan" },
      },
      {
        src: "/images/design/figma/habify-app/05-gender-question.png",
        width: 1179,
        height: 2556,
        label: { en: "Gender question", id: "Pertanyaan jenis kelamin" },
      },
      {
        src: "/images/design/figma/habify-app/06-home.png",
        width: 1179,
        height: 2556,
        label: { en: "Home dashboard", id: "Dasbor beranda" },
      },
      {
        src: "/images/design/figma/habify-app/07-progress.png",
        width: 1179,
        height: 2556,
        label: { en: "Progress", id: "Progres" },
      },
      {
        src: "/images/design/figma/habify-app/08-sleep-tracker.png",
        width: 1572,
        height: 3408,
        label: { en: "Sleep tracker", id: "Pelacak tidur" },
      },
      {
        src: "/images/design/figma/habify-app/09-nutrition-log.png",
        width: 1179,
        height: 2556,
        label: { en: "Nutrition log", id: "Catatan nutrisi" },
      },
      {
        src: "/images/design/figma/habify-app/10-academy.png",
        width: 786,
        height: 1704,
        label: { en: "Academy", id: "Akademi" },
      },
      {
        src: "/images/design/figma/habify-app/11-academy-article.png",
        width: 1179,
        height: 2556,
        label: { en: "Academy article", id: "Artikel akademi" },
      },
      {
        src: "/images/design/figma/habify-app/12-profile.png",
        width: 1572,
        height: 3408,
        label: { en: "Profile", id: "Profil" },
      },
    ],
  },
  {
    slug: "laporaja",
    title: "LaporAja",
    summary: {
      en: "A mobile app concept for reporting public infrastructure issues, from report forms and priority tracking to civic learning.",
      id: "Konsep aplikasi mobile untuk melaporkan masalah infrastruktur publik, mulai dari formulir laporan dan pelacakan prioritas hingga edukasi lingkungan.",
    },
    description: {
      en: "LaporAja is a self-initiated mobile app concept aimed at making public infrastructure reporting easier and faster to understand. The UI covers onboarding, login, a home feed, a report form, report history, a priority report detail, an education section with articles and a quiz, and an account page.",
      id: "LaporAja adalah konsep aplikasi mobile yang saya rancang sendiri untuk membuat pelaporan infrastruktur publik lebih mudah dan cepat dipahami. UI-nya mencakup onboarding, login, beranda, formulir laporan, riwayat laporan, detail laporan prioritas, bagian edukasi dengan artikel dan kuis, serta halaman akun.",
    },
    responsibility: {
      en: "Individual project. I handled the design process from idea to UI.",
      id: "Proyek individu. Saya menangani proses desain dari ide hingga UI.",
    },
    learning: {
      en: "I learned to design a UI for reporting public issues in a fast and simple way.",
      id: "Saya belajar merancang UI untuk pelaporan masalah publik dengan cara yang cepat dan sederhana.",
    },
    year: { en: "June 2025", id: "Juni 2025" },
    role: { en: "User Interface Designer", id: "Desainer UI" },
    team: { en: "Individual project", id: "Proyek individu" },
    tools: "Figma",
    figmaUrl:
      "https://www.figma.com/design/tC0zYMkPeozZdxPW4bllb4/Portfolio-3---Lapor-Aja-?t=8sObPCtrC4p7eV3A-1",
    // 04-home.png: the home feed introduces the reporting and education flows.
    coverIndex: 3,
    screens: [
      {
        src: "/images/design/figma/laporaja-app/01-onboarding-community.png",
        width: 880,
        height: 1912,
        label: { en: "Onboarding: community", id: "Pengenalan: komunitas" },
      },
      {
        src: "/images/design/figma/laporaja-app/02-onboarding-report.png",
        width: 880,
        height: 1912,
        label: { en: "Onboarding: reporting", id: "Pengenalan: pelaporan" },
      },
      {
        src: "/images/design/figma/laporaja-app/03-login.png",
        width: 880,
        height: 1912,
        label: { en: "Login", id: "Login" },
      },
      {
        src: "/images/design/figma/laporaja-app/04-home.png",
        width: 1760,
        height: 3824,
        label: { en: "Home", id: "Beranda" },
      },
      {
        src: "/images/design/figma/laporaja-app/05-create-report.png",
        width: 1760,
        height: 3824,
        label: { en: "Create report form", id: "Formulir buat laporan" },
      },
      {
        src: "/images/design/figma/laporaja-app/06-report-history.png",
        width: 1760,
        height: 3824,
        label: { en: "Report history", id: "Riwayat laporan" },
      },
      {
        src: "/images/design/figma/laporaja-app/07-priority-report.png",
        width: 1760,
        height: 3824,
        label: { en: "Priority report detail", id: "Detail laporan prioritas" },
      },
      {
        src: "/images/design/figma/laporaja-app/08-education.png",
        width: 880,
        height: 1912,
        label: { en: "Education", id: "Edukasi" },
      },
      {
        src: "/images/design/figma/laporaja-app/09-education-hub.png",
        width: 880,
        height: 1912,
        label: { en: "Quiz and explore hub", id: "Pusat kuis dan eksplorasi" },
      },
      {
        src: "/images/design/figma/laporaja-app/10-article-renewable-energy.png",
        width: 1320,
        height: 2868,
        label: { en: "Renewable energy article", id: "Artikel energi terbarukan" },
      },
      {
        src: "/images/design/figma/laporaja-app/11-quiz.png",
        width: 880,
        height: 1912,
        label: { en: "Quiz question", id: "Soal kuis" },
      },
      {
        src: "/images/design/figma/laporaja-app/12-account.png",
        width: 1760,
        height: 3824,
        label: { en: "Account", id: "Akun" },
      },
    ],
  },
  {
    slug: "puskeshat",
    title: "Puskeshat",
    summary: {
      en: "A mobile health service concept that explores simpler Puskesmas registration, queue tracking, visit history, and health information.",
      id: "Konsep layanan kesehatan mobile yang menjelajahi pendaftaran Puskesmas yang lebih sederhana, pelacakan antrean, riwayat kunjungan, dan informasi kesehatan.",
    },
    description: {
      en: "Puskeshat is a self-initiated mobile app concept that explores a clearer registration flow for Puskesmas, from choosing a polyclinic and schedule to receiving a QR ticket and checking queue status. The UI also includes a home screen with nearby facilities, visit history, health news, notifications, and profile editing.",
      id: "Puskeshat adalah konsep aplikasi mobile yang saya rancang sendiri untuk menjelajahi alur pendaftaran Puskesmas yang lebih jelas, mulai dari memilih poli dan jadwal hingga mendapatkan tiket QR dan memeriksa status antrean. UI-nya juga mencakup beranda dengan fasilitas terdekat, riwayat kunjungan, berita kesehatan, notifikasi, dan pengeditan profil.",
    },
    responsibility: {
      en: "Individual project. I designed everything from the idea and flow to the UI.",
      id: "Proyek individu. Saya merancang semuanya, dari ide dan alur hingga UI.",
    },
    learning: {
      en: "I learned how to shape a simple, easy-to-follow application flow for everyone.",
      id: "Saya belajar membentuk alur aplikasi yang sederhana dan mudah diikuti untuk semua orang.",
    },
    year: { en: "May 2025", id: "Mei 2025" },
    role: { en: "User Interface Designer", id: "Desainer UI" },
    team: { en: "Individual project", id: "Proyek individu" },
    tools: "Figma",
    figmaUrl:
      "https://www.figma.com/design/BgUsITJLv76sDBp5GJrOMv/Portfolio-1--Puskesmas-Online-?node-id=0-1&t=8sObPCtrC4p7eV3A-1",
    // 03-home.png: the home screen introduces the service and registration shortcuts.
    coverIndex: 2,
    screens: [
      {
        src: "/images/design/figma/puskeshat-app/01-login.png",
        width: 1760,
        height: 3824,
        label: { en: "Log in", id: "Masuk" },
      },
      {
        src: "/images/design/figma/puskeshat-app/02-sign-up.png",
        width: 1760,
        height: 3824,
        label: { en: "Sign up", id: "Daftar akun" },
      },
      {
        src: "/images/design/figma/puskeshat-app/03-home.png",
        width: 1760,
        height: 3824,
        label: { en: "Home", id: "Beranda" },
      },
      {
        src: "/images/design/figma/puskeshat-app/04-registration-terms.png",
        width: 440,
        height: 956,
        label: { en: "Registration terms and flow", id: "Syarat dan alur pendaftaran" },
      },
      {
        src: "/images/design/figma/puskeshat-app/05-registration-form.png",
        width: 440,
        height: 956,
        label: { en: "Registration form", id: "Formulir pendaftaran" },
      },
      {
        src: "/images/design/figma/puskeshat-app/06-registration-ticket.png",
        width: 440,
        height: 956,
        label: { en: "QR registration ticket", id: "Tiket pendaftaran QR" },
      },
      {
        src: "/images/design/figma/puskeshat-app/07-queue-status.png",
        width: 1760,
        height: 3824,
        label: { en: "Queue status", id: "Status antrean" },
      },
      {
        src: "/images/design/figma/puskeshat-app/08-visit-history.png",
        width: 440,
        height: 956,
        label: { en: "Visit history", id: "Riwayat kunjungan" },
      },
      {
        src: "/images/design/figma/puskeshat-app/09-health-news.png",
        width: 440,
        height: 956,
        label: { en: "Health news", id: "Berita kesehatan" },
      },
      {
        src: "/images/design/figma/puskeshat-app/10-notifications.png",
        width: 1760,
        height: 3824,
        label: { en: "Notifications", id: "Notifikasi" },
      },
      {
        src: "/images/design/figma/puskeshat-app/11-profile.png",
        width: 1760,
        height: 3824,
        label: { en: "Profile", id: "Profil" },
      },
      {
        src: "/images/design/figma/puskeshat-app/12-edit-profile.png",
        width: 1760,
        height: 3824,
        label: { en: "Edit profile", id: "Edit profil" },
      },
    ],
  },
  {
    slug: "rupchain",
    title: "Rupchain",
    summary: {
      en: "A crypto exchange app concept that explores clear, beginner-friendly buying, wallet, and market flows.",
      id: "Konsep aplikasi bursa kripto yang menjelajahi alur pembelian, dompet, dan pasar yang jelas dan ramah pemula.",
    },
    description: {
      en: "Rupchain is a self-initiated crypto app concept that explores how digital asset investing could feel clearer and less intimidating for beginners. The UI covers login and PIN entry, a home dashboard, a market list, a Bitcoin detail and purchase flow, a wallet, transaction history, sorting and category filters, and news.",
      id: "Rupchain adalah konsep aplikasi kripto yang saya rancang sendiri untuk menjelajahi bagaimana investasi aset digital dapat terasa lebih jelas dan tidak menakutkan bagi pemula. UI-nya mencakup login dan PIN, dasbor beranda, daftar pasar, detail dan alur pembelian Bitcoin, dompet, riwayat transaksi, pengurutan dan filter kategori, serta berita.",
    },
    responsibility: {
      en: "Individual project. I handled the design process from idea to UI.",
      id: "Proyek individu. Saya menangani proses desain dari ide hingga UI.",
    },
    learning: {
      en: "I learned how to turn complex crypto flows into designs that feel clear, safe, and beginner-friendly.",
      id: "Saya belajar mengubah alur kripto yang kompleks menjadi desain yang terasa jelas, aman, dan ramah pemula.",
    },
    year: { en: "May 2025", id: "Mei 2025" },
    role: { en: "User Interface Designer", id: "Desainer UI" },
    team: { en: "Individual project", id: "Proyek individu" },
    tools: "Figma",
    figmaUrl:
      "https://www.figma.com/design/xSTumAniL51vASvDdOuJC4/Portfolio-2--crypto-exchange-?node-id=0-1&t=8sObPCtrC4p7eV3A-1",
    // 03-home.png: the dashboard shows the balance, quick actions, and top coins.
    coverIndex: 2,
    screens: [
      {
        src: "/images/design/figma/rupchain-app/01-login.png",
        width: 880,
        height: 1912,
        label: { en: "Log in", id: "Masuk" },
      },
      {
        src: "/images/design/figma/rupchain-app/02-pin.png",
        width: 1760,
        height: 3824,
        label: { en: "PIN entry", id: "Masukkan PIN" },
      },
      {
        src: "/images/design/figma/rupchain-app/03-home.png",
        width: 1760,
        height: 3824,
        label: { en: "Home dashboard", id: "Dasbor beranda" },
      },
      {
        src: "/images/design/figma/rupchain-app/04-markets.png",
        width: 1760,
        height: 3824,
        label: { en: "Market list", id: "Daftar pasar" },
      },
      {
        src: "/images/design/figma/rupchain-app/05-buy-bitcoin.png",
        width: 880,
        height: 1912,
        label: { en: "Bitcoin detail", id: "Detail Bitcoin" },
      },
      {
        src: "/images/design/figma/rupchain-app/06-buy-amount.png",
        width: 1760,
        height: 3824,
        label: { en: "Buy amount", id: "Nominal beli" },
      },
      {
        src: "/images/design/figma/rupchain-app/07-buy-confirmation.png",
        width: 1760,
        height: 3824,
        label: { en: "Purchase confirmation", id: "Konfirmasi pembelian" },
      },
      {
        src: "/images/design/figma/rupchain-app/08-wallet.png",
        width: 1760,
        height: 3824,
        label: { en: "Wallet", id: "Dompet" },
      },
      {
        src: "/images/design/figma/rupchain-app/09-history.png",
        width: 1760,
        height: 3824,
        label: { en: "Transaction history", id: "Riwayat transaksi" },
      },
      {
        src: "/images/design/figma/rupchain-app/10-sort-sheet.png",
        width: 1760,
        height: 3824,
        label: { en: "Sort options", id: "Opsi urutan" },
      },
      {
        src: "/images/design/figma/rupchain-app/11-filter-category.png",
        width: 1760,
        height: 3824,
        label: { en: "Category filter", id: "Filter kategori" },
      },
      {
        src: "/images/design/figma/rupchain-app/12-news.png",
        width: 880,
        height: 1912,
        label: { en: "News", id: "Berita" },
      },
    ],
  },
];

function resolveText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

function resolveImageWork(source: ImageWorkSource, locale: Locale): ImageDesignWork {
  return {
    kind: "image",
    id: source.src,
    src: source.src,
    width: source.width,
    height: source.height,
    category: source.category,
    downloadUrl: source.downloadUrl,
    ...(source.title ? { title: resolveText(source.title, locale) } : {}),
  };
}

function resolveFigmaProject(source: FigmaProjectSource, locale: Locale): FigmaProjectWork {
  const coverScreen = source.screens[source.coverIndex] ?? source.screens[0];

  if (!coverScreen) {
    throw new Error(`Figma project "${source.slug}" has no screens.`);
  }

  return {
    kind: "figma",
    id: `figma-${source.slug}`,
    category: "figma",
    slug: source.slug,
    title: source.title,
    summary: resolveText(source.summary, locale),
    description: resolveText(source.description, locale),
    responsibility: resolveText(source.responsibility, locale),
    learning: resolveText(source.learning, locale),
    year: resolveText(source.year, locale),
    role: resolveText(source.role, locale),
    team: resolveText(source.team, locale),
    tools: source.tools,
    figmaUrl: source.figmaUrl,
    cover: {
      src: coverScreen.src,
      width: coverScreen.width,
      height: coverScreen.height,
    },
    screens: source.screens.map((screen) => ({
      src: screen.src,
      width: screen.width,
      height: screen.height,
      label: resolveText(screen.label, locale),
    })),
  };
}

/**
 * Returns the full gallery in category order: SOLIDWORKS, AutoCAD, Figma
 * project albums, then posters. Figma projects count as one work each while
 * keeping all of their screens inside the album viewer.
 */
export function getDesignWorks(locale: Locale): DesignWork[] {
  const images = imageWorkSources.map((source) => resolveImageWork(source, locale));
  const figmaProjects = figmaProjectSources.map((source) => resolveFigmaProject(source, locale));

  return designCategories.flatMap<DesignWork>((category) =>
    category === "figma" ? figmaProjects : images.filter((work) => work.category === category),
  );
}

/**
 * Representative picks for the homepage teaser, in display order: one
 * SOLIDWORKS model, one AutoCAD drawing, one Figma project, and one poster.
 */
const featuredIds = [
  "/images/design/solidworks/assembly_8A_to_8E.png",
  "/images/design/autocad/design_1.png",
  "figma-habify",
  "/images/design/poster/stop-distraksi-handphone.webp",
] as const;

export function getFeaturedDesignWorks(locale: Locale): DesignWork[] {
  const works = getDesignWorks(locale);

  return featuredIds.flatMap((id) => {
    const work = works.find((item) => item.id === id);
    return work ? [work] : [];
  });
}
