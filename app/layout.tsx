import type { Metadata, Viewport } from "next";
import { Inter, Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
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
    { media: "(prefers-color-scheme: light)", color: "#f1f2f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0d10" },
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
      className={`${inter.variable} ${bricolage.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-paper text-ink selection:bg-lime selection:text-black flex flex-col">
        {children}
      </body>
    </html>
  );
}
