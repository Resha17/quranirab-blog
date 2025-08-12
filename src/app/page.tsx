// src/app/page.tsx
import Navbar from "@/components/Navbar";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/data/posts";

export default function HomePage() {
  const all = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Hero / Intro */}
        <section className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Qur’an Blog
          </h1>
          <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-300">
            Practical tips for reading, memorizing, and reflecting on the Qur’an.
            These are placeholder posts—once the design is set, we’ll swap in the
            real content.
          </p>
        </section>

        {/* Grid of posts */}
        <section>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {all.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
