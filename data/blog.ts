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
    slug: "saehae-bok-mani-badeuseyo-daily-korean-quote",
    date: "2027-01-02",
    category: "每週一句韓文",
    title: "새해 복 많이 받으세요！2027新年快樂韓文怎麼說？",
    excerpt: `<div id="dailyKorean-1" class="space-y-4 text-sm leading-relaxed text-slate-600">
  <h2><i>새해 복 많이 받으세요！</i> 2027 韓文新年賀詞解析</h2>
  <p>
    <strong>새해 복 많이 받으세요</strong>（羅馬拼音：<strong>Saehae bok mani badeuseyo</strong>）的中文意思是「<strong>新年快樂！</strong>」或「<strong>祝你新年福氣滿滿、萬事如意！</strong>」，直譯則為「請多多接收新年的福氣」。轉眼間已經來到 <strong>2027 年</strong>，在這裡也祝大家新的一年新年快樂、萬事如意！這句話是韓國人在元旦或農曆春節最標準、最實用的韓文新年祝福語。
  </p>
  <p>
    在使用這句韓文賀詞時，可以根據對象調整語氣：對長輩、主管、同事或客戶，請使用最得體的敬語「<strong>새해 복 많이 받으세요</strong>」；如果是對關係很好的同輩朋友或晚輩，則可以改用較親切的半語「<strong>새해 복 많이 받아！</strong>（Saehae bok mani bada!）」。
  </p>
  <p>
    想看更多實用韓文新年祝福語、職場敬語與賀卡回覆範本？點選以下連結以探索更多韓文祝福模板。
  </p>
</div>`,
    link: "/tools/ko-wishes",
  },
  {
    slug: "akemashite-omedetou-gozaimasu-daily-japanese-quote",
    date: "2026-12-30",
    category: "每週一句日文",
    title: "明けましておめでとうございます！新年快樂日文怎麼說？正確用法與回覆解析",
    excerpt: `<div id="dailyJapanese-1" class="space-y-4 text-sm leading-relaxed text-slate-600">
  <h2><i>明けましておめでとうございます！</i> 日文新年賀詞解析</h2>
  <p>
    <strong>明けましておめでとうございます（あけましておめでとうございます）</strong> 的中文意思是「<strong>新年快樂！</strong>」或「<strong>恭賀新禧！</strong>」，是日本在元旦（1月1日）過後最標準、正式的日文新年祝福語。無論是傳給日本同事、客戶，或是在新年賀卡（年賀状）上使用都非常得體。
  </p>
  <p>
    使用這句日文祝福時有個小細節：它<strong>只能在跨年後（新的一年正式開始後）</strong>使用；如果是跨年前道別，則要改說「<strong>良いお年を（よいおとしを）</strong>」（祝您有個好年）。如果是對熟識的朋友或家人，也可以簡短說成較輕鬆的口語「<strong>あけおめ！</strong>」。
  </p>
  <p>
    想看更多實用日文新年祝福語、商用敬語與賀卡範本？點選以下連結以探索更多日文祝福模板。
  </p>
</div>`,
    link: "/tools/ja-wishes",
  },
  {
    slug: "youve-got-this-daily-english-quote",
    date: "2026-12-29",
    category: "每週一句英文",
    title: "You've got this！你可以的！實用英文打氣金句與用法解析",
    excerpt: `<div id="dailyEnglish-1" class="space-y-4 text-sm leading-relaxed text-slate-600">
  <h2><i>You've got this！</i> 英文打氣句型解析</h2>
  <p>
    <strong>You've got this！</strong> 的中文意思是「<strong>你可以的！</strong>」或「<strong>沒問題的！</strong>」，是日常口語中非常自然、親切的英文鼓勵句型，適合在考試、簡報、面試、比賽或挑戰新任務前為自己或他人加油打氣。
  </p>
  <p>
    在忙碌的工作與學習節奏中，別忘了適時替自己充電，也把這句充滿正能量的英文祝福傳給身邊需要信心的家人與朋友。
  </p>
  <p>
    想看更多英文鼓勵與節慶祝福語句型？點選以下連結以探索更多實用模板。
  </p>
</div>`,
    link: "/tools/en-wishes",
  },
  {
    slug: "how-to-use-festival-svg-stickers",
    date: "2026-12-28",
    category: "工具使用教學",
    title: "節慶 SVG 貼圖庫使用教學",
    excerpt: `<div id="festivalStickerIntroduction" class="space-y-6 text-sm leading-relaxed text-slate-600">
  <p>
    想在節日或日常聊天時快速丟出可愛的企鵝貼圖，又不想自己存圖床、怕外部連結失效？<strong>叮鈴百寶箱</strong>的<strong>SVG 貼圖庫</strong>採用純向量 SVG 渲染（免外部圖檔托管），搭配<strong>一鍵複製圖片</strong>、<strong>PNG 下載</strong>與<strong>100% 本地儲存</strong>，打開就能挑圖貼上。
  </p>

  <section class="space-y-2">
    <h2 class="text-base font-semibold text-slate-900">3 步驟完成一鍵複製與分享</h2>
    <ol class="list-decimal space-y-2 pl-5">
      <li>
        <strong>篩選或搜尋貼圖：</strong>透過分類標籤（如：農曆春節、聖誕節、中秋節、端午節、萬聖節、生日、日常祝福）或輸入關鍵字，快速找到合適的企鵝貼圖。
      </li>
      <li>
        <strong>一鍵複製圖片：</strong>點擊卡片上的「<strong>一鍵複製</strong>」，系統會將 SVG 轉為 PNG 寫入剪貼簿，可直接貼到 LINE、Threads、Dcard、Facebook 或 Instagram等社群媒體。若想搭配文案，可另按「<strong>短句</strong>」複製祝福語。
      </li>
      <li>
        <strong>改用 PNG 下載備援：</strong>若遇到部分 App 內建瀏覽器限制剪貼簿寫入圖片，可點選「<strong>PNG</strong>」下載後再手動傳送，或改用外部瀏覽器開啟。
      </li>
    </ol>
  </section>

  <section class="space-y-2">
    <h2 class="text-base font-semibold text-slate-900">進階功能：釘選常用、自訂貼圖</h2>
    <ul class="list-disc space-y-1.5 pl-5">
      <li><strong>加入常用（釘選）：</strong>點擊愛心圖示即可置頂常用貼圖，切換至「我的常用」也能集中取用。</li>
      <li><strong>新增／編輯／刪除自訂貼圖：</strong>可自行填寫名稱、分類、語氣標籤、短句與自訂 SVG，隨時修改或移除。</li>
      <li><strong>免登入本地保存：</strong>所有釘選與自訂貼圖皆保存在瀏覽器本機（<code>localStorage</code>），不會上傳至伺服器。</li>
    </ul>
  </section>

  <section class="space-y-2">
    <h2 class="text-base font-semibold text-slate-900">常見問題（FAQ）</h2>
    <div class="space-y-2.5">
      <div>
        <h3 class="font-semibold text-slate-800">Q1：為什麼部分 App 內建瀏覽器按「一鍵複製」會失敗？</h3>
        <p class="mt-0.5 text-slate-600">LINE、Instagram 或 Facebook 內建瀏覽器有時會封鎖剪貼簿寫入圖片；系統會自動改複製短句或提示改用外部瀏覽器與「PNG」下載。</p>
      </div>
      <div>
        <h3 class="font-semibold text-slate-800">Q2：純向量 SVG 轉 PNG 後，字體或細節會不會有差異？</h3>
        <p class="mt-0.5 text-slate-600">SVG 內的文字會依裝置可用字型呈現，跨平台貼上前可先快速預覽；若需要固定視覺效果，建議直接下載 PNG 確認。</p>
      </div>
      <div>
        <h3 class="font-semibold text-slate-800">Q3：換網域或清除瀏覽器資料後，自訂貼圖還在嗎？</h3>
        <p class="mt-0.5 text-slate-600"><code>localStorage</code> 依網域與裝置隔離，不會自動跨網域遷移；若使用無痕模式或清除站點快取，釘選與自訂紀錄便會一併重置。</p>
      </div>
    </div>
  </section>
</div>`,
    link: "/tools#sticker-copy",
  },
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
        <p class="mt-0.5 text-slate-600">所有新增工具與模板調整，都會同步整理於本站的<a href="/blog"><strong>部落格</strong></a>中，歡迎隨時回來查看最新內容。</p>
      </div>
    </div>
  </section>
</div>`,
    link: "/tools#word-copy",
  }
  
];