import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zingri.vercel.app"),
  title: {
    default: "Zingri | Developer, Creator, Innovator",
    template: "%s | Zingri",
  },
  description: "Personal portfolio of Zingri - Developer, Creator, and Innovator. Exploring the intersection of technology, AI, and creative solutions.",
  keywords: ["developer", "portfolio", "software engineer", "AI", "machine learning", "web development", "open source"],
  authors: [{ name: "Zingri" }],
  creator: "Zingri",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zingri.vercel.app",
    siteName: "Zingri Portfolio",
    title: "Zingri | Developer, Creator, Innovator",
    description: "Personal portfolio of Zingri - Developer, Creator, and Innovator",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zingri Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zingri | Developer, Creator, Innovator",
    description: "Personal portfolio of Zingri - Developer, Creator, and Innovator",
    images: ["/og-image.png"],
    creator: "@zingri",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased text-white`}>
        {children}
      </body>
    </html>
  );
}