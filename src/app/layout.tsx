import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import AIConsultant from "@/components/AIConsultant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HomeSync | Yapay Zeka Destekli Aydınlatma Platformu",
  description: "Geleceğin aydınlatma teknolojileri ve profesyonel montaj hizmeti bir arada. Anti-Gravity deneyimini keşfedin.",
  keywords: ["akıllı aydınlatma", "home sync", "profesyonel montaj", "premium aydınlatma", "yapay zeka stilist"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          <CartProvider>
            <ThemeProvider>
              <Header />
              {children}
              <AIConsultant />
            </ThemeProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
