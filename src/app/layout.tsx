import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qur’an Blog",
  description: "Practical tips for Qur’an study.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100">
        <main className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-10">
          {/* Site header — render ONCE */}
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-black">
              Qur’an Blog
            </h1>
          </header>

          {children}
        </main>
      </body>
    </html>
  );
}
