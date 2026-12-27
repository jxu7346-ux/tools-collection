import type { Metadata } from "next";
import { UPDATES } from "@/data/updates";

export const metadata: Metadata = {
  title: "更新日誌",
  description: "記錄網站功能改版、新工具上線與模板庫更新歷程。",
};


export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">更新日誌</h1>
        <p className="mt-1 text-sm text-slate-600">
          每次新增工具頁面、擴充語錄庫或調整介面都會記錄於此。
        </p>
      </header>

      <div className="space-y-4">
        {UPDATES.map((entry) => (
          <section
            key={entry.version}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                {entry.version}
              </span>
              <time dateTime={entry.date} className="text-xs text-slate-500">
                {entry.date}
              </time>
            </div>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
              {entry.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}