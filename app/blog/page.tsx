import type { Metadata } from "next";
import { BLOG_POSTS } from "@/data/blog";
import BlogPostsClient from "./BlogPostsClient";

export const metadata: Metadata = {
  title: "部落格",
  description: "職場溝通技巧、多語系祝福用語教學與工具使用攻略。",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-300">部落格</h1>
        <p className="mt-1 text-sm text-slate-600">
          定期更新與本站工具相關內容。
        </p>
      </header>

      <BlogPostsClient posts={BLOG_POSTS} />
    </div>
  );
}