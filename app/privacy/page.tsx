import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "隱私權政策",
  description: "說明本機儲存機制、剪貼簿與貼圖處理方式，以及第三方廣告 Cookie 說明。",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-300">隱私權政策</h1>
      <p className="mt-2 text-xs text-slate-500">最後更新：2026 年 12 月</p>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-semibold text-slate-900">1. 免登入與本機儲存</h2>
          <p className="mt-2">
            本站無需註冊帳號。您的釘選清單（localStorage）、自訂私人語錄及自訂 SVG 貼圖皆僅留存在您的裝置瀏覽器中，不會自動上傳至本站伺服器或後端資料庫，除您本人所在之瀏覽器外，其他訪客亦無法瀏覽。
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-semibold text-slate-900">2. 剪貼簿、圖片轉換與本機處理</h2>
          <p className="mt-2">
            點擊「一鍵複製」或「複製圖片」時，僅會於您的瀏覽器本機將所選文字或圖片（含自訂 SVG 轉製之 PNG）寫入系統剪貼簿；使用「下載 PNG」功能亦於前端直接產生檔案供您下載，不會經過本站伺服器儲存或轉傳。
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-semibold text-slate-900">3. Cookie 與廣告服務</h2>
          <p className="mt-2">
            若啟用 Google AdSense 或流量分析工具，第三方服務供應商可能依其隱私權政策使用 Cookie 或類似技術來衡量成效、提供個人化或非個人化廣告。您可隨時透過瀏覽器設定管理或停用 Cookie。
          </p>
        </section>
      </div>
    </article>
  );
}