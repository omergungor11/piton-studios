import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Piton — Digital Studio",
  description: "Design, code & AI under one roof.",
  // public/'ten sabit adresle: src/app/icon.png kuralı adrese her yayında değişen ?dpl= ekliyor, Google ise ikon adresinin
  // değişmemesini istiyor (developers.google.com/search/docs/appearance/favicon-in-search).
  icons: {
    icon: [
      { url: "/piton-icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "48x48" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
