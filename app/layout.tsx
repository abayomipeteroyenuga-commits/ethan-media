import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ETHAN DIGITALS MEDIA | Technology, Business & Innovation",
  description: "Informing. Innovating. Inspiring the Digital World.",
  metadataBase: new URL("https://media.ethandigitals.org"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}