import type { Metadata } from "next";
import { Inter, Fira_Code as FiraCode } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const fira = FiraCode({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Radhe Cyber Academy | Networking Basics",
  description:
    "Networking fundamentals for aspiring ethical hackers in Hinglish, presented by Radhe Cyber Academy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fira.variable}`}>
      <body className="app-root">{children}</body>
    </html>
  );
}
