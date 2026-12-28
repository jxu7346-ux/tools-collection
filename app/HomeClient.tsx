"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  History,
  MessageSquareQuote,
  Search,
  Sparkles,
  Sticker,
  Wrench,
} from "lucide-react";
import type { ToolItem } from "@/data/tools";

interface HomeClientProps {
  tools: ToolItem[];
  stickers: ToolItem[];
  allTools: ToolItem[];
  changelogHref?: string;
  blogHref?: string;
}

function AdSlot({
  slotId,
  label,
  className = "",
}: {
  slotId: string;
  label: string;
  className?: string;
}) {
  return (
    <aside
      data-ad-slot={slotId}
      aria-label={label}
      className={`flex items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/80 px-3 text-center text-xs text-slate-400 ${className}`}
    >
      <div>
        <p className="font-medium text-slate-500">{label}</p>
        <p className="mt-0.5 text-[11px]">AdSense Slot: {slotId}</p>
      </div>
    </aside>
  );
}

export default function HomeClient({
  tools,
  stickers,
  allTools,
  changelogHref = "/changelog",
  blogHref = "/blog",
}: HomeClientProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const combinedTools = useMemo(() => {
    if (allTools.length > 0) return allTools;
    return [...tools, ...stickers];
  }, [allTools, tools, stickers]);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return combinedTools.filter((item) => {
      return (
        item.title.toLowerCase().includes(trimmedQuery) ||
        item.category.toLowerCase().includes(trimmedQuery) ||
        item.description.toLowerCase().includes(trimmedQuery) ||
        item.slug.toLowerCase().includes(trimmedQuery) ||
        item.tags.some((tag) => tag.toLowerCase().includes(trimmedQuery))
      );
    });
  }, [combinedTools, trimmedQuery]);

  const primaryStickerTool = stickers[0];

  return (
    <div className="mx-auto max-w-7xl overflow-x-clip px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
      {/* <AdSlot
        slotId="home-top-banner-728x90"
        label="Google AdSense 頂部橫幅"
        className="mb-6 min-h-[72px] w-full sm:min-h-[90px]"
      /> */}

      {/* Section 1：乾淨俐落的主搜尋區（白底＋單一淡綠徽章） */}
      <section
        aria-label="首頁搜尋與標題"
        className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
      >

        
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            免登入・100% 本地儲存・一鍵複製
        </div>

        <h1 className="mt-1.5 font-bold text-[36px] leading-relaxed text-slate-900">
          專為懶人打造的免費實用工具與資源庫｜簡單複製，立即使用
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">簡單操作即可使用</p>

        <div className="relative mt-4">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋工具名稱、分類或標籤（例如：高情商、日文、韓文、貼圖、免登入...）"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-20 text-sm text-slate-800 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-2 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 hover:bg-slate-200/70 hover:text-slate-800"
            >
              清除
            </button>
          )}
        </div>

        {trimmedQuery && (
          <div className="mt-4 border-t border-slate-100 pt-4">
            <div className="mb-2.5 flex items-center justify-between text-xs text-slate-500">
              <span>搜尋結果（{searchResults.length} 項）</span>
              <a
                href="/tools"
                className="font-medium text-emerald-700 hover:underline"
              >
                前往所有工具
              </a>
            </div>

            {searchResults.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center text-sm text-slate-600">
                <p>
                  暫時找不到符合的工具。試試其他關鍵字或前往{" "}
                  <a
                    href="/tools"
                    className="font-semibold text-emerald-700 underline underline-offset-2"
                  >
                    所有工具
                  </a>{" "}
                  查看是否有符合您所需的工具。
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((item) => (
                  <Link
                    key={item.slug}
                    href={item.href}
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 transition hover:border-slate-300 hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          {item.category}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {item.status === "coming_soon" ? "即將推出" : "可用"}
                        </span>
                      </div>
                      <h2 className="mt-2 text-sm font-semibold text-slate-900 group-hover:text-emerald-700">
                        {item.title}
                      </h2>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs font-medium text-emerald-700">
                      <span>開啟工具</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-5">
          {/* Section 2：極淡灰底做出與主視覺的輕微對比 */}
          <section
            aria-label="一鍵複製工具介紹"
            className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 sm:p-6"
          >
            <h2 className="text-base font-semibold text-slate-900">
              為懶人與日常溝通打造的「一鍵複製」工具站
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              這個網站主要是方便大家一鍵複製，讓懶人也能在聊天、回訊息或發貼文時快速套用現成內容，省去反覆打字與思考內容的時間。您可以直接從文字回覆與祝福模板出發、切到貼圖素材頁快速取用或是甚至自行創作所需模板。
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                href="/tools#word-copy"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
              >
                <MessageSquareQuote className="h-4 w-4" />
                文字複製工具
                <ArrowRight className="h-4 w-4" />
              </Link>

              {primaryStickerTool && (
                <Link
                  href={primaryStickerTool.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <Sticker className="h-4 w-4 text-slate-500" />
                  {primaryStickerTool.title}
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              )}
            </div>
          </section>

          {/* Section 3：白底區塊＋內嵌淺灰卡片，視覺平穩統一 */}
          <section
            aria-label="更新日誌與部落格"
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <h2 className="text-base font-semibold text-slate-900">
              最新動態與部落格
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              所有新增模板、功能調整與站內更新內容，皆會在部落格中整理公布；想了解相關內容可以直接前往以下頁面查看。
            </p>

            <div className="mt-4 ">
              

              <Link
                href={blogHref}
                className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-emerald-300 hover:bg-white"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 transition group-hover:border-emerald-200 group-hover:text-emerald-700">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700">
                      部落格
                    </p>
                    <p className="text-xs text-slate-500">
                      工具相關內容及情境使用教學
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700" />
              </Link>
            </div>
          </section>

          {/* Section 4：淡灰底呼應 Section 2，形成白／灰／白／灰的舒服節奏 */}
          <section
            id="all-tools"
            aria-label="所有工具連結"
            className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  所有工具一覽
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  以下為目前收錄的全部工具入口，點選即可前往使用：
                </p>
              </div>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600">
                共 {combinedTools.length} 項
              </span>
            </div>

            <div className="mt-4">
              <Link
                href="/tools"
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition group-hover:bg-emerald-50 group-hover:text-emerald-700">
                    <Wrench className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700">
                      全部工具
                    </p>
                    <p className="text-xs text-slate-500">
                      前往查看所有可用工具與分類
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700" />
              </Link>
            </div>
          </section>

          <footer className="rounded-2xl border border-slate-200/60 bg-slate-50/50 p-4 text-xs leading-relaxed text-slate-400">
            本站提供之工具、多語祝福模板與貼圖素材僅供日常交流與排版參考，釘選與最近複製紀錄均儲存於瀏覽器本機（localStorage），不會上傳至伺服器。
          </footer>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
      {/*     <AdSlot
            slotId="home-sidebar-300x250"
            label="Google AdSense 側欄方塊"
            className="min-h-[250px] w-full"
          /> */}

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              快速索引
            </h2>
            <ul className="mt-2.5 space-y-1 text-xs">
              {combinedTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={tool.href}
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-slate-600 transition hover:bg-slate-50 hover:text-emerald-700"
                  >
                    <span className="truncate font-medium">{tool.title}</span>
                    <FileText className="h-3.5 w-3.5 shrink-0 text-slate-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}