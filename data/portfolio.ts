export type ProjectCategory =
  | 'Semua'
  | 'Sistem & POS'
  | 'Hospitality & Web'
  | 'Produktivitas & AI'
  | 'Media & Kreatif';

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  desc: string;
  architecture: string;
  image: string;
  stack: string[];
  features: string[];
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
    'Mahasiswa Sistem Informasi yang berfokus pada pengembangan web modern, sistem informasi bisnis, otomasi, dan desain antarmuka yang cepat serta fungsional.',
  aboutExtended:
    'Tertarik pada eksplorasi antarmuka digital yang intuitif, arsitektur data yang efisien, serta penerapan teknologi yang berdampak langsung pada operasional dan produktivitas nyata.',
  startedYear: '2018',
  location: 'Indonesia',
  availability: 'Tersedia untuk kolaborasi & magang',
  email: 'muhammadyusufjulian@gmail.com',
  githubUrl: 'https://github.com/yusjul',
  githubLabel: 'github.com/yusjul',
  linkedinUrl: 'https://linkedin.com/in/yusjul',
  linkedinLabel: 'linkedin.com/in/yusjul',
  interests: ['Sistem Informasi', 'Web Development', 'Otomasi & Data', 'UI/UX'],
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
  'Sistem & POS',
  'Hospitality & Web',
  'Produktivitas & AI',
  'Media & Kreatif',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'undangka-studio',
    title: 'Undangka Studio',
    tag: 'SaaS & Visual CMS',
    category: 'Hospitality & Web',
    desc: 'Platform katalog undangan digital terima beres lengkap dengan CMS visual tanpa kode, 8 tema adat & modern, serta generator tautan tamu otomatis.',
    architecture: 'Astro 5 Static + Vercel Serverless Functions + Edge Caching',
    image: '/thumbnails/undangka.webp',
    stack: ['Astro 5', 'Tailwind CSS v4', 'JavaScript', 'Vercel Serverless API', 'GitHub Content API'],
    features: [
      '8 tema undangan digital eksklusif (Adat Bugis, Jawa, Modern Luxury, dan Bugis Obsidian) dengan dukungan cover video',
      'Panel Admin CMS visual untuk kelola data klien, acara dinamis, galeri foto/video, dan unggah audio MP3 hingga 10 MB',
      'Pengaturan waktu mulai musik (mm:ss) dengan pratinjau langsung, RSVP & buku tamu real-time, serta e-amplop & kirim hadiah',
      'Generator daftar nama tamu otomatis dengan penyimpanan lokal serta optimasi zero-flash hydration & Edge Caching',
    ],
  },
  {
    id: 'nuggetstock-fefo',
    title: 'NuggetStock — POS & Inventaris FEFO',
    tag: 'Inventory & POS System',
    category: 'Sistem & POS',
    desc: 'Sistem informasi penjualan kasir dan pengendalian stok nugget berbasis batch dengan penerapan algoritma First Expired, First Out (FEFO).',
    architecture: 'PHP 8 Native (MVC) + MySQL InnoDB ACID Transaction',
    image: '/thumbnails/nuggetstock.webp',
    stack: ['PHP 8 (MVC)', 'MySQL InnoDB', 'Bootstrap 5.3', 'JavaScript ES6', 'PhpSpreadsheet', 'SimpleXLSXGen'],
    features: [
      'Algoritma FEFO otomatis yang memotong stok dari batch dengan tanggal kedaluwarsa terdekat serta alokasi multi-batch (Split Batch)',
      'Pencegahan overselling & race condition menggunakan Pessimistic Locking (SELECT ... FOR UPDATE) dalam transaksi ACID',
      'Isolasi otomatis batch kedaluwarsa, fitur pembatalan transaksi aman (Void) dengan rollback stok ke batch asal, dan riwayat audit',
      'Terminal POS kasir cepat dengan diskon real-time, ekspor laporan Excel, RBAC (Admin & Kasir), serta dual theme Dark/Light responsif',
    ],
  },
  {
    id: 'aerotel-banquet',
    title: 'Aerotel Smile — Banquet & Digital Signage',
    tag: 'Hotel Digital Signage',
    category: 'Hospitality & Web',
    desc: 'Sistem jadwal acara banquet, display promosi hotel, dan layar TV Lobby digital signage real-time untuk Aerotel Smile Makassar.',
    architecture: 'PHP 8.2 Native + Dual Storage (MySQL PDO & JSON Cache)',
    image: '/thumbnails/aerotel-banquet.webp',
    stack: ['PHP 8.2', 'MySQL (PDO)', 'Flat-File JSON', 'Pure CSS', 'Vanilla JavaScript', 'HMAC SHA-256'],
    features: [
      'Layar TV Lobby Banquet & Promo 1080p/4K dengan jam real-time WITA, rolling pagination otomatis, dan running text informasi',
      'Dual storage MySQL + cache JSON berkecepatan tinggi agar polling layar TV instan tanpa jeda dan tetap aktif saat database maintenance',
      '6 koleksi tema tampilan hotel (Midnight Navy, Royal Burgundy, Obsidian Gold, Ivory Prestige, Emerald Heritage, Bronze Amber)',
      'Autentikasi permanen cookie bertanda tangan HMAC SHA-256, panel admin terintegrasi, dan kompatibilitas Android TV / WebView lawas',
    ],
  },
  {
    id: 'dnd-manajemen',
    title: 'CV. DND Manajemen — Landing Page & CMS',
    tag: 'Corporate Web & CMS',
    category: 'Hospitality & Web',
    desc: 'Website profil perusahaan dan sistem manajemen konten editorial untuk layanan Event Organizer, Tour & Travel, serta Car Rental di Makassar.',
    architecture: 'PHP Native (MVC) + MySQL + Live Auto-Sync',
    image: '/thumbnails/dndmanajemen.webp',
    stack: ['PHP Native (MVC)', 'MySQL', 'HTML5', 'Custom CSS Motion', 'Vanilla JavaScript'],
    features: [
      'Hero banner foto & video dinamis dengan durasi otomatis mengikuti panjang video serta transisi halus',
      'Katalog armada rental mobil dengan filter tipe (MPV, SUV, Minibus, VIP), tarif harian, status ketersediaan 1-klik, dan booking WhatsApp',
      'Panel Admin CMS menyeluruh untuk sunting teks, unggah media massal, pemilih visual 100 ikon layanan, dan portofolio terhubung',
      'Live Auto-Sync antara perubahan CMS dan halaman publik serta formulir konsultasi email HTML yang tersimpan di dashboard',
    ],
  },
  {
    id: 'gudangkita-wms',
    title: 'GudangKita — Enterprise WMS',
    tag: 'Warehouse Management',
    category: 'Sistem & POS',
    desc: 'Aplikasi manajemen pergudangan terpadu untuk pemantauan SKU aktif, valuasi inventaris, mutasi barang masuk/keluar, dan relasi pemasok.',
    architecture: 'Modular SPA Frontend + REST JSON API (PHP) + MD3 Tokens',
    image: '/thumbnails/gudangkita-wms.webp',
    stack: ['JavaScript Modular', 'Tailwind CSS', 'Material Design 3', 'PHP JSON API', 'HTML5', 'CSS3'],
    features: [
      'Dasbor operasional real-time: total SKU aktif, nilai inventaris, grafik pergerakan barang 7 hari, dan peringatan stok menipis',
      'Modul transaksi Barang Masuk (PO/Surat Jalan), Barang Keluar, Ringkasan Stok, dan Riwayat Pergerakan terstruktur',
      'Manajemen master Produk, Pemasok, Laporan gudang, serta pemilih cabang gudang',
      'Sistem desain Material Design 3 dengan dukungan tema Terang, Gelap, dan sinkronisasi preferensi Sistem tanpa flicker',
    ],
  },
  {
    id: 'smart-ai-form-assistant',
    title: 'Smart AI Form Assistant',
    tag: 'AI & Browser Automation',
    category: 'Produktivitas & AI',
    desc: 'Aplikasi lokal berbasis Playwright dan AI Gateway untuk menganalisis, menyusun draf jawaban berbasis profil, memverifikasi, dan mengisi Google Forms.',
    architecture: 'Node.js Express 5 + Playwright Chromium + SSE Real-Time Log',
    image: '/thumbnails/smart-ai-form.webp',
    stack: ['Node.js', 'Express 5', 'Playwright', '9Router AI Gateway', 'Server-Sent Events (SSE)', 'Vanilla JS'],
    features: [
      'Pembacaan otomatis 9 jenis pertanyaan Google Forms (isian singkat, paragraf, pilihan ganda, kotak centang, dropdown, skala, tanggal, waktu)',
      'Generasi draf jawaban Bahasa Indonesia anti-karangan yang hanya merujuk pada profil pengguna aktif',
      'Tabel pratinjau interaktif dengan aksi Edit, Regenerate, Copy, Reset, Verify, serta mekanisme persetujuan eksplisit sebelum submit',
      'Manajemen profil CRUD, mode pengisian massal (Bulk Fill), konfigurasi API aman di sisi server, dan log proses real-time via SSE',
    ],
  },
  {
    id: 'lapor-it-hotel',
    title: 'Lapor IT — Monitoring Smart Lock Hotel',
    tag: 'IT Operations & PWA',
    category: 'Sistem & POS',
    desc: 'Aplikasi web PWA untuk pemantauan kendala smart lock pintu kamar hotel (Lantai 2–16), manajemen kartu Master Key, dan notifikasi WhatsApp otomatis.',
    architecture: 'PHP 8 + MySQL/SQLite Auto-Fallback + Node.js Baileys WA Gateway',
    image: '/thumbnails/laporit.webp',
    stack: ['PHP 8', 'MySQL / SQLite', 'PWA (Service Worker)', 'Node.js', 'Baileys WhatsApp Gateway', 'Vanilla JS'],
    features: [
      'Pelaporan dan pelacakan status kendala smart lock per nomor kamar & lantai beserta histori perbaikan tim IT',
      'Manajemen peminjaman dan pencatatan kartu Master Key antar departemen (IT, MOD, Housekeeping, Engineering, Front Office)',
      'Integrasi WhatsApp QR Gateway berbasis Node.js untuk pengiriman notifikasi otomatis dan rekap laporan cron harian',
      'Dukungan Progressive Web App (PWA) dengan halaman offline, proteksi rate-limit login, serta laporan siap cetak',
    ],
  },
  {
    id: 'toolsuf',
    title: 'ToolSuf — 13-in-1 Productivity Suite',
    tag: 'Web Utility Suite',
    category: 'Produktivitas & AI',
    desc: 'Kumpulan 13 utilitas web cepat dan ringan untuk kompresi dokumen, pengolahan gambar/video, keamanan sandi, hingga pemantauan web dalam satu platform.',
    architecture: 'Modular Client-Side Tools + Node.js API + PWA Offline Cache',
    image: '/thumbnails/toolsuf.webp',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Nodemailer', 'PWA (Service Worker)'],
    features: [
      'Suite pengolahan dokumen & media: PDF Compressor, PDF to Docs, Image to PDF, Media Compressor, dan Video to UHD',
      'Utilitas produktivitas & privasi: Background Remover, Watermark Remover, Batch Renamer, dan Metadata Cleaner',
      'Perangkat teknis harian: Password Generator, QR Code Master, Web Monitor, dan AI Workflow Assistant',
      'Antarmuka ringan dengan mode terang/gelap, panel admin pengelolaan, serta dukungan instalasi PWA',
    ],
  },
  {
    id: 'futurestack-workspace',
    title: 'LabsYusJuL Futurestack',
    tag: 'Productivity & AI Workspace',
    category: 'Produktivitas & AI',
    desc: 'Workspace produktivitas offline-first dengan papan Kanban, manajemen proyek, catatan, analitik visual, dan asisten AI terintegrasi.',
    architecture: 'React 19 + TypeScript + Hybrid Sync (Supabase & IndexedDB)',
    image: '/thumbnails/futurestack.webp',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Zustand', 'IndexedDB', 'Recharts', 'Zod'],
    features: [
      'Modul lengkap: Dashboard Analitik (Recharts), papan Kanban interaktif, manajemen Proyek, dan editor Catatan',
      'Sinkronisasi data hybrid antara Supabase Cloud dan IndexedDB lokal agar tetap responsif saat offline',
      'Asisten AI berbasis Gemini lengkap dengan Action Parser untuk membantu eksekusi perintah workspace',
      'Validasi skema ketat dengan Zod, sanitasi DOMPurify, dukungan dwi-bahasa (ID/EN), dan PWA (vite-plugin-pwa)',
    ],
  },
  {
    id: 'portal-hotspot-hotel',
    title: 'Portal Hotspot & Promosi Hotel MikroTik',
    tag: 'Captive Portal & Catalog',
    category: 'Hospitality & Web',
    desc: 'Sistem terintegrasi antara halaman login WiFi Captive Portal MikroTik RouterOS dengan platform katalog promosi dan layanan tamu hotel.',
    architecture: 'MikroTik RouterOS Hotspot + PHP MVC Promotion Platform',
    image: '/thumbnails/portal-hotspot.webp',
    stack: ['MikroTik RouterOS', 'PHP (MVC)', 'MySQL', 'HTML5', 'CSS3', 'JavaScript (MD5 CHAP)'],
    features: [
      'Autentikasi WiFi tamu MikroTik (HTTP PAP & CHAP via hexMD5) dengan redirect otomatis ke katalog promosi hotel setelah tersambung',
      'Katalog promosi tamu responsif dengan filter kategori (Restoran, Promosi Kamar, Spa & Wellness, Fasilitas, Event)',
      'Halaman detail penawaran, tombol hubungi Front Desk langsung, serta switcher bahasa untuk tamu domestik & mancanegara',
      'Panel manajemen promosi hotel terpisah dengan arsitektur MVC dan front controller',
    ],
  },
  {
    id: 'depot-galon-eoq',
    title: 'Depot Galon — Inventaris & Penjualan EOQ',
    tag: 'EOQ & POS Application',
    category: 'Sistem & POS',
    desc: 'Sistem informasi penjualan dan pengendalian persediaan galon menggunakan metode Economic Order Quantity (EOQ) dan Reorder Point (ROP).',
    architecture: 'PHP Native (MVC) + SQLite / MySQL Dual Support',
    image: '/thumbnails/depot-eoq.webp',
    stack: ['PHP Native (MVC)', 'SQLite & MySQL (PDO)', 'Pure CSS', 'JavaScript', 'Chart.js'],
    features: [
      'Perhitungan otomatis kuantitas pemesanan ekonomis (EOQ), total biaya persediaan (TIC), frekuensi pesan, dan titik pemesanan ulang (ROP)',
      'Dashboard Admin & Kasir dengan grafik tren penjualan 7 hari (Chart.js), ringkasan omzet, serta peringatan stok menipis',
      'Pencatatan stok masuk supplier dengan referensi surat jalan, penyesuaian stok (Stock Adjustment), dan log mutasi lengkap',
      'Keamanan berlapis: password hash bcrypt, CSRF token pada seluruh formulir, PDO prepared statements, dan RBAC sisi server',
    ],
  },
  {
    id: 'spinwell-qr-undian',
    title: 'Spinwell — Registrasi QR & Undian Roda 3D',
    tag: 'Event Tech & Live Stage',
    category: 'Hospitality & Web',
    desc: 'Aplikasi registrasi tamu acara berbasis scan QR di jaringan WiFi/LAN lokal yang terhubung langsung ke layar panggung undian roda 3D.',
    architecture: 'PHP Native API + MySQL + Canvas/3D Wheel Stage (LAN Ready)',
    image: '/thumbnails/spinwell.webp',
    stack: ['PHP Native', 'MySQL', 'HTML5', 'CSS3', 'Vanilla JavaScript', 'QRCode.js'],
    features: [
      'Generator & unduh QR registrasi PNG otomatis agar tamu cukup memindai QR dari ponsel pada jaringan lokal tanpa butuh internet',
      'Dashboard panitia berproteksi PIN dengan tab Ringkasan, Manajemen Peserta, QR Tamu, dan Kontrol Pengaturan acara',
      'Layar panggung undian roda 3D berdurasi 7,6 detik lengkap dengan audio tegang, fanfare, efek kembang api, dan kartu pemenang',
      'Sistem anti-duplikat otomatis yang mengecualikan peserta yang sudah menang dari putaran undian berikutnya',
    ],
  },
  {
    id: 'toko-wijaya-pos',
    title: 'Toko Kue Wijaya — Manajemen & POS',
    tag: 'Retail Admin & POS',
    category: 'Sistem & POS',
    desc: 'Aplikasi admin panel dan Point of Sale internal untuk manajemen produk kue, stok menipis, transaksi kasir, dan laporan penjualan harian.',
    architecture: 'PHP 8.1+ Native (Custom MVC Router) + MySQL PDO',
    image: '/thumbnails/toko-wijaya.webp',
    stack: ['PHP 8.1 Native', 'MySQL (PDO)', 'Bootstrap 5.3', 'jQuery', 'DataTables', 'Font Awesome 6'],
    features: [
      'Dashboard statistik real-time: total varian produk, akumulasi omzet, jumlah transaksi, produk terlaris, dan peringatan stok menipis',
      'Terminal kasir Point of Sale (POS) dengan perhitungan otomatis total belanja dan kembalian serta checkout transaksi atomik',
      'Manajemen katalog produk & kategori lengkap dengan unggah foto, data pelanggan, dan matriks prioritas produk',
      'Laporan riwayat transaksi terperinci beserta informasi kasir dan autentikasi sesi terproteksi CSRF',
    ],
  },
  {
    id: 'streamx-worlcup',
    title: 'StreamX — Platform IPTV Streaming',
    tag: 'Streaming Web App',
    category: 'Media & Kreatif',
    desc: 'Antarmuka web IPTV streaming modern dengan dukungan pemutaran siaran langsung HLS, katalog channel, panduan siaran, dan MiniPlayer melayang.',
    architecture: 'React 19 + Vite + HLS.js + Multi-Backend Adapter & Docker',
    image: '/thumbnails/streamx-worlcup.webp',
    stack: ['React 19', 'Vite', 'HLS.js', 'Node.js Backend', 'Docker Compose', 'Jellyfin & Threadfin API'],
    features: [
      'Pemutar video live streaming berbasis HLS.js lengkap dengan kontrol volume, mode layar penuh, dan MiniPlayer floating',
      'Integrasi multi-sumber backend (Jellyfin, Threadfin, Laravel API, dan fallback chunklist publik)',
      'Navigasi kategori lengkap: Beranda, Live TV, Panduan Siaran, Film, Serial TV, Olahraga, Favorit, dan Riwayat tontonan',
      'Pencarian & filter channel instan dengan antarmuka gelap kontras tinggi bergaya media center modern',
    ],
  },
  {
    id: 'autosort-downloads',
    title: 'AutoSort Downloads — Desktop App',
    tag: 'Windows Desktop Automation',
    category: 'Produktivitas & AI',
    desc: 'Aplikasi desktop Windows 11 modern berbasis Python untuk memantau, memilah, dan mengarsipkan file di folder Downloads secara otomatis dan real-time.',
    architecture: 'Python Desktop GUI (CustomTkinter) + Watchdog + SQLite',
    image: '/thumbnails/autosort-downloads.webp',
    stack: ['Python 3', 'CustomTkinter', 'Watchdog', 'Matplotlib', 'SQLite', 'Plyer'],
    features: [
      'Folder watcher real-time menggunakan Watchdog yang otomatis mengamankan file unduhan aktif (.crdownload, .tmp, .part)',
      'Pengarsipan otomatis berdasarkan ekstensi tunggal maupun bertingkat ganda (seperti .tar.gz dan .iso.torrent)',
      'Dashboard analitik interaktif 7 hari berbasis Matplotlib, log aktivitas dengan filter status, dan pencarian riwayat file',
      'Fitur Restore 1-klik untuk mengembalikan file ke lokasi semula, notifikasi toast Windows, serta opsi auto-start saat booting',
    ],
  },
  {
    id: 'design-studio-manis',
    title: 'Design Studio',
    tag: 'Interactive Studio Landing',
    category: 'Media & Kreatif',
    desc: 'Eksplorasi landing page studio desain digital bergaya minimalis dengan transisi komponen halus dan hierarki tipografi yang bersih.',
    architecture: 'React 19 + TypeScript + Vite + Framer Motion',
    image: '/thumbnails/manis-diawal.webp',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide React'],
    features: [
      'Tata letak editorial minimalis dengan fokus pada keterbacaan tipografi dan ruang kosong yang lega',
      'Transisi antarmuka dan interaksi mikro menggunakan Framer Motion',
      'Struktur bagian modular meliputi Hero, Project Showcase, About, Experience, dan Contact',
      'Komponen tombol dan navigasi reusable yang responsif di desktop maupun perangkat seluler',
    ],
  },
  {
    id: 'portopolio-personal',
    title: 'Portopolio Personal',
    tag: 'Editorial Portfolio Web',
    category: 'Media & Kreatif',
    desc: 'Website portofolio personal dengan pendekatan desain arsitektural, sistem tema gelap/terang tanpa flicker, dan galeri studi kasus proyek.',
    architecture: 'Next.js 16 App Router + React 19 + Tailwind CSS v4',
    image: '/thumbnails/portopolio.webp',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Lucide React'],
    features: [
      'Sistem desain dua tema (Dark Obsidian & Light Editorial) dengan persistensi localStorage dan skrip inisialisasi anti-flash',
      'Galeri tangkapan layar proyek dengan filter kategori animasi, modal detail studi kasus, dan pratinjau layar penuh',
      'Navigasi aktif otomatis berbasis IntersectionObserver dan bilah progres baca ringan berbasis GPU',
      'Header keamanan HTTP lengkap (CSP, HSTS, X-Frame-Options) serta optimasi aset gambar WebP',
    ],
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
    tech: ['Next.js', 'React', 'Astro', 'TypeScript', 'Tailwind CSS'],
    icon: 'layout',
  },
  {
    title: 'Backend & Sistem Informasi',
    status: 'Pengembangan Aktif',
    desc: 'Merancang arsitektur MVC, transaksi database ACID, integrasi REST API, serta pengelolaan basis data relasional untuk operasional bisnis.',
    tech: ['PHP 8 (MVC)', 'Node.js', 'Express', 'MySQL', 'SQLite'],
    icon: 'server',
  },
  {
    title: 'Analisis Proses Bisnis & UI/UX',
    status: 'Akademik & Praktik',
    desc: 'Menganalisis kebutuhan pengguna, menerapkan metode inventaris (FEFO & EOQ), dan merancang solusi digital yang efisien.',
    tech: ['System Design', 'FEFO & EOQ', 'Business Process', 'Figma'],
    icon: 'compass',
  },
  {
    title: 'Otomasi, Desktop & AI',
    status: 'Eksplorasi',
    desc: 'Mengotomatisasi alur kerja browser, aplikasi desktop lokal, integrasi WhatsApp Gateway, dan pemanfaatan AI untuk produktivitas.',
    tech: ['Python', 'Playwright', 'CustomTkinter', 'AI Gateway', 'PWA'],
    icon: 'cpu',
  },
];

export const SKILLS: SkillItem[] = [
  { name: 'TypeScript', category: 'Language', icon: 'code' },
  { name: 'JavaScript', category: 'Language', icon: 'file-code' },
  { name: 'React, Next.js & Astro', category: 'Frontend', icon: 'layers' },
  { name: 'Tailwind CSS', category: 'Styling', icon: 'palette' },
  { name: 'PHP (MVC) & Node.js', category: 'Backend', icon: 'globe' },
  { name: 'Python & Desktop', category: 'Automation', icon: 'binary' },
  { name: 'MySQL, SQLite & Supabase', category: 'Database', icon: 'database' },
  { name: 'Playwright, PWA & Git', category: 'Workflow & Tools', icon: 'terminal' },
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: '2024 — Sekarang',
    title: 'Ekosistem Web Modern, AI & Produksi Nyata',
    desc: 'Membangun aplikasi produksi lintas domain: sistem hotel & signage, POS FEFO/EOQ, platform SaaS undangan digital, hingga otomasi Playwright & AI.',
    focus: ['Next.js & Astro', 'PHP MVC & ACID', 'Playwright & AI', 'PWA'],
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
