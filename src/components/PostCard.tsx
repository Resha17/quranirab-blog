// src/components/PostCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { Post } from "@/data/posts";

type Props = {
  post: Post;
};

export default function PostCard({ post }: Props) {
  const date = new Date(post.date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <article className="group overflow-hidden rounded-2xl border border-zinc-200/70 bg-white shadow-sm transition hover:shadow-lg dark:border-zinc-800/70 dark:bg-zinc-900">
      {/* Cover */}
      {post.cover ? (
        <div className="relative h-44 w-full">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            priority={false}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ) : (
        <div className="h-44 w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500" />
      )}

      {/* Body */}
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <time dateTime={post.date}>{date}</time>
          <span>•</span>
          <span>{post.readingTime}</span>
        </div>

        <h3 className="text-lg font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
          <Link
            href={`/posts/${post.slug}`}
            className="decoration-indigo-500/40 outline-none hover:underline focus-visible:underline"
          >
            {post.title}
          </Link>
        </h3>

        <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-300">
          {post.excerpt}
        </p>

        {/* Tags */}
        {post.tags?.length ? (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {post.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              >
                #{t}
              </span>
            ))}
          </div>
        ) : null}

        {/* Read More */}
        <div className="mt-2">
          <Link
            href={`/posts/${post.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Read more
            <svg
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
