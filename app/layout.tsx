import type { Metadata } from "next";
import { Public_Sans, JetBrains_Mono, Big_Shoulders } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const bigShoulders = Big_Shoulders({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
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
        className={`${publicSans.variable} ${jetbrainsMono.variable} ${bigShoulders.variable} antialiased`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(!t)t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        <div className="blueprint-grid" />
        <div className="frame-bar" aria-hidden="true" />
        <MotionConfig reducedMotion="user">
          <LanguageProvider>{children}</LanguageProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
