import Hero from "@/components/Hero";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/data/posts";

export default function HomePage() {
  const items = getAllPosts().slice(0, 3);

  return (
    <main className="px-4 sm:px-6 lg:px-8">
      {/* Hero section */}
      <Hero />

      {/* Blog preview */}
      <section className="mx-auto mt-12 max-w-6xl">
        <h2 className="mb-6 text-3xl font-extrabold text-black">
          Qur’an Blog
        </h2>

        <div className="rounded-xl border border-gray-300 bg-white p-6 shadow-md">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {items.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
