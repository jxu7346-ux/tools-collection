import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  History,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
  Sticker,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "關於本站",
  description:
    "了解叮鈴百寶箱｜懶人工具中心的設計初衷、核心功能、本地儲存機制與目前收錄的一鍵複製工具。",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* 標題區 */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          叮鈴百寶箱｜懶人工具中心
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-300">
          關於本站
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          「叮鈴百寶箱」是一個專為日常溝通與懶人需求打造的「一鍵複製」工具中心。
          希望在你需要快速回覆職場訊息、傳送多語系祝福，或在 LINE、IG、Facebook
          等社群媒體使用貼圖與排版符號時，省去反覆打字與找圖的時間——打開網頁、點一下就能直接帶走。
        </p>
      </header>

      <div className="space-y-5">
        {/* 區塊 1：目前收錄的工具類型 */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-900">
            我們提供哪些工具？
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            目前站內主要聚焦在「文字複製」與「貼圖複製」兩大方向，並持續擴充中：
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <MessageSquareQuote className="h-4 w-4 text-emerald-700" />
                文字複製工具
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                包含台灣職場情境的「高情商回覆小抄」（婉拒、催進度、跨部門溝通、群組回覆），以及區分語氣與敬語的
                <strong>英文、日文、韓文祝福用語</strong>。
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Sticker className="h-4 w-4 text-emerald-700" />
                貼圖一鍵複製
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                整理節慶貼圖、顏文字與常用對話框素材，免下載、點選即可複製並直接貼上到
                LINE、Facebook、Instagram 等社群平台使用。
              </p>
            </div>
          </div>
        </section>

        {/* 區塊 2：核心特色（淡灰底做出與上方白底的層次對比） */}
        <section className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-900">核心特色</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
            <li>
              <strong className="font-medium text-slate-800">
                免登入・即開即用：
              </strong>
              不需要註冊帳號，所有「我的常用」釘選、最近複製紀錄與自訂語錄皆保存於你自己的瀏覽器本機（localStorage），不會上傳至伺服器。
            </li>
            <li>
              <strong className="font-medium text-slate-800">
                變數即時填空：
              </strong>
              文字模板支援 &#123;稱呼&#125;、&#123;對象&#125;、&#123;日期&#125; 等欄位即時替換與預覽，複製貼上前就能先核對好完整內容。
            </li>
            <li>
              <strong className="font-medium text-slate-800">
                跨裝置友善操作：
              </strong>
              採用乾淨簡潔的響應式版面，兼顧桌機工作效率與手機單手快速點擊複製。
            </li>
          </ul>
        </section>

        {/* 區塊 3：隱私與資料說明 + 站內導覽 */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                隱私與使用說明
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                本站整合文字模板、多語祝福、貼圖素材及各類實用工具，提供方便取用的內容資源。每項工具的相關介紹、使用方式與應用情境，也會持續整理於「部落格」中。
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5 border-t border-slate-100 pt-5">
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              <Wrench className="h-3.5 w-3.5" />
              瀏覽全部工具
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <BookOpen className="h-3.5 w-3.5 text-slate-500" />
              部落格
            </Link>

            <Link
              href="/"
              className="inline-flex items-center rounded-xl px-3 py-2 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            >
              回到首頁
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}