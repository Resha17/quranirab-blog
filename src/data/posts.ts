// src/data/posts.ts

export type Post = {
slug: string;
title: string;
excerpt: string;
date: string;        // ISO date string, e.g. "2025-08-01"
readingTime: string; // e.g. "4 min read"
tags: string[];
cover?: string;      // optional path under /public/images
};

export const posts: Post[] = [
{
slug: "daily-quran-routine",
title: "Build a Daily Qur’an Routine (That Sticks)",
    excerpt:
      "Simple, realistic steps to build a daily relationship with the Qur’an—without burnout.",
    date: "2025-08-01",
    readingTime: "4 min read",
    tags: ["habits", "productivity", "spirituality"],
    cover: "/images/routine.jpg",
  },
  {
    slug: "memorization-tips",
    title: "Memorization Tips: Small Chunks, Big Wins",
    excerpt:
      "How to split ayāt into chunks, loop them effectively, and retain what you’ve memorized.",
    date: "2025-07-22",
    readingTime: "6 min read",
    tags: ["hifz", "memory"],
    cover: "/images/memorize.jpg",
  },
  {
    slug: "reflection-prompts",
    title: "Reflection Prompts for More Khushū‘",
    excerpt:
      "Use these prompts before and after recitation to deepen focus, meaning, and presence.",
    date: "2025-07-10",
    readingTime: "5 min read",
    tags: ["tafakkur", "focus"],
    // no cover image -> the card can show a gradient fallback
  },
];

// Helper: newest → oldest
export const getAllPosts = (): Post[] =>
  [...posts].sort((a, b) => +new Date(b.date) - +new Date(a.date));
