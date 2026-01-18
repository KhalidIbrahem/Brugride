// app/layout.tsx
import "./globals.css";
import Link from "next/link";
import ThemeToggle from "./components/ThemeToggle"; // Import the fixed component

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-900 dark:bg-[#0A0A0A] dark:text-white transition-colors duration-300">
        <nav className="fixed top-0 w-full z-50 border-b border-neutral-100 dark:border-neutral-800 bg-white/80 dark:bg-black/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="font-bold text-xl uppercase tracking-tighter">
              Brug<span className="text-amber-500">Ride</span>
            </Link>
            
            <div className="flex gap-8 items-center">
              <Link href="/" className="hover:text-amber-500 transition">Home</Link>
              <Link href="/about" className="hover:text-amber-500 transition">About</Link>
              <Link href="/contact" className="hover:text-amber-500 transition">Contact</Link>
              <ThemeToggle /> 
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}