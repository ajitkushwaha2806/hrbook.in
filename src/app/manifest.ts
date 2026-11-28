import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HRBook.in — HR Management & Attendance Software",
    short_name: "HRBook.in",
    description:
      "All-in-one HR management, GPS & selfie attendance tracking, shift scheduling, leave approvals, and automated payroll.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ec694b",
    icons: [
      {
        src: "/assets/logo/hrbook-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
