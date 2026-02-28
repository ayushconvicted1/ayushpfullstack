import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayush Pandey | Full Stack Developer",
  description:
    "Portfolio of Ayush Pandey — Full Stack Developer specializing in React Native, Next.js, AI/ML integrations, and cloud deployments. Building mobile apps, web apps, and intelligent systems.",
  keywords: [
    "Ayush Pandey",
    "Full Stack Developer",
    "React Native",
    "Next.js",
    "AI",
    "Machine Learning",
    "Portfolio",
    "Mobile App Developer",
    "Web Developer",
  ],
  authors: [{ name: "Ayush Pandey" }],
  creator: "Ayush Pandey",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ayushpandey.dev",
    title: "Ayush Pandey | Full Stack Developer",
    description:
      "Full Stack Developer specializing in React Native, Next.js, AI/ML integrations, and cloud deployments.",
    siteName: "Ayush Pandey Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ayush Pandey Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Pandey | Full Stack Developer",
    description:
      "Full Stack Developer specializing in React Native, Next.js, AI/ML integrations, and cloud deployments.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
