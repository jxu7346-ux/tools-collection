export type StickerCategory =
  | "christmas"
  | "newyear"
  | "lunar"
  | "midautumn"
  | "daily"
  | "dragonboat"
  | "halloween"
  | "birthday"
  | "milestone"
  | "fathersday"
  | "mothersday"
  | "valentine"
  | "seasonal";

export interface FestivalSticker {
  id: string;
  category: StickerCategory;
  categoryLabel: string;
  tone: string;
  title: string;
  caption?: string;
  svg: string; // 原創 SVG 字串（確保同源、零 CORS 汙染 Canvas）
  imageUrl?: string; // 獨立 PNG 路徑（優先用於一鍵複製，避免九宮格 viewBox 裁切誤差）
  isCustom?: boolean;
}

export interface StickerCategoryOption {
  id: "all" | "pinned" | StickerCategory;
  label: string;
}

export const STICKER_CATEGORIES: StickerCategoryOption[] = [
  { id: "all", label: "全部節慶" },
  { id: "pinned", label: "我的常用" },
  { id: "christmas", label: "聖誕節" },
  { id: "newyear", label: "跨年／元旦" },
  { id: "lunar", label: "農曆春節" },
  { id: "midautumn", label: "中秋節" },
  { id: "dragonboat", label: "端午節" },
  { id: "halloween", label: "萬聖節" },
  { id: "birthday", label: "生日" },
  { id: "daily", label: "日常祝福" },
];

const PENGUIN_BASE_PATH = "/stickers/penguin";

function makePenguinSvg(fileName: string): string {
  const href = `${PENGUIN_BASE_PATH}/${encodeURIComponent(fileName)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><image href="${href}" width="512" height="512" preserveAspectRatio="xMidYMid meet" /></svg>`;
}

export const BUILTIN_FESTIVAL_STICKERS: FestivalSticker[] = [
  {
    id: "penguin-goodmorning-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "元氣早安",
    title: "早安企鵝（向量版）",
    caption: "早安！新的一天加油 ☀️",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="208" cy="218" r="3.5" fill="#ffffff"/>
      <circle cx="296" cy="218" r="3.5" fill="#ffffff"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 晨光太陽與咖啡杯 -->
      <circle cx="408" cy="140" r="28" fill="#facc15"/>
      <rect x="218" y="346" width="76" height="58" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="6"/>
      <path d="M294 358 Q314 358 314 376 Q314 392 294 392" fill="none" stroke="#d97706" stroke-width="6"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">早安！</text>
    </svg>`,
  },
  {
    id: "penguin-goodnight-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "安穩柔和",
    title: "晚安企鵝（向量版）",
    caption: "晚安，做個好夢 🌙",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <path d="M196 222 Q212 232 226 222" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
      <path d="M286 222 Q300 232 316 222" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 月亮與睡帽 -->
      <path d="M406 106 A30 30 0 1 0 426 154 A22 22 0 1 1 406 106 Z" fill="#facc15"/>
      <path d="M180 342 L332 342 L344 406 L168 406 Z" fill="#6366f1" rx="10"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">晚安好夢！</text>
    </svg>`,
  },
  {
    id: "penguin-thanks-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "真誠感謝",
    title: "謝謝你企鵝（向量版）",
    caption: "超感謝你！💐",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <path d="M196 222 Q212 204 226 222" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <path d="M286 222 Q300 204 316 222" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 花束 -->
      <circle cx="232" cy="348" r="22" fill="#fb7185"/>
      <circle cx="280" cy="348" r="22" fill="#f472b6"/>
      <circle cx="256" cy="332" r="22" fill="#facc15"/>
      <polygon points="216,356 296,356 256,412" fill="#4ade80"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">謝謝你！</text>
    </svg>`,
  },
  {
    id: "penguin-fighting-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "熱血打氣",
    title: "加油企鵝（向量版）",
    caption: "一定可以的，加油！💪",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="208" cy="218" r="3.5" fill="#ffffff"/>
      <circle cx="296" cy="218" r="3.5" fill="#ffffff"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 應援旗 -->
      <line x1="382" y1="240" x2="382" y2="412" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
      <polygon points="386,246 462,276 386,306" fill="#ef4444"/>
      <text x="412" y="285" text-anchor="middle" font-size="24" font-weight="700" fill="#facc15">GO</text>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">加油加油！</text>
    </svg>`,
  },
  {
    id: "penguin-sorry-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "抱歉可愛",
    title: "拍謝企鵝（向量版）",
    caption: "歹勢啦，下次請你喝飲料 🙏",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 汗滴與合掌 -->
      <path d="M356 186 Q368 206 356 220 Q344 206 356 186 Z" fill="#38bdf8"/>
      <path d="M256 328 L224 388 L256 404 L288 388 Z" fill="#fef3c7" stroke="#f59e0b" stroke-width="5"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">拍謝啦！</text>
    </svg>`,
  },
  {
    id: "penguin-missing-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "思念溫柔",
    title: "想你了企鵝（向量版）",
    caption: "好想你喔！💭",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 思念泡泡與粉紅愛心 -->
      <circle cx="364" cy="150" r="10" fill="#fce7f3" stroke="#f472b6" stroke-width="4"/>
      <circle cx="394" cy="118" r="28" fill="#fdf2f8" stroke="#f472b6" stroke-width="4"/>
      <text x="394" y="128" text-anchor="middle" font-size="26" fill="#ec4899">♥</text>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">想你了！</text>
    </svg>`,
  },
  {
    id: "penguin-ok-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "俐落安心",
    title: "沒問題企鵝（向量版）",
    caption: "交給我，沒問題！👌",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 徽章 -->
      <circle cx="394" cy="354" r="38" fill="#10b981"/>
      <text x="394" y="365" text-anchor="middle" font-size="30" font-weight="700" fill="#ffffff">OK</text>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">沒問題！</text>
    </svg>`,
  },
  {
    id: "penguin-waiting-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "耐心等候",
    title: "等你喔企鵝（向量版）",
    caption: "慢慢來，我等你 ⏳",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 沙漏 -->
      <polygon points="368,314 428,314 398,358" fill="#e0f2fe" stroke="#0284c7" stroke-width="6"/>
      <polygon points="368,402 428,402 398,358" fill="#e0f2fe" stroke="#0284c7" stroke-width="6"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">等你喔！</text>
    </svg>`,
  },
  {
    id: "penguin-celebrate-svg",
    category: "milestone",
    categoryLabel: "人生里程碑",
    tone: "歡呼慶祝",
    title: "恭喜恭喜企鵝（向量版）",
    caption: "太棒了，恭喜你！🎉",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <path d="M196 222 Q212 204 226 222" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <path d="M286 222 Q300 204 316 222" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 禮砲 -->
      <polygon points="94,394 148,328 178,368" fill="#f59e0b"/>
      <circle cx="152" cy="306" r="8" fill="#ef4444"/>
      <circle cx="182" cy="316" r="8" fill="#3b82f6"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">恭喜恭喜！</text>
    </svg>`,
  },
  {
    id: "penguin-graduation-svg",
    category: "milestone",
    categoryLabel: "人生里程碑",
    tone: "榮耀祝福",
    title: "畢業快樂企鵝（向量版）",
    caption: "畢業快樂，前程似錦 🎓",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 學士帽與證書 -->
      <polygon points="256,94 374,136 256,178 138,136" fill="#1e293b"/>
      <line x1="352" y1="144" x2="366" y2="196" stroke="#facc15" stroke-width="6"/>
      <rect x="218" y="346" width="76" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="5"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">畢業快樂！</text>
    </svg>`,
  },
  {
    id: "penguin-moving-svg",
    category: "milestone",
    categoryLabel: "人生里程碑",
    tone: "溫馨入厝",
    title: "喬遷之喜企鵝（向量版）",
    caption: "新居落成，幸福滿滿 🏡",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 小房子 -->
      <polygon points="396,294 344,344 448,344" fill="#ef4444"/>
      <rect x="358" y="344" width="76" height="62" fill="#fef3c7" stroke="#b45309" stroke-width="5"/>
      <rect x="384" y="366" width="24" height="40" fill="#b45309"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">喬遷之喜！</text>
    </svg>`,
  },
  {
    id: "penguin-career-svg",
    category: "milestone",
    categoryLabel: "人生里程碑",
    tone: "專業祝賀",
    title: "榮升恭喜企鵝（向量版）",
    caption: "升遷大吉，步步高升 📈",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 領帶 -->
      <polygon points="256,304 238,332 256,412 274,332" fill="#2563eb"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">恭喜升遷！</text>
    </svg>`,
  },
  {
    id: "penguin-wedding-svg",
    category: "milestone",
    categoryLabel: "人生里程碑",
    tone: "浪漫祝福",
    title: "新婚快樂企鵝（向量版）",
    caption: "百年好合，甜甜蜜蜜 💍",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 雙戒指 -->
      <circle cx="234" cy="368" r="26" fill="none" stroke="#f59e0b" stroke-width="9"/>
      <circle cx="278" cy="368" r="26" fill="none" stroke="#fbbf24" stroke-width="9"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">新婚快樂！</text>
    </svg>`,
  },
  {
    id: "penguin-motherday-svg",
    category: "mothersday",
    categoryLabel: "母親節",
    tone: "感恩暖心",
    title: "母親節快樂企鵝（向量版）",
    caption: "媽咪辛苦了，母親節快樂 🌷",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 康乃馨 -->
      <line x1="392" y1="326" x2="392" y2="412" stroke="#16a34a" stroke-width="8" stroke-linecap="round"/>
      <circle cx="392" cy="316" r="28" fill="#f43f5e"/>
      <circle cx="374" cy="306" r="14" fill="#fb7185"/>
      <circle cx="410" cy="306" r="14" fill="#fb7185"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">母親節快樂！</text>
    </svg>`,
  },
  {
    id: "penguin-fatherday-svg",
    category: "fathersday",
    categoryLabel: "父親節",
    tone: "穩重敬愛",
    title: "父親節快樂企鵝（向量版）",
    caption: "爸爸辛苦了，父親節快樂 👔",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 墨鏡與勳章 -->
      <rect x="180" y="204" width="66" height="30" rx="8" fill="#0f172a"/>
      <rect x="266" y="204" width="66" height="30" rx="8" fill="#0f172a"/>
      <line x1="246" y1="216" x2="266" y2="216" stroke="#0f172a" stroke-width="6"/>
      <circle cx="256" cy="364" r="24" fill="#facc15" stroke="#d97706" stroke-width="5"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">父親節快樂！</text>
    </svg>`,
  },
  {
    id: "penguin-valentine-svg",
    category: "valentine",
    categoryLabel: "情人節",
    tone: "甜度爆表",
    title: "情人節快樂企鵝（向量版）",
    caption: "情人節快樂，只喜歡你 🍫",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 巧克力禮盒 -->
      <rect x="204" y="336" width="104" height="72" rx="12" fill="#78350f"/>
      <circle cx="232" cy="360" r="11" fill="#f472b6"/>
      <circle cx="280" cy="360" r="11" fill="#fde047"/>
      <circle cx="232" cy="388" r="11" fill="#fde047"/>
      <circle cx="280" cy="388" r="11" fill="#f472b6"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">情人節快樂！</text>
    </svg>`,
  },
  {
    id: "penguin-newyear-svg",
    category: "newyear",
    categoryLabel: "跨年元旦",
    tone: "倒數狂歡",
    title: "跨年快樂企鵝（向量版）",
    caption: "新年新氣象，一起倒數 🥂",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 煙火 -->
      <circle cx="110" cy="140" r="6" fill="#facc15"/>
      <line x1="110" y1="122" x2="110" y2="158" stroke="#facc15" stroke-width="4"/>
      <line x1="92" y1="140" x2="128" y2="140" stroke="#facc15" stroke-width="4"/>
      <circle cx="402" cy="144" r="6" fill="#38bdf8"/>
      <line x1="402" y1="126" x2="402" y2="162" stroke="#38bdf8" stroke-width="4"/>
      <line x1="384" y1="144" x2="420" y2="144" stroke="#38bdf8" stroke-width="4"/>
      <!-- 氣球 -->
      <ellipse cx="398" cy="348" rx="26" ry="34" fill="#ec4899"/>
      <line x1="398" y1="382" x2="398" y2="426" stroke="#94a3b8" stroke-width="4"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">跨年快樂！</text>
    </svg>`,
  },
  {
    id: "penguin-winter-svg",
    category: "seasonal",
    categoryLabel: "季節問候",
    tone: "保暖貼心",
    title: "天冷保暖企鵝（向量版）",
    caption: "降溫了，記得穿暖一點 🧣",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 圍巾 -->
      <rect x="174" y="294" width="164" height="32" rx="14" fill="#0284c7"/>
      <rect x="292" y="322" width="32" height="68" rx="10" fill="#0369a1"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">記得保暖！</text>
    </svg>`,
  },
  {
    id: "penguin-summer-svg",
    category: "seasonal",
    categoryLabel: "季節問候",
    tone: "清涼消暑",
    title: "夏天消暑企鵝（向量版）",
    caption: "好熱喔，記得多喝水 🍉",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 西瓜片 -->
      <path d="M202 350 Q256 416 310 350 Z" fill="#f43f5e" stroke="#22c55e" stroke-width="10"/>
      <circle cx="242" cy="364" r="4" fill="#1e293b"/>
      <circle cx="268" cy="364" r="4" fill="#1e293b"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">清涼消暑！</text>
    </svg>`,
  },
  {
    id: "penguin-travel-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "旅途平安",
    title: "旅途愉快企鵝（向量版）",
    caption: "一路順風，玩得開心 🧳",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 行李箱 -->
      <rect x="366" y="338" width="66" height="82" rx="10" fill="#0ea5e9"/>
      <path d="M384 338 L384 320 L414 320 L414 338" fill="none" stroke="#334155" stroke-width="6"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">旅途愉快！</text>
    </svg>`,
  },
  {
    id: "penguin-health-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "關懷康復",
    title: "早日康復企鵝（向量版）",
    caption: "多休息，祝早日康復 🩺",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 醫藥箱 -->
      <rect x="214" y="344" width="84" height="62" rx="10" fill="#ffffff" stroke="#ef4444" stroke-width="6"/>
      <rect x="249" y="357" width="14" height="36" fill="#ef4444"/>
      <rect x="238" y="368" width="36" height="14" fill="#ef4444"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">早日康復！</text>
    </svg>`,
  },
  {
      id: "penguin-lunar-svg",
      category: "lunar",
      categoryLabel: "農曆春節",
      tone: "喜氣熱鬧",
      title: "新年快樂企鵝（向量版）",
      caption: "新年快樂！祝好運連連 🧧",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <path d="M162 292 L350 292 L374 416 L138 416 Z" fill="#dc2626"/>
      <path d="M256 292 L256 414" stroke="#facc15" stroke-width="8"/>
      <circle cx="256" cy="354" r="38" fill="#fef08a"/>
      <circle cx="256" cy="332" r="7" fill="#dc2626"/>
      <circle cx="256" cy="368" r="7" fill="#dc2626"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <path d="M196 222 Q212 204 226 222" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <path d="M286 222 Q300 204 316 222" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <rect x="86" y="254" width="68" height="94" rx="10" transform="rotate(-14 120 301)" fill="#b91c1c"/>
      <text x="118" y="312" text-anchor="middle" font-size="34" font-weight="700" fill="#facc15" transform="rotate(-14 120 301)">福</text>
      <line x1="354" y1="306" x2="412" y2="256" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>
      <rect x="386" y="302" width="46" height="72" rx="10" fill="#dc2626"/>
      <rect x="386" y="312" width="46" height="10" fill="#facc15"/>
      <rect x="386" y="354" width="46" height="10" fill="#facc15"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">新年快樂！</text>
      </svg>`,
      },
      {
      id: "penguin-lantern-svg",
      category: "lunar",
      categoryLabel: "農曆春節",
      tone: "俏皮可愛",
      title: "元宵吃飽飽企鵝（向量版）",
      caption: "元宵吃飽飽！圓圓滿滿 🏮",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="208" cy="218" r="3.5" fill="#ffffff"/>
      <circle cx="296" cy="218" r="3.5" fill="#ffffff"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 湯圓碗 -->
      <path d="M168 342 Q256 434 344 342 Z" fill="#fff7ed" stroke="#f87171" stroke-width="8"/>
      <circle cx="218" cy="340" r="23" fill="#ffffff" stroke="#e2e8f0" stroke-width="4"/>
      <circle cx="256" cy="328" r="25" fill="#ffffff" stroke="#e2e8f0" stroke-width="4"/>
      <circle cx="294" cy="340" r="23" fill="#ffffff" stroke="#e2e8f0" stroke-width="4"/>
      <!-- 燈籠 -->
      <line x1="402" y1="242" x2="402" y2="296" stroke="#78350f" stroke-width="6"/>
      <ellipse cx="402" cy="340" rx="38" ry="46" fill="#ef4444"/>
      <rect x="381" y="292" width="42" height="12" rx="4" fill="#facc15"/>
      <rect x="381" y="382" width="42" height="12" rx="4" fill="#facc15"/>
      <line x1="402" y1="394" x2="402" y2="430" stroke="#f59e0b" stroke-width="6"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">元宵吃飽飽！</text>
      </svg>`,
      },
      {
      id: "penguin-love-svg",
      category: "daily",
      categoryLabel: "日常祝福",
      tone: "甜甜撒嬌",
      title: "愛你唷企鵝（向量版）",
      caption: "愛你唷 ♡",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <path d="M196 222 Q212 204 226 222" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <path d="M286 222 Q300 204 316 222" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 愛心 -->
      <path d="M256 408 C256 408 180 360 180 318 C180 292 206 280 228 292 C242 300 250 312 256 322 C262 312 270 300 284 292 C306 280 332 292 332 318 C332 360 256 408 256 408 Z" fill="#ef4444"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="240" y="66" text-anchor="middle" font-size="46" font-weight="700" fill="#0f172a">愛你唷</text>
      <path d="M366 84 C366 84 328 58 328 38 C328 24 342 18 354 25 C360 29 364 35 366 40 C368 35 372 29 378 25 C390 18 404 24 404 38 C404 58 366 84 366 84 Z" fill="#ef4444"/>
      </svg>`,
      },
      {
      id: "penguin-dragonboat-svg",
      category: "dragonboat",
      categoryLabel: "端午節",
      tone: "暖心問候",
      title: "端午安康企鵝（向量版）",
      caption: "端午安康！吃粽子囉 🍙",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <path d="M196 222 Q212 204 226 222" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <path d="M286 222 Q300 204 316 222" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 頭巾 -->
      <path d="M164 176 Q256 154 348 176 L342 202 Q256 182 170 202 Z" fill="#dc2626"/>
      <path d="M206 168 L206 196 M256 163 L256 190 M306 168 L306 196" stroke="#ffffff" stroke-width="12"/>
      <!-- 粽子 -->
      <polygon points="348,272 448,422 248,422" fill="#fef3c7" stroke="#65a30d" stroke-width="10" stroke-linejoin="round"/>
      <path d="M250 360 L348 420 L446 360 L348 398 Z" fill="#4d7c0f"/>
      <circle cx="328" cy="340" r="7" fill="#1e293b"/>
      <circle cx="368" cy="340" r="7" fill="#1e293b"/>
      <path d="M335 358 Q348 370 361 358" fill="none" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">端午安康！</text>
      </svg>`,
      },
      {
      id: "penguin-midautumn-svg",
      category: "midautumn",
      categoryLabel: "中秋節",
      tone: "團圓柔和",
      title: "中秋節快樂企鵝（向量版）",
      caption: "中秋節快樂，闔家團圓 🌕",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="208" cy="218" r="3.5" fill="#ffffff"/>
      <circle cx="296" cy="218" r="3.5" fill="#ffffff"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 柚子帽 -->
      <path d="M156 204 C156 122 356 122 356 204 L310 204 L310 174 L202 174 L202 204 Z" fill="#84cc16" stroke="#4d7c0f" stroke-width="8"/>
      <circle cx="256" cy="128" r="14" fill="#65a30d"/>
      <!-- 月餅 -->
      <circle cx="256" cy="354" r="52" fill="#d97706" stroke="#92400e" stroke-width="6"/>
      <circle cx="256" cy="354" r="37" fill="none" stroke="#fef3c7" stroke-width="4" stroke-dasharray="10 8"/>
      <rect x="236" y="334" width="40" height="40" rx="8" fill="none" stroke="#fef3c7" stroke-width="4"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">中秋節快樂！</text>
      </svg>`,
      },
      {
      id: "penguin-halloween-svg",
      category: "halloween",
      categoryLabel: "萬聖節",
      tone: "搞怪派對",
      title: "不給糖就搗蛋企鵝（向量版）",
      caption: "不給糖就搗蛋！🎃",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="208" cy="218" r="3.5" fill="#ffffff"/>
      <circle cx="296" cy="218" r="3.5" fill="#ffffff"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 女巫帽 -->
      <ellipse cx="256" cy="158" rx="112" ry="22" fill="#6d28d9"/>
      <polygon points="196,154 256,74 316,154" fill="#7c3aed"/>
      <rect x="214" y="138" width="84" height="16" rx="4" fill="#f59e0b"/>
      <!-- 南瓜提籃 -->
      <path d="M358 358 Q398 318 438 358" fill="none" stroke="#78350f" stroke-width="8"/>
      <ellipse cx="398" cy="396" rx="48" ry="38" fill="#f97316"/>
      <polygon points="378,386 389,394 376,400" fill="#0f172a"/>
      <polygon points="418,386 407,394 420,400" fill="#0f172a"/>
      <path d="M376 410 Q398 424 420 410" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="42" font-weight="700" fill="#0f172a">不給糖就搗蛋！</text>
      </svg>`,
      },
      {
      id: "penguin-christmas-svg",
      category: "christmas",
      categoryLabel: "聖誕節",
      tone: "溫暖祝福",
      title: "聖誕快樂企鵝（向量版）",
      caption: "聖誕快樂！Merry Christmas 🎄",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="276" r="178" fill="#ffffff"/>
      <ellipse cx="256" cy="316" rx="112" ry="122" fill="#1e293b"/>
      <ellipse cx="256" cy="340" rx="74" ry="86" fill="#ffffff"/>
      <path d="M154 274 Q108 320 134 366 Q160 366 176 324 Z" fill="#1e293b"/>
      <path d="M358 274 Q404 320 378 366 Q352 366 336 324 Z" fill="#1e293b"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <circle cx="256" cy="212" r="96" fill="#1e293b"/>
      <path d="M174 188 Q214 176 234 218 Q208 242 174 226 Z" fill="#ffffff"/>
      <path d="M338 188 Q298 176 278 218 Q304 242 338 226 Z" fill="#ffffff"/>
      <circle cx="212" cy="212" r="11" fill="#0f172a"/>
      <circle cx="300" cy="212" r="11" fill="#450a0a"/>
      <ellipse cx="182" cy="242" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="330" cy="242" rx="16" ry="10" fill="#fda4af"/>
      <path d="M228 234 Q256 218 284 234 Q256 266 228 234 Z" fill="#f97316"/>
      <rect x="172" y="294" width="168" height="34" rx="16" fill="#dc2626"/>
      <rect x="206" y="328" width="100" height="84" rx="10" fill="#ef4444"/>
      <rect x="248" y="328" width="16" height="84" fill="#facc15"/>
      <rect x="206" y="362" width="100" height="14" fill="#facc15"/>
      <path d="M166 154 Q256 64 384 152 Q314 162 256 154 Z" fill="#dc2626"/>
      <rect x="164" y="142" width="184" height="30" rx="15" fill="#ffffff"/>
      <circle cx="388" cy="154" r="22" fill="#ffffff"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">聖誕快樂！</text>
      </svg>`,
      },
      {
      id: "penguin-birthday-svg",
      category: "birthday",
      categoryLabel: "生日",
      tone: "歡樂慶祝",
      title: "生日快樂企鵝（向量版）",
      caption: "生日快樂！🎂",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="178" fill="#ffffff"/>
      <path d="M156 278 Q106 322 132 368 Q160 368 178 324 Z" fill="#1e293b"/>
      <path d="M356 278 Q406 322 380 368 Q352 368 334 324 Z" fill="#1e293b"/>
      <ellipse cx="256" cy="328" rx="110" ry="114" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="72" ry="82" fill="#ffffff"/>
      <circle cx="256" cy="220" r="92" fill="#1e293b"/>
      <path d="M180 202 Q216 192 233 228 Q208 246 180 232 Z" fill="#ffffff"/>
      <path d="M332 202 Q296 192 279 228 Q304 246 332 232 Z" fill="#ffffff"/>
      <circle cx="212" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="300" cy="222" r="10.5" fill="#0f172a"/>
      <circle cx="208" cy="218" r="3.5" fill="#ffffff"/>
      <circle cx="296" cy="218" r="3.5" fill="#ffffff"/>
      <ellipse cx="185" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <ellipse cx="327" cy="248" rx="16" ry="10" fill="#fda4af"/>
      <path d="M232 240 Q256 226 280 240 Q256 272 232 240 Z" fill="#f97316"/>
      <!-- 派對帽 -->
      <polygon points="214,154 256,84 298,154" fill="#f472b6"/>
      <circle cx="256" cy="82" r="13" fill="#facc15"/>
      <!-- 蛋糕 -->
      <rect x="194" y="334" width="124" height="68" rx="14" fill="#fef3c7" stroke="#f472b6" stroke-width="6"/>
      <path d="M194 358 Q225 376 256 358 Q287 376 318 358" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
      <rect x="248" y="298" width="16" height="36" rx="4" fill="#38bdf8"/>
      <path d="M256 270 Q272 288 256 298 Q240 288 256 270 Z" fill="#f59e0b"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">生日快樂！</text>
      </svg>`,
      },
      {
      id: "penguin-happy-svg",
      category: "daily",
      categoryLabel: "日常祝福",
      tone: "元氣滿滿",
      title: "天天開心企鵝（向量版）",
      caption: "天天開心！✨",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="284" r="176" fill="#ffffff"/>
      <ellipse cx="256" cy="328" rx="108" ry="110" fill="#1e293b"/>
      <ellipse cx="256" cy="350" rx="70" ry="76" fill="#ffffff"/>
      <path d="M156 294 L104 254" stroke="#1e293b" stroke-width="34" stroke-linecap="round"/>
      <path d="M356 294 L408 254" stroke="#1e293b" stroke-width="34" stroke-linecap="round"/>
      <circle cx="256" cy="222" r="90" fill="#1e293b"/>
      <path d="M182 206 Q216 196 232 230 Q208 246 182 232 Z" fill="#ffffff"/>
      <path d="M330 206 Q296 196 280 230 Q304 246 330 232 Z" fill="#ffffff"/>
      <path d="M196 226 Q212 208 226 226" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <path d="M286 226 Q300 208 316 226" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="186" cy="252" rx="15" ry="9" fill="#fda4af"/>
      <ellipse cx="326" cy="252" rx="15" ry="9" fill="#fda4af"/>
      <path d="M234 246 Q256 234 278 246 Q256 276 234 246 Z" fill="#f97316"/>
      <!-- 彩帶 -->
      <rect x="116" y="168" width="22" height="10" rx="2" transform="rotate(-25 127 173)" fill="#38bdf8"/>
      <rect x="166" y="128" width="18" height="18" rx="2" transform="rotate(15 175 137)" fill="#facc15"/>
      <rect x="374" y="168" width="22" height="10" rx="2" transform="rotate(25 385 173)" fill="#fb7185"/>
      <rect x="328" y="126" width="18" height="18" rx="2" transform="rotate(-20 337 135)" fill="#4ade80"/>
      <ellipse cx="206" cy="436" rx="28" ry="14" fill="#f97316"/>
      <ellipse cx="306" cy="436" rx="28" ry="14" fill="#f97316"/>
      <text x="256" y="64" text-anchor="middle" font-size="44" font-weight="700" fill="#0f172a">天天開心！</text>
      </svg>`,
    }
];