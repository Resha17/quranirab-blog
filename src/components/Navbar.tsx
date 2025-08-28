"use client";

import Link from "next/link";
import { BookOpenCheck, Menu } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/60 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/70">
      <div className="container mx-auto flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <BookOpenCheck size={20} />
          <span>Qur’an Blog</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className="nav-link">
            Home
          </Link>
          <a href="#tips" className="nav-link">
            Qur’an Tips
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="inline-flex items-center justify-center rounded-md p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <Menu />
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="border-t border-zinc-200/60 bg-white dark:border-white/10 dark:bg-zinc-950 md:hidden">
          <div className="container mx-auto flex flex-col px-4 py-2 sm:px-6 lg:px-8">
            <Link href="/" className="py-2" onClick={() => setOpen(false)}>
              Home
            </Link>
            <a href="#tips" className="py-2" onClick={() => setOpen(false)}>
              Qur’an Tips
            </a>
          </div>
        </div>
      )}
    </header>
  );
}