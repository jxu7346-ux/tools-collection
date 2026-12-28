import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "聯絡我們",
  description: "回報問題、建議新增回覆模板或洽詢合作。",
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-300">聯絡我們</h1>
      <p className="mt-2 text-sm text-slate-600">
        有新的職場情境想許願、發現錯字，或有廣告與版權相關問題，歡迎透過以下方式聯繫。
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-slate-900">電子郵件</h2>
          <p className="mt-2 text-sm text-slate-700">
            請寄信至{" "}
            <a
              href="mailto:jxu7346@gmail.com"
              className="font-medium text-emerald-700 underline underline-offset-2"
            >
              jxu7346@gmail.com
            </a>
          </p>
          <p className="mt-1 text-xs text-slate-500">建議確切標明主旨以利加速處理。</p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-slate-900">送出前小提醒</h2>
          <p className="mt-2 text-sm text-slate-700">
            請勿在信件中附上客戶機密、帳密或敏感個資；若涉及資料處理說明，可先參閱{" "}
            <Link href="/privacy" className="font-medium text-emerald-700 underline">
              隱私權政策
            </Link>
            。
          </p>
        </section>
      </div>
    </article>
  );
}