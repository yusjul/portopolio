import type { Metadata, Viewport } from "next";
import { Inter, Newsreader, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Yusuf Julian — Arsip Karya",
  description:
    "Arsip karya pengembangan web, sistem informasi operasional, digital signage hotel, dan otomasi oleh Muhammad Yusuf Julian.",
  keywords: [
    "Muhammad Yusuf Julian",
    "Yusjul",
    "Portofolio",
    "Sistem Informasi",
    "Web Developer",
  ],
  authors: [{ name: "Muhammad Yusuf Julian" }],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#161513" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('yusjul-editorial-theme');
    var isDark = stored === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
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
      className={`${inter.variable} ${newsreader.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-paper text-ink selection:bg-terracotta/20 selection:text-ink flex flex-col">
        {children}
      </body>
    </html>
  );
}
