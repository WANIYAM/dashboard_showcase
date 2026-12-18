import type { Metadata } from "next";
import { Roboto, Rubik } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Power BI – Irfan Bakaly",
  description:
    "Business Analysis Platform by Power BI for Interactive Data Representation, Consulting Services, and Training by Irfan Bakaly (MVP).",
  icons: {
    icon: "https://powerbi.pk/wp-content/uploads/2023/02/cropped-powerbi-logo-32x32.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full antialiased ${roboto.variable} ${rubik.variable}`}>
      <body className={`${roboto.className} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}
