import type { Metadata } from "next";
import { Barlow, Share_Tech_Mono, Chakra_Petch, Noto_Sans_Lao } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/lib/i18n";
import DataRain from "@/components/DataRain";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const shareTechMono = Share_Tech_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "400",
});

const chakraPetch = Chakra_Petch({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const notoSansLao = Noto_Sans_Lao({
  variable: "--font-lao",
  subsets: ["lao"],
});

export const metadata: Metadata = {
  title: "Nattaphonh Phitsavath | Software Developer",
  description: "Portfolio of Nattaphonh Phitsavath, a junior software developer building mobile and web applications with React, Flutter, and SQL-backed systems.",
  keywords: ["Software Developer", "React", "Flutter", "React Native", "Mobile Developer", "Web Developer", "SQL", "Portfolio", "Nattaphonh Phitsavath"],
  authors: [{ name: "Nattaphonh Phitsavath" }],
  openGraph: {
    title: "Nattaphonh Phitsavath | Software Developer",
    description: "Portfolio of Nattaphonh Phitsavath, a junior software developer building mobile and web applications with React, Flutter, and SQL-backed systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${barlow.variable} ${shareTechMono.variable} ${chakraPetch.variable} ${notoSansLao.variable} antialiased`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var r=document.documentElement;try{r.setAttribute('data-theme',localStorage.getItem('theme')||'dark');if(sessionStorage.getItem('booted'))r.classList.add('skip-boot');sessionStorage.setItem('booted','1');}catch(e){}})();`,
          }}
        />
        <div className="boot" aria-hidden="true">
          <p>{"// Jacking in"}</p>
          <p>{"> Loading N.Phitsavath.sys"}</p>
          <p>{"> 1C 55 7A BD E9 FF"}</p>
          <p>{"> Access granted"}</p>
          <div className="boot-bar" />
        </div>
        <div className="hud-grid" aria-hidden="true" />
        <DataRain />
        <div className="crt" aria-hidden="true" />
        <div className="frame-bar" aria-hidden="true" />
        <MotionConfig reducedMotion="user">
          <LanguageProvider>{children}</LanguageProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
