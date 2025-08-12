// src/components/Navbar.tsx
"use client";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/70 bg-white/80 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/70">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/favicon.ico"
            width={24}
            height={24}
            alt="Logo"
            className="rounded"
          />
          <span className="font-semibold">Qur’an Blog</span>
        </Link>

        <ul className="flex items-center gap-5 text-sm">
          <li>
            <Link
              href="/"
              className="text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/tips"
              className="text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Quran Tips
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
