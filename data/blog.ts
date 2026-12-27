export interface BlogPost {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  link: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-use-the-tools",
    date: "2026-12-27",
    category: "工具使用教學",
    title: "文字模板複製工具使用教學",
    excerpt: `<div id="wordToolsIntroduction" class="space-y-6 text-sm leading-relaxed text-slate-600">
  <p>
    您是不是也常遇到「知道要回什麼，但懶得重打字」或「想用英文、日文、韓文祝賀，卻不確定怎麼寫」的情況？<strong>叮鈴百寶箱</strong>專為日常與職場溝通設計，集合<strong>高情商回覆小抄</strong>、<strong>英／日／韓祝福用語複製</strong>工具，主打<strong>免登入、即開即用、100% 本地儲存</strong>，只要 3 步驟就能把模板套用好直接貼上。
  </p>

  <section class="space-y-2">
    <h2 class="text-base font-semibold text-slate-900">這套文字模板複製工具適合誰？</h2>
    <ul class="list-disc space-y-1.5 pl-5">
      <li><strong>職場溝通族：</strong>需要快速婉拒需求、催進度、跨部門對齊或回覆群組訊息。</li>
      <li><strong>多語系祝福需求：</strong>想參考多國語言的節慶或情境是回覆模板。</li>
      <li><strong>社群經營與懶人用戶：</strong>想在 LINE、Facebook、Instagram等社群媒體，快速貼上現成文字省去構思內文時間。</li>
    </ul>
  </section>

  <section class="space-y-2">
    <h2 class="text-base font-semibold text-slate-900">3 步驟學會一鍵複製與 {變數} 即時填空</h2>
    <ol class="list-decimal space-y-2 pl-5">
      <li>
        <strong>搜尋或選擇情境分類：</strong>進入工具頁後，可直接輸入關鍵字（例如：<code>婉拒</code>、<code>催進度</code>、<code>Birthday</code>、<code>敬語</code>）或透過分類標籤篩選，快速找到最貼近您當下語氣的文字模板。
      </li>
      <li>
        <strong>點選卡片並填入 {變數}：</strong>點擊模板卡片，上方會展開對應的輸入框(如：{稱呼}、{對象} 或 {日期})；填寫後內容會即時預覽替換結果，不必複製出去再慢慢改字。
      </li>
      <li>
        <strong>一鍵複製、直接貼上：</strong>確認內容無誤後，按下「<strong>複製</strong>」按鈕即可存入剪貼簿，直接貼到 LINE、Email 或社群對話框中使用。外語模板也支援展開中文翻譯對照，確認意思再送出更安心。
      </li>
    </ol>
  </section>

  <section class="space-y-2">
    <h2 class="text-base font-semibold text-slate-900">進階小技巧：釘選常用、100% 本地儲存、自訂常用模板</h2>
    <ul class="list-disc space-y-1.5 pl-5">
      <li><strong>加入常用（釘選）：</strong>點擊卡片上的愛心圖示，就能把最常回覆的句子置頂排序，下次打開立刻找得到。</li>
      <li><strong>最近複製紀錄：</strong>系統會自動記錄您剛複製過的模板，方便重複取用或連續傳送給不同對象。</li>
      <li><strong>隱私安全免登入：</strong>所有釘選、自訂私人語錄與最近複製紀錄皆保存在您的瀏覽器本機（<code>localStorage</code>），不須註冊帳號，也不會上傳至伺服器。</li>
      <li><strong>自訂常用模板：</strong>除了本站提供的模板，使用者也可以自行自訂模板並加入最愛，自訂的內容同樣可以使用 {變數}功能，使用者可以依據需求自行新增數個{變數}，內容新增完後隨時可以修改內容或刪除。</li>
    </ul>
  </section>

  <section class="space-y-2">
    <h2 class="text-base font-semibold text-slate-900">常見問題（FAQ）</h2>
    <div class="space-y-2.5">
      <div>
        <h3 class="font-semibold text-slate-800">Q1：使用文字模板複製工具需要註冊或登入嗎？</h3>
        <p class="mt-0.5 text-slate-600">不需要。叮鈴百寶箱所有工具皆免登入即可免費使用。</p>
      </div>
      <div>
        <h3 class="font-semibold text-slate-800">Q2：為什麼換一台電腦或清除瀏覽器資料後，釘選紀錄不見了？</h3>
        <p class="mt-0.5 text-slate-600">為了保護隱私，所有個人化紀錄皆僅儲存於當前裝置的瀏覽器本機。若使用無痕模式或清除站點快取，紀錄便會一併重置。</p>
      </div>
      <div>
        <h3 class="font-semibold text-slate-800">Q3：哪裡可以看到新上線的模板或工具更新？</h3>
        <p class="mt-0.5 text-slate-600">所有新增工具與模板調整，都會同步整理於本站的<strong>更新日誌</strong>與<strong>部落格</strong>中，歡迎隨時回來查看最新內容。</p>
      </div>
    </div>
  </section>
</div>`,
    link: "/tools#word-copy",
  },
];