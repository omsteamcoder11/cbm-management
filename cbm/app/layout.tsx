import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from '@/components/ChatWidget'; 
export const metadata: Metadata = {
  title: "CBM Facilities Group",
  description: "Seamlessly connecting organisations with grass roots service providers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>
          {children}
          <ChatWidget /> 
        </main>
        <Footer />
      </body>
    </html>
  );
}