import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ETHAN DIGITALS MEDIA | Technology, Business & Innovation",
  description: "Informing. Innovating. Inspiring the Digital World.",
  metadataBase: new URL("https://media.ethandigitals.org"),
  openGraph: { title: "ETHAN DIGITALS MEDIA", description: "Informing. Innovating. Inspiring the Digital World.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}