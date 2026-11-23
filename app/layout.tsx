import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./provider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://prt-bod5.vercel.app"),
  title: {
    default: "Pamidi Lakshmi Pavananjali | AI/ML & Full-Stack Developer",
    template: "%s | Pamidi Lakshmi Pavananjali",
  },
  description:
    "Portfolio of Pavananjali: AI/ML researcher, full-stack developer, open-source contributor and photographer. TODO(owner): confirm wording.",
  keywords: [
    "Pamidi Lakshmi Pavananjali",
    "Pavananjali",
    "AI/ML Researcher",
    "Full-Stack Developer",
    "Motor Imagery EEG",
    "Transformers",
    "Next.js",
    "Open Source Contributor",
    "GSSoC 2024",
    "Photographer",
  ],
  authors: [{ name: "Pamidi Lakshmi Pavananjali", url: "https://prt-bod5.vercel.app" }],
  creator: "Pamidi Lakshmi Pavananjali",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prt-bod5.vercel.app",
    title: "Pamidi Lakshmi Pavananjali | AI/ML & Full-Stack Developer",
    description:
      "Portfolio of Pavananjali: AI/ML researcher, full-stack developer, open-source contributor and photographer. TODO(owner): confirm wording.",
    siteName: "Pamidi Lakshmi Pavananjali Portfolio",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Pamidi Lakshmi Pavananjali - AI/ML & Full-Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pamidi Lakshmi Pavananjali | AI/ML & Full-Stack Developer",
    description:
      "Portfolio of Pavananjali: AI/ML researcher, full-stack developer, open-source contributor and photographer. TODO(owner): confirm wording.",
    images: ["/og.png"],
    creator: "@Pavananjal75042",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.png",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pamidi Lakshmi Pavananjali",
  url: "https://prt-bod5.vercel.app",
  sameAs: [
    "https://github.com/Anjaliavv51",
    "https://www.linkedin.com/in/lakshmi-pavananjali-pamidi-766760296",
    "https://medium.com/@plpanjali05",
    "https://www.instagram.com/nameits.any",
    "https://x.com/Pavananjal75042",
  ],
  jobTitle: "AI/ML & Full-Stack Developer",
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "Brain-Computer Interfaces",
    "Full-Stack Web Development",
    "Next.js",
    "Open Source",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
