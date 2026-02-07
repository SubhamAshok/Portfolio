import type { Metadata } from "next";
import "./globals.css";
import AnimatedBackground from "./components/AnimatedBackground";
import Navbar from "./components/Navbar";
import ResumeDownloadButton from "./components/ResumeDownloadButton";
import constants from "./constants";

export const metadata: Metadata = {
  title: constants.metadataConfig.title,
  description: constants.metadataConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <AnimatedBackground />
        <Navbar />
        {children}
        <ResumeDownloadButton />
      </body>
    </html>
  );
}
