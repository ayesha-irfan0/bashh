import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FoodieHub",
  description: "Exploring the best street food around the world",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-yellow-50 text-gray-800">
        <header className="bg-white shadow-sm">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            <h1 className="font-extrabold text-2xl text-orange-600">FoodieHub</h1>
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-orange-600">Home</Link>
              <Link href="/about" className="hover:text-orange-600">About</Link>
              <Link href="/contact" className="hover:text-orange-600">Contact</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
