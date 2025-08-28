import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* teal panel */}
        <div className="relative overflow-hidden rounded-3xl bg-emerald-700 shadow-xl">
          <div className="grid items-center gap-8 p-8 sm:p-10 md:p-12 lg:grid-cols-2">

            {/* left side: text */}
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white drop-shadow">
                Welcome to <span className="text-white/90">QuranIrab</span>
              </h1>
              <p className="mt-4 text-emerald-50 text-base sm:text-lg">
                Master Quran Grammar and Translation with ease.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/learn"
                  className="inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 font-semibold text-black shadow hover:shadow-md hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-400"
                >
                  Start Learning Now
                </Link>

                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 text-white underline decoration-white/60 underline-offset-4 hover:decoration-white focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
                >
                  Pricing Plans
                  <span aria-hidden>↗</span>
                </Link>
              </div>
            </div>

            {/* right side: image */}
            <div className="relative">
              <div className="relative mx-auto h-60 w-full max-w-lg sm:h-72 md:h-80 lg:h-[22rem]">
                <Image
                  src="/images/hero-lab.jpg"  // <-- put your image inside public/images/
                  alt="Students learning Quran grammar on computers"
                  fill
                  className="rounded-3xl object-cover shadow-2xl ring-1 ring-black/10"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
