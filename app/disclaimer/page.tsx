import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "免責聲明",
  description:
    "本站各項文字與貼圖複製工具之使用說明、AI 輔助內容性質、智慧財產權歸屬與責任限制。",
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-300">免責聲明</h1>
      <p className="mt-2 text-xs text-slate-500">最後更新：2026 年 12 月</p>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-semibold text-slate-900">1. 工具性質與 AI 輔助生成內容說明</h2>
          <p className="mt-2">
            本站提供之高情商回覆小抄、英文／日文／韓文祝福用語模板、變數替換工具及節慶貼圖庫，皆僅供日常溝通、職場協作、社群分享與草擬參考，不構成法律、HR、心理諮商、語言認證或正式合約建議。本站部分內建文字模板及企鵝節慶貼圖之 SVG 版本，係透過 AI 輔助生成或由站方原創繪製後再以 AI 協助轉製，內容可能存在語氣差異、翻譯不精準或細節誤差。實際寄出或公開發布前，請依對象關係、文化禮儀、公司規範與情境自行審閱調整。
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-semibold text-slate-900">2. 使用者自訂內容與上傳 SVG 之權責</h2>
          <p className="mt-2">
            本站文字複製工具與貼圖複製工具開放使用者自行新增文字語錄，或貼上／上傳自訂 SVG 字串以利於本機轉換與一鍵複製至第三方社群平台（如 LINE、Facebook、Instagram、Threads 等）。使用者貼上、新增或上傳之任何文字與 SVG 內容，均僅於使用者瀏覽器本機處理與暫存，本站伺服器不會收集、審核或儲存。請使用者確保所上傳或貼上的內容具有合法使用權或授權，且未侵害第三人之著作權、商標權或其他合法權益；如因使用者自行提供或對外散布之內容衍生任何侵權或法律爭議，概由使用者自行承擔全部責任。
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-semibold text-slate-900">3. 本機儲存、備份與複製相容性風險</h2>
          <p className="mt-2">
            本站各工具之釘選紀錄、自訂語錄及自訂 SVG 貼圖均儲存於您的瀏覽器本機（localStorage）。清除瀏覽器快取與資料、使用無痕模式或更換裝置，皆可能導致資料遺失，建議重要內容自行另存備份。此外，部分行動裝置或 App 內建瀏覽器可能限制剪貼簿直接寫入圖片功能，如遇無法複製圖片之情形，請改用外部瀏覽器開啟或使用下載 PNG 功能替代。
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-semibold text-slate-900">4. 外部平台、連結與廣告</h2>
          <p className="mt-2">
            本站可能顯示第三方廣告（如 Google AdSense）或連向外部網站，其內容、隱私政策與安全性均由各該第三方負責，本站不作明示或默示擔保。使用者將本站文字或貼圖複製並張貼至 LINE、Facebook、Instagram 等外部社群媒體時，亦應自行遵守各該平台之服務條款與社群守則。
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-base font-semibold text-slate-900">5. 圖片使用限制（禁止商用與違法用途）</h2>
          <p className="mt-2">
            本站提供之內建貼圖及所有圖片素材，僅限個人非商業性之日常交流與社群分享使用，嚴禁未經站方書面授權之任何商業用途（包括但不限於販售、轉售、印製商品、廣告宣傳或作為營利專案素材），亦不得用於任何違反法令、公序良俗或侵害他人權益之場所與用途。如因違規使用衍生任何法律責任或損害賠償，概由使用者自行承擔。
          </p>
        </section>
      </div>
    </article>
  );
}