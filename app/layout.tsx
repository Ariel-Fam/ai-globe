import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "AIGlobe - Global AI Research Platform",
  description:
    "Explore how artificial intelligence is reshaping economies, industries, and lives across every region of the planet.",
    icons:{
      icon: "/favicon.ico",
    }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="dark"
        style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#020818" }}
      >
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
