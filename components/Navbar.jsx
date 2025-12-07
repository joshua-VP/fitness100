"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-black/40 backdrop-blur sticky top-0 z-50 border-b border-black/30">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-xl font-bold text-white">Fitness100</div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <ul className="hidden md:flex items-center gap-6 text-sm">
          <li><Link href="/" className="hover:text-red-400 transition">Home</Link></li>
          <li><Link href="/about" className="hover:text-red-400 transition">About</Link></li>
          <li><Link href="/workouts" className="hover:text-red-400 transition">Workouts</Link></li>
          <li><Link href="/contact" className="hover:text-red-400 transition">Contact</Link></li>
        </ul>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4">
          <ul className="space-y-2">
            <li><Link href="/" className="block text-white p-2 rounded hover:bg-white/5">Home</Link></li>
            <li><Link href="/about" className="block text-white p-2 rounded hover:bg-white/5">About</Link></li>
            <li><Link href="/workouts" className="block text-white p-2 rounded hover:bg-white/5">Workouts</Link></li>
            <li><Link href="/contact" className="block text-white p-2 rounded hover:bg-white/5">Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
