import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import { LayoutProvider } from "@/context/LayoutContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GestionPOS - Système de gestion intelligent",
  description: "Gérez votre stock, vos ventes et votre comptabilité avec simplicité.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <LayoutProvider>
          <div className="layout-container">
            <Sidebar />
            <div className="main-wrapper">
              <Navbar />
              <main className="content">
                {children}
              </main>
            </div>
          </div>
        </LayoutProvider>
      </body>
    </html>
  );
}
