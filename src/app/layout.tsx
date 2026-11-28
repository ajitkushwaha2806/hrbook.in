import "./globals.css";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import Header from "@/components/global/header";
import Footer from "@/components/global/footer";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  subsets: ["latin"],
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://hrbook.in";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "HRBook.in — Modern HR Management & Attendance Software",
  description:
    "All-in-one HR management, GPS & selfie attendance tracking, shift scheduling, leave approvals, and automated payroll for growing teams.",
  keywords: [
    "HR software India",
    "attendance management software",
    "GPS selfie attendance",
    "payroll software India",
    "shift scheduling",
    "leave management",
    "HRBook.in",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "HRBook.in — Modern HR Management & Attendance Software",
    description:
      "GPS & selfie check-ins, automated shift rosters, instant leave approvals, and one-click payroll for modern Indian teams.",
    url: baseUrl,
    siteName: "HRBook.in",
    images: [
      {
        url: "/assets/logo/hrbook-logo.png",
        width: 512,
        height: 512,
        alt: "HRBook.in — Attendance. Payroll. HR.",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "HRBook.in — Modern HR Management & Attendance Software",
    description:
      "GPS & selfie check-ins, automated shift rosters, instant leave approvals, and one-click payroll.",
    images: ["/assets/logo/hrbook-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", poppins.variable, "font-sans")}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
