import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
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
  title: "Muhammad Yusuf Julian — Portofolio",
  description:
    "Portofolio Muhammad Yusuf Julian (Yusjul) — Mahasiswa Sistem Informasi yang berfokus pada pengembangan web modern, arsitektur data, dan antarmuka digital yang fungsional.",
  keywords: [
    "Muhammad Yusuf Julian",
    "Yusjul",
    "Portofolio",
    "Sistem Informasi",
    "Web Developer",
    "Frontend Engineer",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Muhammad Yusuf Julian" }],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Muhammad Yusuf Julian — Portofolio",
    description:
      "Karya pengembangan web, perangkat utilitas, dan eksperimen data oleh Muhammad Yusuf Julian.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('yusjul-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored ? stored === 'dark' : true;
    if (stored === 'system') isDark = prefersDark;
    document.documentElement.classList.toggle('dark', isDark);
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
      className={`${inter.variable} ${jakarta.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-canvas text-ink selection:bg-accent/20 selection:text-ink flex flex-col">
        {children}
      </body>
    </html>
  );
}
