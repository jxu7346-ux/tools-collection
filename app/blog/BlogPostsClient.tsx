"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { BlogPost } from "@/data/blog";


interface BlogPostsClientProps {
  posts: BlogPost[];
}

export default function BlogPostsClient({ posts }: BlogPostsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const categories = useMemo(
    () => Array.from(new Set(posts.map((post) => post.category))),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "all" || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.date.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q)
      );
    });
  }, [posts, selectedCategory, query]);

  return (
    <>
      <div className="mb-5 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜尋文章標題、分類或關鍵字..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-20 text-sm text-slate-800 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-2 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              清除
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="依分類篩選文章">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              selectedCategory === "all"
                ? "bg-emerald-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
            }`}
          >
            全部 ({posts.length})
          </button>
          {categories.map((category) => {
            const count = posts.filter((p) => p.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  selectedCategory === category
                    ? "bg-emerald-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            找不到符合的文章，試試其他關鍵字或切換分類。
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(post.category)}
                  className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {post.category}
                </button>
                <time dateTime={post.date}>{post.date}</time>
              </div>
              <h2 className="mt-4 mb-4 text-xl font-semibold text-slate-900">
                {post.title}
              </h2>
              <div className="mt-1.5 flex flex-col gap-4 text-sm leading-relaxed text-slate-600">
                <div dangerouslySetInnerHTML={{ __html: post.excerpt }} />
                <Link
                  href={post.link}
                  className="group inline-flex items-center gap-1 text-xs text-slate-400 transition-colors hover:text-emerald-700"
                >
                  <span>點我查看更多相關內容</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700" />
                </Link>
              </div>
            </article>
          ))
        )}
      </div>
    </>
  );
}