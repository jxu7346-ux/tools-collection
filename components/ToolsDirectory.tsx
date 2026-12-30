import Link from "next/link";
import { STICKERS, TOOLS, SVG_EDITOR} from "@/data/tools";
import { MessageSquareQuote,Sticker,Toolbox} from "lucide-react";


export function ToolsDirectory() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6">
        <div className="flex gap-2 items-center">
          <Toolbox className="h-4 w-4" />
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-300">所有工具</h1>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          免登入、開箱即用，持續新增各種可複製工具。
        </p>
      </header>
  {/* 文字複製*/}
  <h2 id="word-copy"
  className="mt-10 mb-4 scroll-mt-24 flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-300">
    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
      <MessageSquareQuote className="h-4 w-4" />
    </span>
    文字複製工具
  </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => {
          const isReady = tool.status === "active";
          return (
            <article
              key={tool.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                    {tool.category}
                  </span>
                  {!isReady && (
                    <span className="inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                      即將推出
                    </span>
                  )}
                </div>
                <h2 className="mt-2.5 text-base font-semibold text-slate-900">
                  {tool.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {tool.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="flex flex-wrap gap-1">
                  {tool.tags.map((tag) => (
                    <span key={tag} className="text-[11px] text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
                {isReady ? (
                  <Link
                    href={tool.href}
                    className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    前往使用
                  </Link>
                ) : (
                  <span className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-400">
                    建置中
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>


  {/* 貼圖複製*/}
  <h2  id="sticker-copy" className="mt-10 mb-4 scroll-mt-24 flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-300">
    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
    <Sticker className="h-4 w-4" />
  </span>貼圖複製工具</h2>
     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STICKERS.map((tool) => {
          const isReady = tool.status === "active";
          return (
            <article
              key={tool.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                    {tool.category}
                  </span>
                  {!isReady && (
                    <span className="inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                      即將推出
                    </span>
                  )}
                </div>
                <h2 className="mt-2.5 text-base font-semibold text-slate-900">
                  {tool.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {tool.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="flex flex-wrap gap-1">
                  {tool.tags.map((tag) => (
                    <span key={tag} className="text-[11px] text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
                {isReady ? (
                  <Link
                    href={tool.href}
                    className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    前往使用
                  </Link>
                ) : (
                  <span className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-400">
                    建置中
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>


        {/* SVG編輯工具*/}
  <h2  id="sticker-copy" className="mt-10 mb-4 scroll-mt-24 flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-300">
    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
    <Sticker className="h-4 w-4" />
  </span>SVG 向量貼圖繪製與匯出工具</h2>
     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SVG_EDITOR.map((tool) => {
          const isReady = tool.status === "active";
          return (
            <article
              key={tool.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                    {tool.category}
                  </span>
                  {!isReady && (
                    <span className="inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                      即將推出
                    </span>
                  )}
                </div>
                <h2 className="mt-2.5 text-base font-semibold text-slate-900">
                  {tool.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {tool.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="flex flex-wrap gap-1">
                  {tool.tags.map((tag) => (
                    <span key={tag} className="text-[11px] text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
                {isReady ? (
                  <Link
                    href={tool.href}
                    className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    前往使用
                  </Link>
                ) : (
                  <span className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-400">
                    建置中
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

    </div>
  );
}