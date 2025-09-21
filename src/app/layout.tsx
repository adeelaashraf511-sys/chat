import "./globals.css";
import React, { ReactNode } from "react";

export const metadata = {
  title: "My Next.js Website",
  description: "A simple website using Next.js 15 + TailwindCSS",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {/* Navbar */}
        <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md sticky top-0">
          <h1 className="text-2xl font-bold text-blue-600">MySite</h1>
          <div className="space-x-6">
            <a href="/" className="hover:text-blue-600 transition">Home</a>
            <a href="/about" className="hover:text-blue-600 transition">About</a>
            <a href="/contact" className="hover:text-blue-600 transition">Contact</a>
          </div>
        </nav>
        <main className="p-8">{children}</main>
      </body>
    </html>
  );
}
