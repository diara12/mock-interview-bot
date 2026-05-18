import { Geist, Inter } from "next/font/google";
import "./globals.css";
import SessionWrapper from "./SessionWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Vocalize AI - AI Mock Interview",
  description: "Practice interviews with AI that actually talks to you",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@600;700;900&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet" />
      </head>
      <body className={inter.className}>
        <SessionWrapper>
          {children}
        </SessionWrapper>
      </body>
    </html>
  );
}