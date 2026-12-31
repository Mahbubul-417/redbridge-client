import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Chatbot from "@/components/Chatbot";

export const metadata: Metadata = {
  title: "RedBridge | Blood Donation Platform",
  description: "Connecting blood donors with people in need.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main className="min-h-screen">{children}</main>

        <Footer />

        <Toaster position="top-right" />
         <Chatbot />
      </body>
    </html>
  );
}