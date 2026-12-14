export type ProjectCategory =
  | 'Semua'
  | 'Sistem & POS'
  | 'Hospitality & Web'
  | 'Produktivitas & AI'
  | 'Media & Kreatif';

export type ProjectCategoryValue = Exclude<ProjectCategory, 'Semua'>;

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategoryValue;
  summary: string;
  image: string;
  stack: string[];
  features: string[];
  visible: boolean;
}

export const PROFILE = {
  fullName: 'Muhammad Yusuf Julian',
  shortName: 'Yusuf Julian',
  role: 'Sistem Informasi · Makassar',
  headlinePre: 'Membangun web & ',
  headlineItalic: 'sistem operasional',
  headlinePost: ' yang benar-benar dipakai.',
  intro:
    'Fokus pada aplikasi web, sistem kasir & inventaris, digital signage hotel, dan perangkat otomasi lokal.',
  about:
    'Mahasiswa Sistem Informasi di Makassar yang banyak mengerjakan sistem operasional nyata — mulai dari POS berbasis FEFO & EOQ, CMS perusahaan, tampilan TV lobby hotel, hingga alat otomasi lokal.',
  email: 'muhammadyusufjulian@gmail.com',
  githubUrl: 'https://github.com/yusjul',
  linkedinUrl: 'https://linkedin.com/in/yusjul',
} as const;

export const NAV_ITEMS = [
  { id: 'karya', label: 'Karya' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'kontak', label: 'Kontak' },
] as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Sistem & POS',
  'Hospitality & Web',
  'Produktivitas & AI',
  'Media & Kreatif',
];

export const EDITABLE_CATEGORIES: ProjectCategoryValue[] = [
  'Sistem & POS',
  'Hospitality & Web',
  'Produktivitas & AI',
  'Media & Kreatif',
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'undangka-studio',
    title: 'Undangka Studio',
    subtitle: 'Undangan Digital & CMS',
    category: 'Hospitality & Web',
    summary: 'Platform katalog undangan digital dengan panel CMS visual dan generator tautan tamu.',
    image: '/thumbnails/undangka.webp',
    stack: ['Astro 5', 'Tailwind CSS', 'JavaScript', 'Vercel API', 'GitHub API'],
    features: [
      '8 tema undangan adat & modern dengan dukungan cover video',
      'CMS visual untuk edit data klien, acara dinamis, galeri, dan audio MP3',
      'Pengatur waktu mulai musik, RSVP buku tamu real-time, dan e-amplop',
      'Generator nama tamu otomatis + Edge Caching untuk akses trafik tinggi',
    ],
    visible: true,
  },
  {
    id: 'nuggetstock-fefo',
    title: 'NuggetStock',
    subtitle: 'POS & Inventaris FEFO',
    category: 'Sistem & POS',
    summary: 'Sistem kasir dan pengelolaan stok berbasis batch dengan metode First Expired, First Out.',
    image: '/thumbnails/nuggetstock.webp',
    stack: ['PHP 8 (MVC)', 'MySQL InnoDB', 'Bootstrap 5', 'JavaScript', 'PhpSpreadsheet'],
    features: [
      'Pemotongan stok otomatis dari batch kedaluwarsa terdekat (FEFO) & split batch',
      'Pessimistic Locking (SELECT FOR UPDATE) mencegah overselling saat transaksi bersamaan',
      'Isolasi batch kedaluwarsa, void transaksi dengan rollback stok, dan log audit',
      'Kasir POS cepat, ekspor Excel, RBAC Admin/Kasir, serta mode gelap & terang',
    ],
    visible: true,
  },
  {
    id: 'aerotel-banquet',
    title: 'Aerotel Smile Signage',
    subtitle: 'TV Lobby & Banquet Display',
    category: 'Hospitality & Web',
    summary: 'Layar digital signage jadwal banquet dan promosi hotel untuk TV Lobby Aerotel Smile Makassar.',
    image: '/thumbnails/aerotel-banquet.webp',
    stack: ['PHP 8.2', 'MySQL (PDO)', 'JSON Cache', 'Pure CSS', 'JavaScript'],
    features: [
      'Display TV 1080p/4K jadwal banquet & promo dengan rolling pagination dan running text',
      'Dual storage MySQL + cache JSON agar polling TV instan dan tetap jalan saat DB maintenance',
      '6 tema tampilan hotel serta kompatibel Android TV / WebView lawas',
      'Login sekali pakai dengan cookie bertanda tangan HMAC SHA-256',
    ],
    visible: true,
  },
  {
    id: 'dnd-manajemen',
    title: 'CV. DND Manajemen',
    subtitle: 'Company Profile & CMS',
    category: 'Hospitality & Web',
    summary: 'Website profil perusahaan Event Organizer, Tour & Travel, dan rental mobil beserta panel CMS.',
    image: '/thumbnails/dndmanajemen.webp',
    stack: ['PHP (MVC)', 'MySQL', 'HTML5', 'CSS Motion', 'JavaScript'],
    features: [
      'Hero banner foto & video dinamis yang mengikuti durasi video',
      'Katalog armada mobil dengan filter tipe, tarif harian, status tersedia, dan booking WA',
      'Panel CMS lengkap (teks, media massal, pemilih 100 ikon layanan, portofolio)',
      'Live Auto-Sync perubahan CMS ke halaman publik & formulir email HTML',
    ],
    visible: true,
  },
  {
    id: 'gudangkita-wms',
    title: 'GudangKita WMS',
    subtitle: 'Warehouse Management',
    category: 'Sistem & POS',
    summary: 'Dasbor pergudangan untuk pantau SKU aktif, valuasi stok, barang masuk/keluar, dan pemasok.',
    image: '/thumbnails/gudangkita-wms.webp',
    stack: ['JavaScript', 'Tailwind CSS', 'Material Design 3', 'PHP JSON API'],
    features: [
      'Dasbor SKU aktif, nilai inventaris, grafik mutasi 7 hari, dan peringatan stok menipis',
      'Modul Barang Masuk (PO/Surat Jalan), Barang Keluar, Ringkasan Stok, dan Riwayat',
      'Manajemen master produk, pemasok, laporan, serta pemilih cabang gudang',
      'Tema Terang, Gelap, dan ikuti sistem berbasis token Material Design 3',
    ],
    visible: true,
  },
  {
    id: 'smart-ai-form-assistant',
    title: 'Smart AI Form Assistant',
    subtitle: 'Otomasi Google Forms',
    category: 'Produktivitas & AI',
    summary: 'Bot lokal untuk membaca, menyusun draf jawaban sesuai profil, dan mengisi Google Forms.',
    image: '/thumbnails/smart-ai-form.webp',
    stack: ['Node.js', 'Express 5', 'Playwright', 'AI Gateway', 'SSE'],
    features: [
      'Membaca 9 jenis pertanyaan Google Forms langsung di Chromium',
      'Draf jawaban berbasis profil pengguna aktif tanpa mengarang data',
      'Pratinjau dengan Edit, Regenerate, Verify, Bulk Fill, dan wajib persetujuan sebelum submit',
      'Log proses real-time via Server-Sent Events & penyimpanan API key di sisi server',
    ],
    visible: true,
  },
  {
    id: 'lapor-it-hotel',
    title: 'Lapor IT Hotel',
    subtitle: 'Monitoring Smart Lock & WA',
    category: 'Sistem & POS',
    summary: 'Aplikasi PWA pelaporan kendala smart lock kamar hotel, kartu Master Key, dan notifikasi WA.',
    image: '/thumbnails/laporit.webp',
    stack: ['PHP 8', 'MySQL / SQLite', 'PWA', 'Node.js', 'Baileys WA'],
    features: [
      'Pelacakan status gangguan smart lock per kamar & lantai (Lantai 2–16)',
      'Pencatatan peminjaman kartu Master Key lintas departemen (IT, MOD, HK, FO, Eng)',
      'WhatsApp QR Gateway otomatis + rekap laporan harian terjadwal',
      'Dukungan PWA offline fallback, rate-limit login, dan cetak laporan',
    ],
    visible: true,
  },
  {
    id: 'toolsuf',
    title: 'ToolSuf',
    subtitle: '13-in-1 Web Utilities',
    category: 'Produktivitas & AI',
    summary: 'Suite 13 utilitas web ringan untuk kompresi PDF/media, konversi berkas, dan keamanan.',
    image: '/thumbnails/toolsuf.webp',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Node.js', 'PWA'],
    features: [
      'PDF Compressor, PDF to Docs, Image to PDF, Media Compressor, dan Video to UHD',
      'Background Remover, Watermark Remover, Batch Renamer, dan Metadata Cleaner',
      'Password Generator, QR Code Master, Web Monitor, dan AI Workflow Assistant',
      'Dukungan mode terang/gelap, panel admin, dan instalasi PWA',
    ],
    visible: true,
  },
  {
    id: 'futurestack-workspace',
    title: 'LabsYusJuL Futurestack',
    subtitle: 'Workspace & AI Assistant',
    category: 'Produktivitas & AI',
    summary: 'Workspace produktivitas offline-first berisi Kanban, catatan, analitik, dan asisten AI.',
    image: '/thumbnails/futurestack.webp',
    stack: ['React 19', 'TypeScript', 'Supabase', 'Zustand', 'IndexedDB', 'Recharts'],
    features: [
      'Dashboard analitik Recharts, papan Kanban, manajemen proyek, dan catatan',
      'Sinkronisasi hybrid Supabase + IndexedDB agar tetap lancar saat offline',
      'Asisten AI Gemini dengan Action Parser untuk perintah cepat',
      'Validasi Zod, sanitasi DOMPurify, dwi-bahasa ID/EN, dan PWA',
    ],
    visible: true,
  },
  {
    id: 'portal-hotspot-hotel',
    title: 'Portal Hotspot Hotel',
    subtitle: 'MikroTik & Katalog Promo',
    category: 'Hospitality & Web',
    summary: 'Captive portal WiFi tamu MikroTik RouterOS yang terhubung ke katalog promosi hotel.',
    image: '/thumbnails/portal-hotspot.webp',
    stack: ['MikroTik RouterOS', 'PHP (MVC)', 'MySQL', 'HTML5', 'JavaScript'],
    features: [
      'Login WiFi MikroTik (PAP & CHAP MD5) dengan redirect otomatis ke halaman promo',
      'Katalog penawaran tamu dengan filter kategori (Kamar, Restoran, Spa, Fasilitas)',
      'Halaman detail promo, kontak Front Desk cepat, dan pemilih bahasa',
      'Panel manajemen konten promosi berbasis PHP MVC',
    ],
    visible: true,
  },
  {
    id: 'depot-galon-eoq',
    title: 'Depot Galon EOQ',
    subtitle: 'Inventaris & Penjualan',
    category: 'Sistem & POS',
    summary: 'Sistem penjualan dan pengendalian stok galon berbasis metode EOQ dan Reorder Point.',
    image: '/thumbnails/depot-eoq.webp',
    stack: ['PHP (MVC)', 'SQLite / MySQL', 'Pure CSS', 'JavaScript', 'Chart.js'],
    features: [
      'Hitung otomatis Economic Order Quantity (EOQ), total biaya (TIC), dan Reorder Point',
      'Dashboard grafik penjualan 7 hari, omzet, dan peringatan stok menipis',
      'Restok supplier dengan surat jalan, stock adjustment, dan mutasi stok',
      'RBAC Admin & Kasir, password bcrypt, CSRF token, dan PDO prepared statements',
    ],
    visible: true,
  },
  {
    id: 'spinwell-qr-undian',
    title: 'Spinwell',
    subtitle: 'Registrasi QR & Undian 3D',
    category: 'Hospitality & Web',
    summary: 'Registrasi peserta acara lewat scan QR jaringan LAN dan layar panggung roda undian 3D.',
    image: '/thumbnails/spinwell.webp',
    stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'QRCode.js'],
    features: [
      'Generator & unduh QR PNG otomatis untuk registrasi tamu via WiFi lokal tanpa internet',
      'Dashboard panitia ber-PIN (Ringkasan, Peserta, QR Tamu, Pengaturan)',
      'Layar panggung roda 3D dengan efek audio, kembang api, dan kartu pemenang',
      'Pencegahan otomatis agar pemenang tidak terundi ulang',
    ],
    visible: true,
  },
  {
    id: 'toko-wijaya-pos',
    title: 'Toko Kue Wijaya',
    subtitle: 'Admin Panel & POS',
    category: 'Sistem & POS',
    summary: 'Sistem kasir internal, manajemen produk kue, dan laporan penjualan untuk Toko Kue Wijaya.',
    image: '/thumbnails/toko-wijaya.webp',
    stack: ['PHP 8.1', 'MySQL (PDO)', 'Bootstrap 5', 'jQuery', 'DataTables'],
    features: [
      'Statistik omzet, transaksi terakhir, produk terlaris, dan alert stok menipis',
      'Terminal POS kasir hitung kembalian otomatis dengan transaksi database atomik',
      'CRUD produk, kategori, upload gambar, data pelanggan, dan matriks prioritas',
      'Laporan riwayat transaksi lengkap per kasir dengan proteksi sesi & CSRF',
    ],
    visible: true,
  },
  {
    id: 'streamx-worlcup',
    title: 'StreamX',
    subtitle: 'Platform IPTV Streaming',
    category: 'Media & Kreatif',
    summary: 'Antarmuka web streaming TV live berbasis HLS dengan dukungan Jellyfin dan Threadfin.',
    image: '/thumbnails/streamx-worlcup.webp',
    stack: ['React 19', 'Vite', 'HLS.js', 'Node.js', 'Docker Compose'],
    features: [
      'Pemutar live stream HLS.js dengan kontrol audio, layar penuh, dan MiniPlayer floating',
      'Adapter multi-backend (Jellyfin, Threadfin, Laravel API, dan fallback chunklist)',
      'Kategori Live TV, Panduan Siaran, Film, Olahraga, Favorit, dan Riwayat',
      'Pencarian & filter channel cepat dengan tampilan media center gelap',
    ],
    visible: true,
  },
  {
    id: 'autosort-downloads',
    title: 'AutoSort Downloads',
    subtitle: 'Aplikasi Desktop Windows',
    category: 'Produktivitas & AI',
    summary: 'Aplikasi desktop Python untuk memantau dan mengarsipkan folder Downloads secara otomatis.',
    image: '/thumbnails/autosort-downloads.webp',
    stack: ['Python', 'CustomTkinter', 'Watchdog', 'Matplotlib', 'SQLite'],
    features: [
      'Folder watcher real-time yang mengabaikan file belum selesai unduh (.crdownload/.tmp)',
      'Pengarsipan otomatis berdasarkan ekstensi tunggal & ganda (.tar.gz, dll.)',
      'Dashboard grafik 7 hari Matplotlib, log riwayat, pencarian, dan Restore 1-klik',
      'Notifikasi toast Windows dan opsi auto-start saat booting',
    ],
    visible: true,
  },
  {
    id: 'design-studio-manis',
    title: 'Design Studio',
    subtitle: 'Studio Landing Page',
    category: 'Media & Kreatif',
    summary: 'Eksplorasi landing page studio desain minimalis dengan transisi Framer Motion.',
    image: '/thumbnails/manis-diawal.webp',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    features: [
      'Tata letak minimalis berfokus pada tipografi dan ruang kosong',
      'Animasi transisi bagian menggunakan Framer Motion',
      'Komponen modular: Hero, Showcase, About, Experience, dan Contact',
    ],
    visible: true,
  },
  {
    id: 'portopolio-personal',
    title: 'Portopolio Personal',
    subtitle: 'Website Portofolio & CMS',
    category: 'Media & Kreatif',
    summary: 'Website portofolio personal bergaya editorial lengkap dengan CMS admin untuk kelola proyek.',
    image: '/thumbnails/portopolio.webp',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Vercel Blob'],
    features: [
      'Desain editorial kertas hangat dengan dukungan mode terang & gelap',
      'Galeri tangkapan layar WebP dengan mode tampilan Grid & Daftar',
      'CMS Admin /admin untuk tampilkan, sembunyikan, urutkan, edit, tambah, dan hapus proyek',
    ],
    visible: true,
  },
];

export const STACK_GROUPS = [
  { label: 'Frontend', items: 'React, Next.js, Astro, TypeScript, Tailwind CSS' },
  { label: 'Backend & DB', items: 'PHP 8 (MVC), Node.js, Express, MySQL, SQLite, Supabase' },
  { label: 'Otomasi & Lainnya', items: 'Python, Playwright, CustomTkinter, PWA, MikroTik, Git' },
] as const;

export const TIMELINE = [
  { year: '2024 — Sekarang', text: 'Aplikasi produksi: SaaS, POS FEFO/EOQ, signage hotel, dan otomasi AI.' },
  { year: '2023', text: 'Analisis sistem informasi, alur proses bisnis, dan desain antarmuka.' },
  { year: '2022', text: 'Backend PHP & MySQL, perancangan database relasional, dan REST API.' },
  { year: '2021', text: 'Fondasi pemrograman, algoritma dasar, dan web statis.' },
] as const;
