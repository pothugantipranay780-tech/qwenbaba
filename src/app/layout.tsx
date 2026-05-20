import type { Metadata } from "next";
import { SmoothScrolling } from "@/components/SmoothScrolling";
import { CustomCursor } from "@/components/CustomCursor";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hardilka Mandi & Family Restaurant | Premium Arabian Dining",
  description: "Experience the royal taste of authentic Mandi. Premium Arabian dining in Secunderabad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-white/30 selection:text-white bg-black text-white">
        <SmoothScrolling>
          <LoadingScreen />
          <CustomCursor />
          <Navbar />
          <main className="relative min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScrolling>
      </body>
    </html>
  );
}
