// src/app/blog/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug } from "@/data/posts";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return notFound();

  return (
    <article className="prose prose-invert max-w-none">
      <p className="text-sm uppercase tracking-wide text-zinc-300">
        {post.category} {post.tags?.length ? "· " + post.tags.join(" · ") : ""}
      </p>
      <h1 className="text-4xl font-extrabold text-white mb-4">{post.title}</h1>
      <p className="text-zinc-200">{post.excerpt}</p>
      {/* Add more post body here if you have it */}
    </article>
  );
}
