import Link from "next/link";  // ✅ Make sure this is here

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  tags?: string[];
  category?: string;
};

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="text-black h-full rounded-xl bg-white border border-gray-300 p-5 shadow-md hover:shadow-lg transition">
      {(post.category || post.tags?.length) && (
        <p className="uppercase text-[11px] tracking-wide text-black mb-2">
          {post.category ? post.category : ""}
          {post.category && post.tags?.length ? " · " : ""}
          {post.tags?.length ? post.tags.join(" · ") : ""}
        </p>
      )}

      <h2 className="text-lg font-semibold mb-2">
        <Link
          href={`/blog/${post.slug}`}
          className="text-black hover:underline focus:outline-none focus:ring-2 focus:ring-black/50 rounded"
        >
          {post.title}
        </Link>
      </h2>

      <p className="text-black text-sm">{post.excerpt}</p>
    </article>
  );
}
