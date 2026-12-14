export type ProjectCategory = 'Semua' | 'Web App' | 'Tools & Sistem' | 'Data & Eksperimen';

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  desc: string;
  image: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  githubUrl: string;
  demoUrl?: string;
  featured?: boolean;
}

export interface MilestoneItem {
  year: string;
  title: string;
  desc: string;
  focus: string[];
}

export interface SkillItem {
  name: string;
  category: string;
  icon: 'code' | 'file-code' | 'layers' | 'database' | 'binary' | 'terminal' | 'palette' | 'globe';
}

export interface PrincipleItem {
  num: string;
  title: string;
  desc: string;
}

export interface FocusAreaItem {
  title: string;
  status: string;
  desc: string;
  tech: string[];
  icon: 'layout' | 'server' | 'compass' | 'cpu';
}

export const PROFILE = {
  fullName: 'Muhammad Yusuf Julian',
  shortName: 'Yusjul',
  role: 'Mahasiswa Sistem Informasi',
  headlineLead: 'Membangun produk web dari ide',
  headlineAccent: 'menjadi antarmuka nyata.',
  summary:
    'Mahasiswa Sistem Informasi yang berfokus pada pengembangan web modern, arsitektur data, dan desain antarmuka yang cepat, jelas, serta nyaman digunakan.',
  aboutExtended:
    'Tertarik pada eksplorasi antarmuka digital yang intuitif, arsitektur data yang efisien, serta penerapan teknologi yang berdampak langsung pada produktivitas sehari-hari.',
  startedYear: '2018',
  location: 'Indonesia',
  availability: 'Tersedia untuk kolaborasi & magang',
  email: 'muhammadyusufjulian@gmail.com',
  githubUrl: 'https://github.com/yusjul',
  githubLabel: 'github.com/yusjul',
  linkedinUrl: 'https://linkedin.com/in/yusjul',
  linkedinLabel: 'linkedin.com/in/yusjul',
  interests: ['Sistem Informasi', 'Web Development', 'Eksplorasi Data', 'UI/UX'],
} as const;

export const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'karya', label: 'Karya' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'kontak', label: 'Kontak' },
] as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Web App',
  'Tools & Sistem',
  'Data & Eksperimen',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-2',
    title: 'Laundry App',
    tag: 'Web Application',
    category: 'Web App',
    desc: 'Aplikasi pengelolaan alur kerja operasional dan pelacakan status pesanan laundry berbasis web.',
    problem:
      'Pencatatan manual pesanan laundry rawan kesalahan status pengerjaan dan penagihan.',
    solution:
      'Sistem pencatatan pesanan terpusat dengan dasbor status cucian yang mudah dipantau secara real-time.',
    result:
      'Mengurangi kekeliruan pencatatan dan mempermudah alur operasional harian.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Node.js'],
    image: '/thumbnails/laundry-app.png',
    githubUrl: 'https://github.com/yusjul/laundry-app',
    demoUrl: 'https://laundry-app-lemon.vercel.app',
    featured: true,
  },
  {
    id: 'project-3',
    title: 'ToolSuf',
    tag: 'Developer Tools',
    category: 'Tools & Sistem',
    desc: 'Kumpulan utilitas online praktis untuk manipulasi dokumen, konversi format, dan produktivitas harian.',
    problem:
      'Alat bantu online yang ada sering kali berat, dipenuhi iklan berlebih, atau kurang praktis.',
    solution:
      'Membangun modul utilitas mandiri yang ringan, modular, dan berjalan langsung di sisi klien.',
    result:
      'Perangkat utilitas cepat dengan waktu muat minimal tanpa ketergantungan server berat.',
    stack: ['TypeScript', 'JavaScript', 'Tailwind CSS'],
    image: '/thumbnails/toolsuf.png',
    githubUrl: 'https://github.com/yusjul/ToolSuf',
    demoUrl: 'https://tool-suf.vercel.app',
    featured: true,
  },
  {
    id: 'project-4',
    title: 'LabsYusJuL Futurestack',
    tag: 'Architecture Experiment',
    category: 'Web App',
    desc: 'Eksperimen arsitektur web modern menguji integrasi Next.js, TypeScript, dan optimasi performa tinggi.',
    problem:
      'Memastikan performa optimal dan modularitas kode pada aplikasi berbasis Next.js App Router.',
    solution:
      'Perancangan arsitektur modular dengan struktur layout terisolasi dan bundling optimal.',
    result:
      'Skor Lighthouse tinggi dengan waktu interaksi awal yang sangat responsif.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/thumbnails/futurestack.png',
    githubUrl: 'https://github.com/yusjul/LabsYusJuL-futurestack',
    demoUrl: 'https://labs-yus-ju-l-futurestack.vercel.app',
    featured: true,
  },
  {
    id: 'project-6',
    title: 'Portopolio',
    tag: 'Creative Web',
    category: 'Web App',
    desc: 'Website portofolio personal modern dengan sistem tema adaptif, tipografi editorial, dan interaksi halus.',
    problem:
      'Menyajikan identitas dan karya teknis secara profesional tanpa mengorbankan kecepatan muat halaman.',
    solution:
      'Arsitektur Next.js App Router dengan Tailwind CSS v4, Framer Motion terukur, dan dukungan mode terang/gelap.',
    result:
      'Tampilan bersih, responsif di seluruh perangkat, dan navigasi konten yang mudah dipindai.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    image: '/thumbnails/portopolio.png',
    githubUrl: 'https://github.com/yusjul/portopolio',
  },
  {
    id: 'project-1',
    title: 'Worlcup',
    tag: 'Data Analytics',
    category: 'Data & Eksperimen',
    desc: 'Platform pemantauan turnamen sepak bola dengan data jadwal, klasemen, dan statistik langsung.',
    problem:
      'Menampilkan data jadwal dan statistik turnamen secara real-time dengan latensi rendah.',
    solution:
      'Integrasi API data olahraga dengan mekanisme caching server-side yang efisien.',
    result:
      'Penyajian statistik pertandingan instan dan responsif di berbagai ukuran layar.',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'REST API'],
    image:
      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1000',
    githubUrl: 'https://github.com/yusjul/Worlcup',
  },
  {
    id: 'project-5',
    title: 'Suaraku Offline',
    tag: 'Audio Processing',
    category: 'Tools & Sistem',
    desc: 'Perekam dan visualisator gelombang suara berbasis web yang berjalan 100% luring demi privasi pengguna.',
    problem:
      'Banyak web audio tools mengirim rekaman suara ke cloud tanpa transparansi.',
    solution:
      'Memanfaatkan Web Audio API peramban untuk pemrosesan audio lokal tanpa koneksi eksternal.',
    result:
      'Privasi data suara terlindungi penuh tanpa latensi pengiriman jaringan.',
    stack: ['JavaScript', 'Web Audio API', 'HTML5', 'CSS3'],
    image:
      'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=1000',
    githubUrl: 'https://github.com/yusjul/suaraku-offline',
  },
  {
    id: 'project-7',
    title: 'Manis Diawal',
    tag: 'Interactive Web',
    category: 'Web App',
    desc: 'Eksplorasi web interaktif berbasis narasi cabang dengan transisi visual dan antarmuka tematik.',
    problem:
      'Membangun interaksi web naratif yang responsif terhadap setiap pilihan pengguna.',
    solution:
      'Implementasi finite state machine sederhana untuk mengelola alur percabangan cerita secara konsisten.',
    result:
      'Pengalaman interaktif yang dinamis dengan transisi visual yang halus.',
    stack: ['JavaScript', 'Framer Motion', 'HTML5', 'CSS3'],
    image:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1000',
    githubUrl: 'https://github.com/yusjul/Manis-diawal',
  },
  {
    id: 'project-8',
    title: 'AutoSort Downloads',
    tag: 'System Automation',
    category: 'Tools & Sistem',
    desc: 'Skrip otomatisasi sistem untuk mengorganisir berkas unduhan secara otomatis berdasarkan tipe file.',
    problem:
      'Folder unduhan yang menumpuk memperlambat pencarian dokumen dan memenuhi kapasitas penyimpanan.',
    solution:
      'Watcher direktori otomatis yang memilah dan memindahkan berkas ke folder kategori yang sesuai.',
    result:
      'Folder unduhan tetap rapi secara otomatis tanpa intervensi manual berkala.',
    stack: ['Python', 'OS Scripting', 'Automation'],
    image:
      'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=1000',
    githubUrl: 'https://github.com/yusjul/AutoSort-Downloads',
  },
  {
    id: 'project-9',
    title: 'Domino AI Analyzer',
    tag: 'Data & Probability',
    category: 'Data & Eksperimen',
    desc: 'Eksperimen komputasi probabilitas dan kalkulasi langkah taktis dalam simulasi permainan domino.',
    problem:
      'Memprediksi sebaran kartu sisa lawan secara statistik di setiap giliran putaran.',
    solution:
      'Algoritma probabilistik yang menghitung peluang kombinasi langkah optimal dari riwayat kartu keluar.',
    result:
      'Rekomendasi keputusan langkah berbasis analisis statistik secara terukur.',
    stack: ['Python', 'Statistical Analysis', 'Algorithm'],
    image:
      'https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?auto=format&fit=crop&q=80&w=1000',
    githubUrl: 'https://github.com/yusjul/Domino-AI-Anlyzer',
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    num: '01',
    title: 'Sederhana dan Fungsional',
    desc: 'Menghindari kompleksitas yang tidak perlu. Solusi terbaik biasanya adalah yang paling jelas, terukur, dan mudah dipahami.',
  },
  {
    num: '02',
    title: 'Struktur dan Keterbacaan',
    desc: 'Kode ditulis bukan hanya untuk dieksekusi mesin, melainkan agar mudah dibaca, dirawat, dan dikembangkan kembali oleh tim.',
  },
  {
    num: '03',
    title: 'Orientasi Pengguna',
    desc: 'Teknologi adalah sarana. Fokus utama selalu pada kejelasan alur, kecepatan respons, dan manfaat nyata bagi pengguna.',
  },
];

export const FOCUS_AREAS: FocusAreaItem[] = [
  {
    title: 'Frontend Engineering',
    status: 'Fokus Utama',
    desc: 'Membangun antarmuka web modern yang responsif, cepat diakses, dan nyaman digunakan dengan arsitektur komponen yang rapi.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    icon: 'layout',
  },
  {
    title: 'Backend & Integrasi Data',
    status: 'Pengembangan Aktif',
    desc: 'Merancang alur data, integrasi REST API, serta pengelolaan basis data relasional untuk kebutuhan fungsional aplikasi.',
    tech: ['Node.js', 'PHP', 'REST API', 'MySQL', 'PostgreSQL'],
    icon: 'server',
  },
  {
    title: 'Analisis Sistem Informasi',
    status: 'Akademik & Praktik',
    desc: 'Menganalisis kebutuhan pengguna, memetakan alur proses bisnis, dan merancang solusi digital yang efisien.',
    tech: ['Business Process', 'System Design', 'Figma', 'UML'],
    icon: 'compass',
  },
  {
    title: 'Otomasi & Eksplorasi Data',
    status: 'Eksplorasi',
    desc: 'Mengotomatisasi tugas rutin dengan skrip mandiri dan mengeksplorasi pemrosesan data untuk meningkatkan produktivitas.',
    tech: ['Python', 'Automation Scripting', 'Data Processing'],
    icon: 'cpu',
  },
];

export const SKILLS: SkillItem[] = [
  { name: 'TypeScript', category: 'Language', icon: 'code' },
  { name: 'JavaScript', category: 'Language', icon: 'file-code' },
  { name: 'React & Next.js', category: 'Frontend', icon: 'layers' },
  { name: 'Tailwind CSS', category: 'Styling', icon: 'palette' },
  { name: 'PHP & Node.js', category: 'Backend', icon: 'globe' },
  { name: 'Python', category: 'Data & Automation', icon: 'binary' },
  { name: 'SQL / Database', category: 'Data Storage', icon: 'database' },
  { name: 'REST API & Git', category: 'Workflow', icon: 'terminal' },
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: '2024 — Sekarang',
    title: 'Ekosistem Web Modern & Data',
    desc: 'Membangun aplikasi web berkinerja tinggi dengan teknologi terkini serta mengeksplorasi otomasi dan pengolahan data.',
    focus: ['React & Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    year: '2023',
    title: 'Sistem Informasi & Desain Antarmuka',
    desc: 'Fokus pada analisis kebutuhan pengguna, pemetaan alur proses bisnis, dan prototyping antarmuka yang konsisten.',
    focus: ['UI/UX Prototyping', 'Analisis Sistem', 'Figma'],
  },
  {
    year: '2022',
    title: 'Pengembangan Fullstack Dasar',
    desc: 'Mempelajari integrasi backend, perancangan database relasional, autentikasi, dan arsitektur aplikasi CRUD.',
    focus: ['PHP & MySQL', 'REST API', 'Database Design'],
  },
  {
    year: '2021',
    title: 'Fondasi Pemrograman',
    desc: 'Memulai perjalanan teknis dengan logika pemrograman, algoritma dasar, dan pengembangan halaman web statis.',
    focus: ['HTML & CSS', 'JavaScript', 'Algoritma Dasar'],
  },
];
