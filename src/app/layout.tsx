import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminShortcut from "@/components/AdminShortcut";
import { AppDataProvider } from "@/context/AppDataContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Colectivo de Derechos Humanos Empoderate",
  description: "Defensa ambiental, protección de humedales y derechos humanos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} flex min-h-screen flex-col bg-white text-slate-900 antialiased`}>
        <AppDataProvider>
          <Navbar />
          <AdminShortcut />
          <main className="flex-1 bg-white">{children}</main>
          <Footer />
        </AppDataProvider>
      </body>
    </html>
  );
}