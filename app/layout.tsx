import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yusjul — Portofolio & Arsip Karya",
  description:
    "Arsip karya pengembangan web modern, sistem informasi operasional, digital signage hotel, integrasi AI, dan otomasi oleh Yusjul.",
  keywords: [
    "Yusjul",
    "Portofolio",
    "Sistem Informasi",
    "Web Developer",
    "Fullstack Developer",
  ],
  authors: [{ name: "Yusjul" }],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Yusjul — Portofolio & Arsip Karya",
    description:
      "Membangun pengalaman web modern, sistem operasional, dan produk digital — porto.yusjul.xyz",
    type: "profile",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef3fb" },
    { media: "(prefers-color-scheme: dark)", color: "#060b16" },
  ],
};

// Dark by default; only switch to light if the visitor explicitly chose it
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('yusjul-theme-v3');
    document.documentElement.classList.toggle('dark', stored !== 'light');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`dark ${inter.variable} ${syne.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-bg text-ink selection:bg-blue-500/25 selection:text-blue-950 dark:selection:text-blue-100 flex flex-col">
        {children}
      </body>
    </html>
  );
}
