// src/data/posts.ts
export type Post = {
slug: string;
title: string;
excerpt: string;
date: string;
readingTime?: string;
tags?: string[];
category?: string;
cover?: string;
comments?: number;
// Optional long content if you want to render more on the post page
content?: string;
};

export const posts: Post[] = [
{
slug: "daily-quran-routine",
title: "Importance Of Islamic Lunar Calendar",
excerpt:
"The Islamic calendar is used by Muslims worldwide. They may live their day-to-day lives by the Gregorian calendar, but the Islamic lunar months shape worship and spiritual milestones.",
date: "2025-08-21",
readingTime: "4 min read",
tags: ["Qur’an", "Habits", "Spirituality"],
category: "Lifestyle",
cover: "/images/routine.jpg",
comments: 0,
content:
"Longer article content goes here… Explain the Islamic lunar calendar, why it matters, how it’s used for worship (Ramadan, Hajj, etc.). You can replace this with real content later.",
  },
  {
    slug: "calculate-islamic-birth-date",
    title: "How to Calculate Your Islamic Birth Date?",
    excerpt:
      "With most of the world following the Gregorian calendar, many Muslims forget—or are unaware—of the significant days connected to the Hijri calendar. Here’s a simple way to find your Islamic birth date.",
    date: "2025-08-20",
    readingTime: "5 min read",
    tags: ["Hifz", "Memory"],
    category: "Lifestyle",
    cover: "/images/memorize.jpg",
    comments: 1,
    content:
      "Step‑by‑step method to find your Islamic birth date. Add screenshots, examples, or a small calculator later.",
  },
  {
    slug: "what-is-muharram",
    title: "What Is Muharram In Islam?",
    excerpt:
      "“Lo! The number of months with Allah is twelve months by Allah’s ordinance in the day that He created the heavens and the earth.” Why Muharram is sacred and how we observe it.",
    date: "2025-08-13",
    readingTime: "6 min read",
    tags: ["Qur’an", "Tafakkur", "Focus"],
    category: "History",
    cover: "/images/reshan.jpg",
    comments: 2,
    content:
      "Overview of Muharram’s significance, historical context, and recommended acts.",
  },
];

export const getAllPosts = () =>
  [...posts].sort((a, b) => +new Date(b.date) - +new Date(a.date));

export const getPostBySlug = (slug: string) =>
  posts.find((p) => p.slug === slug);

export const getAllSlugs = () => posts.map((p) => p.slug);
