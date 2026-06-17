import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Tic Tac Toe | Play & Challenge",
  description:
    "A modern Tic Tac Toe game built with Next.js featuring responsive design, live score tracking, smooth animations, and an enjoyable gaming experience.",
  keywords: [
    "tic tac toe",
    "nextjs game",
    "react game",
    "xo game",
    "responsive game",
  ],
  authors: [
    {
      name: "Paras Varankar",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
        {children}
      </body>
    </html>
  );
}