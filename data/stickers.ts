export type StickerCategory =
  | "christmas"
  | "newyear"
  | "midautumn"
  | "daily"
  | "dragonboat"
  | "halloween"
  | "birthday"
  | "milestone"
  | "fathersday"
  | "mothersday"
  | "valentine"
  | "seasonal"
  |  "work"
  | "lantern"
  | "children"
  | "graduate"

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
  { id: "all", label: "全部" },
  { id: "pinned", label: "我的常用" },
  { id: "christmas", label: "聖誕節" },
  { id: "newyear", label: "新年" },
  { id: "midautumn", label: "中秋節" },
  { id: "dragonboat", label: "端午節" },
  { id: "halloween", label: "萬聖節" },
  { id: "birthday", label: "生日" },
  { id: "daily", label: "日常生活" },
  { id: "work", label: "職場生活" },
];

const PENGUIN_BASE_PATH = "/stickers/penguin";

function makePenguinSvg(fileName: string): string {
  const href = `${PENGUIN_BASE_PATH}/${encodeURIComponent(fileName)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><image href="${href}" width="512" height="512" preserveAspectRatio="xMidYMid meet" /></svg>`;
}

export const BUILTIN_FESTIVAL_STICKERS: FestivalSticker[] = [
  {
    id: "penguin-chiikawa-cny-happy-svg",
    category: "newyear",
    categoryLabel: "新年",
    tone: "元氣鼓勵",
    title: "新年快樂企鵝",
    caption: "新年好！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fef2f2"/>
      <!-- 鞭炮飾邊 -->
      <rect x="128" y="198" width="24" height="54" rx="8" fill="#ef4444" stroke="#3a3532" stroke-width="6"/>
      <rect x="360" y="198" width="24" height="54" rx="8" fill="#ef4444" stroke="#3a3532" stroke-width="6"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 紅包袋 -->
      <rect x="214" y="330" width="84" height="78" rx="12" fill="#dc2626" stroke="#3a3532" stroke-width="8"/>
      <circle cx="256" cy="366" r="16" fill="#facc15" stroke="#3a3532" stroke-width="5"/>
      <!-- 捧紅包小手 -->
      <path d="M182 350 Q210 356 218 386 Q190 396 174 372 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M330 350 Q302 356 294 386 Q322 396 338 372 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">新年好！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-wealth-svg",
    category: "newyear",
    categoryLabel: "新年",
    tone: "熱血搞笑",
    title: "招財進寶企鵝",
    caption: "發大財！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fefce8"/>
      <!-- 金元寶 -->
      <path d="M198 372 Q256 322 314 372 Q328 408 256 412 Q184 408 198 372 Z" fill="#facc15" stroke="#3a3532" stroke-width="8" stroke-linejoin="round"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="306" rx="116" ry="104" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="326" rx="86" ry="74" fill="#ffffff"/>
      <!-- 星星眼 -->
      <polygon points="206,246 212,258 225,258 215,266 219,278 206,271 193,278 197,266 187,258 200,258" fill="#ffe066" stroke="#3a3532" stroke-width="4"/>
      <polygon points="306,246 312,258 325,258 315,266 319,278 306,271 293,278 297,266 287,258 300,258" fill="#ffe066" stroke="#3a3532" stroke-width="4"/>
      <ellipse cx="176" cy="284" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="284" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="276" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 招財舉手 -->
      <path d="M150 318 Q112 276 138 252 Q168 266 178 308 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M362 318 Q400 276 374 252 Q344 266 334 308 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">發大財！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-lantern-svg",
    category: "lantern",
    categoryLabel: "元宵節",
    tone: "療癒暖心",
    title: "元宵提燈企鵝",
    caption: "元宵快樂",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff7ed"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <path d="M192 264 Q208 248 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 248 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 提燈小手 -->
      <path d="M142 332 Q108 352 126 382 Q148 386 160 362 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M324 334 Q302 336 300 362 Q322 374 344 358 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round" transform="translate(20 0)"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <!-- 燈籠 -->
      <ellipse cx="368" cy="338" rx="34" ry="42" fill="#f97316" stroke="#3a3532" stroke-width="8" transform="rotate(90 368 338) translate(80 30)" />
      <line x1="336" y1="336" x2="336" y2="352" stroke="#3a3532" stroke-width="6" stroke-linecap="round" transform="translate(2 30)"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">元宵快樂</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-valentine-svg",
    category: "valentine",
    categoryLabel: "情人節",
    tone: "甜甜撒嬌",
    title: "情人愛心企鵝",
    caption: "比心♡",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fdf2f8"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="304" rx="116" ry="102" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="322" rx="86" ry="72" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="260" r="15" fill="#3a3532"/>
      <circle cx="201" cy="255" r="5" fill="#ffffff"/>
      <circle cx="306" cy="260" r="15" fill="#3a3532"/>
      <circle cx="301" cy="255" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="284" rx="22" ry="12" fill="#ffccd5"/>
      <ellipse cx="336" cy="284" rx="22" ry="12" fill="#ffccd5"/>
      <ellipse cx="256" cy="274" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
       <!-- 愛心 -->
      <path d="M256 398 Q186 352 186 312 Q186 286 212 286 Q238 286 256 312 Q274 286 300 286 Q326 286 326 312 Q326 352 256 398 Z" fill="#fb7185" stroke="#3a3532" stroke-width="8" stroke-linejoin="round"/>
      <!-- 捧心小手 -->
      <path d="M180 342 Q210 348 218 378 Q190 388 174 364 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M332 342 Q302 348 294 378 Q322 388 338 364 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8" transform="translate(0 -10)"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8" transform="translate(0 -10)"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">比心♡</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-childrens-svg",
    category: "children",
    categoryLabel: "兒童節",
    tone: "軟萌可愛",
    title: "兒童節快樂企鵝",
    caption: "童心未泯",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f0f9ff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="16" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="16" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="21" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="21" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 舉手小翅 -->
      <path d="M150 318 Q112 278 136 254 Q166 268 178 310 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M332 332 Q364 334 366 360 Q342 372 322 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
       <!-- 紙風車 -->
      <circle cx="372" cy="226" r="24" fill="#38bdf8" stroke="#3a3532" stroke-width="6" transform="translate(-10,0)"/>
      <line x1="372" y1="250" x2="372" y2="338" stroke="#3a3532" stroke-width="8" stroke-linecap="round" transform="translate(-10,2)"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">童心未泯</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-dragonboat-svg",
    category: "dragonboat",
    categoryLabel: "端午節",
    tone: "療癒暖心",
    title: "端午吃粽子企鵝",
    caption: "端午安康",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f0fdf4"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <path d="M192 264 Q208 248 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 248 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 粽子 -->
      <polygon points="256,326 308,402 204,402" fill="#22c55e" stroke="#3a3532" stroke-width="8" stroke-linejoin="round"/>
      <!-- 捧粽小手 -->
      <path d="M182 354 Q210 360 218 390 Q190 400 174 376 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M330 354 Q302 360 294 390 Q322 400 338 376 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">端午安康</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-midautumn-svg",
    category: "midautumn",
    categoryLabel: "中秋節",
    tone: "療癒暖心",
    title: "中秋賞月企鵝",
    caption: "中秋快樂",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fefce8"/>
      <!-- 圓月 -->
      <circle cx="358" cy="196" r="36" fill="#fde047" stroke="#3a3532" stroke-width="6"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 月餅 -->
      <circle cx="256" cy="370" r="38" fill="#d97706" stroke="#3a3532" stroke-width="8"/>
      <!-- 捧月餅小手 -->
      <path d="M188 352 Q216 358 222 388 Q194 398 178 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M324 352 Q296 358 290 388 Q318 398 334 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">中秋快樂</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-halloween-svg",
    category: "halloween",
    categoryLabel: "萬聖節",
    tone: "熱血搞笑",
    title: "萬聖南瓜企鵝",
    caption: "不給糖！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff7ed"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 南瓜桶 -->
      <ellipse cx="256" cy="374" rx="54" ry="38" fill="#f97316" stroke="#3a3532" stroke-width="8"/>
      <rect x="246" y="324" width="20" height="18" rx="4" fill="#22c55e" stroke="#3a3532" stroke-width="6"/>
      <!-- 提桶小手 -->
      <path d="M180 352 Q208 358 216 388 Q188 398 172 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M332 352 Q304 358 296 388 Q324 398 340 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">不給糖！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-xmas-svg",
    category: "christmas",
    categoryLabel: "聖誕節",
    tone: "療癒暖心",
    title: "聖誕禮物企鵝",
    caption: "聖誕快樂！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f0fdf4"/>
      <!-- 聖誕帽 -->
      <path d="M180 226 Q256 154 336 226 Z" fill="#ef4444" stroke="#3a3532" stroke-width="8" stroke-linejoin="round"/>
      <circle cx="336" cy="222" r="16" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 禮物盒 -->
      <rect x="214" y="334" width="84" height="72" rx="10" fill="#22c55e" stroke="#3a3532" stroke-width="8"/>
      <line x1="256" y1="334" x2="256" y2="406" stroke="#facc15" stroke-width="10"/>
      <!-- 捧盒小手 -->
      <path d="M182 354 Q210 360 218 390 Q190 400 174 376 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M330 354 Q302 360 294 390 Q322 400 338 376 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">聖誕快樂！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-nye-svg",
    category: "newyear",
    categoryLabel: "新年",
    tone: "熱血搞笑",
    title: "跨年煙火企鵝",
    caption: "跨年啦！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#eef2ff"/>
      <!-- 煙火 -->
      <circle cx="144" cy="204" r="16" fill="#f43f5e" stroke="#3a3532" stroke-width="5"/>
      <circle cx="368" cy="204" r="16" fill="#38bdf8" stroke="#3a3532" stroke-width="5"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 星星眼 -->
      <polygon points="206,248 212,260 225,260 215,268 219,280 206,273 193,280 197,268 187,260 200,260" fill="#ffe066" stroke="#3a3532" stroke-width="4"/>
      <polygon points="306,248 312,260 325,260 315,268 319,280 306,273 293,280 297,268 287,260 300,260" fill="#ffe066" stroke="#3a3532" stroke-width="4"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 舉手歡呼 -->
      <path d="M162 308 Q118 254 142 226 Q174 242 186 298 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M350 308 Q394 254 370 226 Q338 242 326 298 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">跨年啦！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-birthday-svg",
    category: "birthday",
    categoryLabel: "生日",
    tone: "甜甜撒嬌",
    title: "生日蛋糕企鵝",
    caption: "生日快樂",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fdf2f8"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <path d="M192 264 Q208 248 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 248 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 蛋糕與蠟燭 -->
      <rect x="202" y="346" width="108" height="58" rx="12" fill="#f9a8d4" stroke="#3a3532" stroke-width="8"/>
      <rect x="248" y="314" width="16" height="32" rx="4" fill="#fef08a" stroke="#3a3532" stroke-width="5"/>
      <path d="M256 296 Q266 308 256 316 Q246 308 256 296 Z" fill="#f97316"/>
      <!-- 捧蛋糕小手 -->
      <path d="M174 358 Q202 364 210 392 Q182 402 166 380 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M338 358 Q310 364 302 392 Q330 402 346 380 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">生日快樂</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-graduation-svg",
    category: "graduate",
    categoryLabel: "畢業",
    tone: "元氣鼓勵",
    title: "畢業快樂企鵝",
    caption: "畢業啦！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#eef2ff"/>
      <!-- 學士帽 -->
      <polygon points="256,174 348,208 256,242 164,208" fill="#1e293b" stroke="#3a3532" stroke-width="7" stroke-linejoin="round"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 畢業證書 -->
      <rect x="210" y="346" width="92" height="44" rx="10" fill="#fef3c7" stroke="#3a3532" stroke-width="8"/>
      <rect x="246" y="346" width="20" height="44" fill="#ef4444" stroke="#3a3532" stroke-width="5"/>
      <!-- 捧證書小手 -->
      <path d="M180 356 Q208 362 216 390 Q188 400 172 378 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M332 356 Q304 362 296 390 Q324 400 340 378 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">畢業啦！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-mothersday-svg",
    category: "mothersday",
    categoryLabel: "母親節",
    tone: "甜甜撒嬌",
    title: "母親節康乃馨企鵝",
    caption: "媽咪辛苦",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fdf2f8"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <path d="M192 264 Q208 248 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 248 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="21" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="21" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 康乃馨花束 -->
      <circle cx="236" cy="350" r="24" fill="#f43f5e" stroke="#3a3532" stroke-width="7"/>
      <circle cx="276" cy="350" r="24" fill="#fb7185" stroke="#3a3532" stroke-width="7"/>
      <polygon points="224,368 288,368 268,408 244,408" fill="#22c55e" stroke="#3a3532" stroke-width="7" stroke-linejoin="round"/>
      <!-- 捧花小手 -->
      <path d="M184 358 Q212 364 220 392 Q192 402 176 380 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M328 358 Q300 364 292 392 Q320 402 336 380 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">媽咪辛苦</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-fathersday-svg",
    category: "fathersday",
    categoryLabel: "父親節",
    tone: "元氣鼓勵",
    title: "父親節比讚企鵝",
    caption: "爸比最讚",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#eff6ff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 小領帶 -->
      <polygon points="256,312 234,344 256,392 278,344" fill="#2563eb" stroke="#3a3532" stroke-width="7" stroke-linejoin="round"/>
      <!-- 左手叉腰、右手比讚 -->
      <path d="M142 332 Q108 352 126 382 Q148 386 160 362 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M332 332 Q378 320 388 286 Q408 286 404 316 Q400 356 348 362 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">爸比最讚</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-clockin-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "元氣鼓勵",
    title: "準時打卡企鵝",
    caption: "準時打卡！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#ecfeff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 打卡鐘 -->
      <rect x="210" y="332" width="92" height="72" rx="14" fill="#e2e8f0" stroke="#3a3532" stroke-width="8"/>
      <circle cx="256" cy="368" r="18" fill="#22c55e" stroke="#3a3532" stroke-width="6"/>
      <!-- 刷卡小手 -->
      <path d="M172 346 Q200 352 210 384 Q182 394 164 370 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M340 346 Q312 352 302 384 Q330 394 348 370 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">準時打卡！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-meeting-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "呆萌吐槽",
    title: "開會放空企鵝",
    caption: "開會放空中",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f1f5f9"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 半瞇眼 -->
      <circle cx="206" cy="264" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="202" cy="260" r="4.5" fill="#3a3532"/>
      <circle cx="306" cy="264" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="310" cy="260" r="4.5" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 會議桌牌 -->
      <rect x="192" y="352" width="128" height="54" rx="10" fill="#fef08a" stroke="#3a3532" stroke-width="8"/>
      <line x1="216" y1="378" x2="296" y2="378" stroke="#3a3532" stroke-width="6" stroke-linecap="round"/>
      <!-- 托腮小手 -->
      <path d="M168 338 Q194 344 202 374 Q176 384 158 360 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M344 338 Q318 344 310 374 Q336 384 354 360 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">開會放空中</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-revision-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "崩潰可愛",
    title: "改稿崩潰企鵝",
    caption: "又要改",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff1f2"/>
      <!-- 飛散紙團 -->
      <circle cx="136" cy="212" r="18" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="378" cy="206" r="16" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 崩潰眼 -->
      <path d="M188 256 L220 274 M220 256 L188 274" stroke="#3a3532" stroke-width="8" stroke-linecap="round"/>
      <path d="M292 256 L324 274 M324 256 L292 274" stroke="#3a3532" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 抓頭小手 -->
      <path d="M150 284 Q122 250 152 234 Q180 248 178 284 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M362 284 Q390 250 360 234 Q332 248 334 284 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">又要改</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-coffee-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "社畜共鳴",
    title: "咖啡續命企鵝",
    caption: "續命咖",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fef3c7"/>
      <!-- 熱氣 -->
      <path d="M236 312 Q228 296 238 284" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
      <path d="M276 312 Q284 296 274 284" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 咖啡杯 -->
      <rect x="214" y="330" width="84" height="76" rx="14" fill="#92400e" stroke="#3a3532" stroke-width="8"/>
      <path d="M298 348 Q322 348 322 372 Q322 394 298 394" fill="none" stroke="#3a3532" stroke-width="8"/>
      <!-- 捧杯小手 -->
      <path d="M182 350 Q210 356 218 386 Q190 396 174 372 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
       <path d="M340 346 Q312 352 302 384 Q330 394 348 370 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">續命咖</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-closing-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "熱血搞笑",
    title: "月底結帳企鵝",
    caption: "結帳啦",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#eef2ff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="14" fill="#3a3532"/>
      <circle cx="201" cy="259" r="4.5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="14" fill="#3a3532"/>
      <circle cx="301" cy="259" r="4.5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 計算機 -->
      <rect x="208" y="330" width="96" height="76" rx="12" fill="#cbd5e1" stroke="#3a3532" stroke-width="8"/>
      <rect x="224" y="344" width="64" height="20" rx="4" fill="#dcfce7" stroke="#3a3532" stroke-width="5"/>
      <!-- 按鍵小手 -->
      <path d="M174 352 Q202 358 212 388 Q184 398 166 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M338 352 Q310 358 300 388 Q328 398 346 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">結帳啦</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-called-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "崩潰可愛",
    title: "被主管點名企鵝",
    caption: "點到我",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fee2e2"/>
      <!-- 驚嘆號 -->
      <text x="256" y="196" text-anchor="middle" font-size="68" font-weight="900" fill="#ef4444" stroke="#3a3532" stroke-width="4">!</text>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 驚恐眼 -->
      <circle cx="206" cy="264" r="17" fill="#ffffff" stroke="#3a3532" stroke-width="7"/>
      <circle cx="206" cy="264" r="6" fill="#3a3532"/>
      <circle cx="306" cy="264" r="17" fill="#ffffff" stroke="#3a3532" stroke-width="7"/>
      <circle cx="306" cy="264" r="6" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 僵硬舉手 -->
      <path d="M150 324 Q114 290 136 264 Q166 278 178 316 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M362 324 Q398 290 376 264 Q346 278 334 316 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">點到我</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-lunchtime-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "療癒暖心",
    title: "午休倒數企鵝",
    caption: "放飯囉",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff7ed"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <path d="M192 264 Q208 248 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 248 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 便當盒 -->
      <rect x="198" y="336" width="116" height="68" rx="12" fill="#f97316" stroke="#3a3532" stroke-width="8"/>
      <rect x="210" y="348" width="92" height="24" rx="6" fill="#fef9c3" stroke="#3a3532" stroke-width="5"/>
      <!-- 捧便當小手 -->
      <path d="M168 352 Q196 358 206 388 Q178 398 160 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M344 352 Q316 358 306 388 Q334 398 352 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">放飯囉</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-scope-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "呆萌吐槽",
    title: "需求變更企鵝",
    caption: "又變啦",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#faf5ff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="14" fill="#3a3532"/>
      <circle cx="201" cy="259" r="4.5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="14" fill="#3a3532"/>
      <circle cx="301" cy="259" r="4.5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 雙手攤開 -->
      <path d="M148 326 Q106 304 122 276 Q154 286 174 320 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M364 326 Q406 304 390 276 Q358 286 338 320 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">又變啦</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-leave-pray-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "療癒暖心",
    title: "求准假企鵝",
    caption: "求准假",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f0fdf4"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 祈禱眼 -->
      <path d="M192 264 Q208 250 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 250 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 雙手合十 -->
      <path d="M214 342 Q256 322 256 368 Q256 404 214 384 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M298 342 Q256 322 256 368 Q256 404 298 384 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">求准假</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-friday-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "元氣鼓勵",
    title: "週五狂喜企鵝",
    caption: "TGIF！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fefce8"/>
      <!-- 彩帶星星 -->
      <path d="M132 192 L138 206 L152 212 L138 218 L132 232 L126 218 L112 212 L126 206 Z" fill="#f43f5e" stroke="#3a3532" stroke-width="4"/>
      <path d="M380 192 L386 206 L400 212 L386 218 L380 232 L374 218 L360 212 L374 206 Z" fill="#38bdf8" stroke="#3a3532" stroke-width="4"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 星星眼 -->
      <polygon points="206,248 212,260 225,260 215,268 219,280 206,273 193,280 197,268 187,260 200,260" fill="#ffe066" stroke="#3a3532" stroke-width="4"/>
      <polygon points="306,248 312,260 325,260 315,268 319,280 306,273 293,280 297,268 287,260 300,260" fill="#ffe066" stroke="#3a3532" stroke-width="4"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 高舉歡呼 -->
      <path d="M162 308 Q118 254 142 226 Q174 242 186 298 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M350 308 Q394 254 370 226 Q338 242 326 298 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="54" font-weight="900" fill="#3a3532" letter-spacing="4">TGIF！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-tomorrow-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "熱血搞笑",
    title: "明天再說企鵝",
    caption: "明再說",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fef9c3"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="14" fill="#3a3532"/>
      <circle cx="201" cy="259" r="4.5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="14" fill="#3a3532"/>
      <circle cx="301" cy="259" r="4.5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 擺手推遲 -->
      <path d="M148 326 Q106 306 122 278 Q154 286 174 320 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M364 326 Q406 306 390 278 Q358 286 338 320 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">明再說</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-diet-tomorrow-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "療癒暖心",
    title: "吃完再減企鵝",
    caption: "吃飽再減肥",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#ffedd5"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <path d="M192 264 Q208 248 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 248 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 雞腿／點心 -->
      <ellipse cx="256" cy="368" rx="46" ry="28" fill="#d97706" stroke="#3a3532" stroke-width="8" transform="rotate(-15 256 368)"/>
      <rect x="294" y="362" width="32" height="14" rx="6" fill="#fef3c7" stroke="#3a3532" stroke-width="6" transform="rotate(-15 256 368)"/>
      <!-- 捧點心小手 -->
      <path d="M184 352 Q212 356 220 386 Q190 396 174 372 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M328 352 Q300 356 292 386 Q322 396 338 372 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">吃飽再減肥</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-brain-gone-svg",
    category: "work",
    categoryLabel: "白爛吐槽",
    tone: "呆萌吐槽",
    title: "腦子離家企鵝",
    caption: "腦空空",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f1f5f9"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 放空眼珠 -->
      <circle cx="206" cy="264" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="202" cy="260" r="4.5" fill="#3a3532"/>
      <circle cx="306" cy="264" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="310" cy="260" r="4.5" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 垂手小翅 -->
      <path d="M148 326 Q116 346 134 374 Q158 378 172 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M364 326 Q396 346 378 374 Q354 378 340 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">腦空空</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-wild-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "熱血搞笑",
    title: "有夠扯企鵝",
    caption: "太扯啦",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fce7f3"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 震驚大眼 -->
      <circle cx="206" cy="264" r="18" fill="#ffffff" stroke="#3a3532" stroke-width="7"/>
      <circle cx="206" cy="264" r="6" fill="#3a3532"/>
      <circle cx="306" cy="264" r="18" fill="#ffffff" stroke="#3a3532" stroke-width="7"/>
      <circle cx="306" cy="264" r="6" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 抱臉小手 -->
      <path d="M150 304 Q124 274 156 258 Q182 272 180 308 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M362 304 Q388 274 356 258 Q330 272 332 308 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">太扯啦</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-dont-ask-svg",
    category: "work",
    categoryLabel: "白爛吐槽",
    tone: "呆萌吐槽",
    title: "別問我企鵝",
    caption: "別問我",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#e0e7ff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="14" fill="#3a3532"/>
      <circle cx="201" cy="259" r="4.5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="14" fill="#3a3532"/>
      <circle cx="301" cy="259" r="4.5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 雙手一攤 -->
      <path d="M144 326 Q104 304 122 276 Q156 286 176 320 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M368 326 Q408 304 390 276 Q356 286 336 320 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">別問我</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-guess-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "熱血搞笑",
    title: "我猜的企鵝",
    caption: "盲猜的",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f0fdf4"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="14" fill="#3a3532"/>
      <circle cx="201" cy="259" r="4.5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="14" fill="#3a3532"/>
      <circle cx="301" cy="259" r="4.5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 摸下巴小手 -->
      <path d="M142 332 Q108 352 126 382 Q148 386 160 362 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M312 326 Q284 328 282 356 Q304 370 330 354 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">盲猜的</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-haha-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "熱血搞笑",
    title: "先笑一下企鵝",
    caption: "哈哈哈哈",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fefce8"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 笑眼 -->
      <path d="M190 264 Q208 244 226 264" fill="none" stroke="#3a3532" stroke-width="10" stroke-linecap="round"/>
      <path d="M286 264 Q304 244 322 264" fill="none" stroke="#3a3532" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="21" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="21" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 捧肚大笑小手 -->
      <path d="M174 344 Q206 350 218 382 Q188 392 170 368 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M338 344 Q306 350 294 382 Q324 392 342 368 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">哈哈哈哈</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-glow-broke-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "社畜共鳴",
    title: "窮到發光企鵝",
    caption: "窮到發光",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fffbeb"/>
      <!-- 發光射線 -->
      <line x1="128" y1="210" x2="156" y2="228" stroke="#facc15" stroke-width="8" stroke-linecap="round"/>
      <line x1="384" y1="210" x2="356" y2="228" stroke="#facc15" stroke-width="8" stroke-linecap="round" transform="rotate(-59 256 256) translate(-45,-5)"/>
      <line x1="384" y1="210" x2="356" y2="228" stroke="#facc15" stroke-width="8" stroke-linecap="round"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="14" fill="#3a3532"/>
      <circle cx="201" cy="259" r="4.5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="14" fill="#3a3532"/>
      <circle cx="301" cy="259" r="4.5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 攤手展示 -->
      <path d="M148 326 Q106 306 122 278 Q154 286 174 320 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M364 326 Q406 306 390 278 Q358 286 338 320 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">窮到發光</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-soul-float-svg",
    category: "work",
    categoryLabel: "白爛吐槽",
    tone: "崩潰可愛",
    title: "靈魂在飄企鵝",
    caption: "飄走囉",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f3e8ff"/>
      <!-- 飄浮小靈魂 -->
      <path d="M256 144 Q282 144 282 174 L282 204 L269 194 L256 204 L243 194 L230 204 L230 174 Q230 144 256 144 Z" fill="#ffffff" stroke="#3a3532" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="248" cy="170" r="4" fill="#3a3532"/>
      <circle cx="264" cy="170" r="4" fill="#3a3532"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 豆豆眼 -->
      <circle cx="206" cy="266" r="10" fill="#3a3532"/>
      <circle cx="306" cy="266" r="10" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="280" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 垂手 -->
      <path d="M148 326 Q116 346 134 374 Q158 378 172 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M364 326 Q396 346 378 374 Q354 378 340 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">飄走囉</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-ascend-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "熱血搞笑",
    title: "原地升天企鵝",
    caption: "升天啦",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#e0f2fe"/>
      <!-- 翅膀光環 -->
      <ellipse cx="256" cy="176" rx="58" ry="14" fill="none" stroke="#facc15" stroke-width="8"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 閉眼升天 -->
      <path d="M192 264 Q208 276 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 276 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 舉手升天 -->
      <path d="M156 308 Q120 256 146 232 Q176 248 184 302 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M356 308 Q392 256 366 232 Q336 248 328 302 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">升天啦</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-whatever-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "熱血搞笑",
    title: "算了算了企鵝",
    caption: "算了啦",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f5f5f4"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="14" fill="#3a3532"/>
      <circle cx="201" cy="259" r="4.5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="14" fill="#3a3532"/>
      <circle cx="301" cy="259" r="4.5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <path d="M236 310 L276 310" stroke="#3a3532" stroke-width="7" stroke-linecap="round"/>
      <!-- 放棄揮手小翅 -->
      <path d="M148 318 Q106 294 122 268 Q154 276 174 312 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M364 318 Q406 294 390 268 Q358 276 338 312 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">算了啦</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-not-my-problem-svg",
    category: "work",
    categoryLabel: "白爛吐槽",
    tone: "呆萌吐槽",
    title: "關我屁事企鵝",
    caption: "干我啥事",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fefce8"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 歪斜眼珠 -->
      <circle cx="206" cy="264" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="212" cy="260" r="5" fill="#3a3532"/>
      <circle cx="306" cy="264" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="312" cy="260" r="5" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 喝飲料吸管杯 -->
      <rect x="218" y="334" width="76" height="74" rx="12" fill="#7dd3fc" stroke="#3a3532" stroke-width="8"/>
      <line x1="256" y1="292" x2="256" y2="342" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
      <!-- 捧杯小手 -->
      <path d="M188 354 Q216 358 222 388 Q192 398 178 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M324 354 Q296 358 290 388 Q320 398 334 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">干我啥事</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-no-way-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "崩潰可愛",
    title: "先不要企鵝",
    caption: "先不要",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff1f2"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 雙手交叉拒絕 -->
      <path d="M168 334 Q224 342 292 384 Q264 404 228 380 L164 358 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M344 334 Q288 342 220 384 Q248 404 284 380 L348 358 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">先不要</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-deaf-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "呆萌吐槽",
    title: "我沒聽見企鵝",
    caption: "聽不到～",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#eef2ff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 瞇眼與腮紅 -->
      <path d="M192 264 Q208 250 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 250 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 雙手摀耳 -->
      <path d="M150 314 Q120 272 154 254 Q184 266 182 310 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M362 314 Q392 272 358 254 Q328 266 330 310 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">聽不到～</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-soso-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "呆萌吐槽",
    title: "隨便你啦企鵝",
    caption: "隨便你",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f8fafc"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 大小眼 -->
      <circle cx="206" cy="264" r="10" fill="#3a3532"/>
      <circle cx="306" cy="264" r="16" fill="#3a3532"/>
      <circle cx="300" cy="258" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 聳肩小手 -->
      <path d="M148 304 Q108 282 126 254 Q158 264 176 298 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M364 304 Q404 282 386 254 Q354 264 336 298 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">隨便你</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-flop-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "社畜共鳴",
    title: "躺平蓋棉被企鵝",
    caption: "先躺平",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f5f3ff"/>
      <!-- 枕頭 -->
      <rect x="114" y="294" width="284" height="68" rx="32" fill="#ffffff" stroke="#3a3532" stroke-width="9"/>
      <!-- 躺平身體 -->
      <ellipse cx="256" cy="336" rx="134" ry="82" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="348" rx="98" ry="56" fill="#ffffff"/>
      <!-- 眼睛、腮紅與小喙 -->
      <circle cx="206" cy="306" r="12" fill="#3a3532"/>
      <circle cx="202" cy="302" r="4" fill="#ffffff"/>
      <circle cx="306" cy="306" r="12" fill="#3a3532"/>
      <circle cx="302" cy="302" r="4" fill="#ffffff"/>
      <ellipse cx="178" cy="326" rx="18" ry="9" fill="#ffccd5"/>
      <ellipse cx="334" cy="326" rx="18" ry="9" fill="#ffccd5"/>
      <ellipse cx="256" cy="320" rx="16" ry="8" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 蓬鬆棉被與折邊 -->
      <path d="M110 356 Q184 334 256 346 Q328 334 402 356 L392 430 Q256 446 120 430 Z" fill="#a5b4fc" stroke="#3a3532" stroke-width="10" stroke-linejoin="round"/>
      <path d="M116 376 Q184 356 256 368 Q328 356 396 376" fill="none" stroke="#e0e7ff" stroke-width="14" stroke-linecap="round"/>
      <path d="M116 376 Q184 356 256 368 Q328 356 396 376" fill="none" stroke="#3a3532" stroke-width="5" stroke-linecap="round"/>
      <!-- 露在棉被邊緣的擺爛小手 -->
      <path d="M132 368 Q94 374 104 398 Q132 406 154 388 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M380 368 Q418 374 408 398 Q380 406 358 388 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">先躺平</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-useless-svg",
    category: "work",
    categoryLabel: "白爛吐槽",
    tone: "熱血搞笑",
    title: "有夠廢企鵝",
    caption: "廢到笑",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff7ed"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 笑到瞇眼 -->
      <path d="M192 264 Q208 246 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 246 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 拍肚皮小手 -->
      <path d="M180 342 Q210 348 222 380 Q192 390 174 366 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M332 342 Q302 348 290 380 Q320 390 338 366 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">廢到笑</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-dnd-svg",
    category: "work",
    categoryLabel: "白爛吐槽",
    tone: "崩潰可愛",
    title: "別找我企鵝",
    caption: "勿擾！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fee2e2"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 瞪眼 -->
      <circle cx="206" cy="264" r="16" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="206" cy="264" r="6" fill="#3a3532"/>
      <circle cx="306" cy="264" r="16" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="306" cy="264" r="6" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 舉手喊停 -->
      <path d="M150 324 Q112 292 134 266 Q164 278 178 316 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M362 324 Q400 292 378 266 Q348 278 334 316 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="54" font-weight="900" fill="#3a3532" letter-spacing="4">勿擾！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-you-win-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "元氣鼓勵",
    title: "你說得對企鵝",
    caption: "你最棒",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#ecfdf5"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 敷衍微笑眼 -->
      <circle cx="206" cy="264" r="14" fill="#3a3532"/>
      <circle cx="201" cy="259" r="4.5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="14" fill="#3a3532"/>
      <circle cx="301" cy="259" r="4.5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 敷衍拍手／點讚 -->
      <path d="M142 332 Q108 352 126 382 Q148 386 160 362 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M332 332 Q378 320 388 286 Q408 286 404 316 Q400 356 348 362 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">你最棒</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-water-svg",
    category: "daily",
    categoryLabel: "白爛吐槽",
    tone: "療癒暖心",
    title: "先去喝水企鵝",
    caption: "多喝水",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#e0f2fe"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 水壺 -->
      <rect x="220" y="330" width="72" height="78" rx="14" fill="#38bdf8" stroke="#3a3532" stroke-width="8"/>
      <rect x="234" y="318" width="44" height="16" rx="6" fill="#e2e8f0" stroke="#3a3532" stroke-width="6"/>
      <!-- 捧水壺小手 -->
      <path d="M188 352 Q216 356 222 388 Q192 398 178 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M324 352 Q296 356 290 388 Q320 398 334 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">多喝水</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-pretend-busy-svg",
    category: "work",
    categoryLabel: "職場吐槽",
    tone: "熱血搞笑",
    title: "假裝在忙企鵝",
    caption: "我在忙！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#eef2ff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 倒拿文件夾 -->
      <rect x="200" y="330" width="112" height="74" rx="10" fill="#fde047" stroke="#3a3532" stroke-width="8"/>
      <line x1="220" y1="352" x2="292" y2="352" stroke="#3a3532" stroke-width="5" stroke-linecap="round"/>
      <line x1="220" y1="372" x2="274" y2="372" stroke="#3a3532" stroke-width="5" stroke-linecap="round"/>
      <!-- 捧文件小手 -->
      <path d="M168 348 Q196 354 206 386 Q178 396 160 372 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M344 348 Q316 354 306 386 Q334 396 352 372 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">我在忙！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-seen-svg",
    category: "daily",
    categoryLabel: "日常吐槽",
    tone: "呆萌吐槽",
    title: "已讀不回企鵝",
    caption: "已讀哦",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f1f5f9"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 半月死魚眼與腮紅 -->
      <circle cx="206" cy="266" r="12" fill="#3a3532"/>
      <circle cx="202" cy="262" r="3.5" fill="#ffffff"/>
      <circle cx="306" cy="266" r="12" fill="#3a3532"/>
      <circle cx="302" cy="262" r="3.5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="280" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 手機 -->
      <rect x="220" y="324" width="72" height="86" rx="12" fill="#334155" stroke="#3a3532" stroke-width="8"/>
      <rect x="230" y="336" width="52" height="58" rx="6" fill="#bae6fd"/>
      <!-- 拿手機小手 -->
      <path d="M186 352 Q214 356 224 388 Q196 398 178 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M326 352 Q298 356 288 388 Q316 398 334 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="424" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="424" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">已讀哦</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-bsod-svg",
    category: "work",
    categoryLabel: "職場吐槽",
    tone: "崩潰可愛",
    title: "腦袋當機企鵝",
    caption: "當機中",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#e0f2fe"/>
      <!-- 轉圈圈符號 -->
      <circle cx="364" cy="196" r="24" fill="none" stroke="#3a3532" stroke-width="7" stroke-dasharray="14 8"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 螺旋眼珠 -->
      <circle cx="206" cy="264" r="16" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="206" cy="264" r="6" fill="#3a3532"/>
      <circle cx="306" cy="264" r="16" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="306" cy="264" r="6" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 抱頭小手 -->
      <path d="M150 282 Q122 248 152 232 Q180 246 178 282 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M362 282 Q390 248 360 232 Q332 246 334 282 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">當機中</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-broke-svg",
    category: "daily",
    categoryLabel: "日常吐槽",
    tone: "社畜共鳴",
    title: "錢包空空企鵝",
    caption: "吃土了",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fef3c7"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="14" fill="#3a3532"/>
      <circle cx="201" cy="259" r="4.5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="14" fill="#3a3532"/>
      <circle cx="301" cy="259" r="4.5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 空錢包 -->
      <rect x="204" y="332" width="104" height="72" rx="14" fill="#a16207" stroke="#3a3532" stroke-width="8"/>
      <path d="M236 332 Q256 352 276 332" fill="none" stroke="#3a3532" stroke-width="6"/>
      <!-- 翻錢包小手 -->
      <path d="M168 352 Q196 358 206 388 Q178 398 160 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M344 352 Q316 358 306 388 Q334 398 352 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">吃土了</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-blame-svg",
    category: "work",
    categoryLabel: "職場吐槽",
    tone: "呆萌吐槽",
    title: "甩鍋推責企鵝",
    caption: "不是我",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff1f2"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 心虛看旁邊的眼珠 -->
      <circle cx="206" cy="264" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="213" cy="264" r="6" fill="#3a3532"/>
      <circle cx="306" cy="264" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="313" cy="264" r="6" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 指向右側的推鍋小手 -->
      <path d="M142 332 Q108 352 126 382 Q148 386 160 362 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M332 328 Q386 318 408 334 Q394 358 346 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">不是我</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-drama-svg",
    category: "daily",
    categoryLabel: "日常吐槽",
    tone: "熱血搞笑",
    title: "內心炸裂企鵝",
    caption: "戲很多",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fdf2f8"/>
      <!-- 爆裂火花 -->
      <polygon points="256,118 274,162 322,154 294,192 332,218 284,226 276,264 256,232 236,264 228,226 180,218 218,192 190,154 238,162" fill="#fde047" stroke="#3a3532" stroke-width="6" stroke-linejoin="round"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 誇張大眼 -->
      <circle cx="206" cy="264" r="18" fill="#ffffff" stroke="#3a3532" stroke-width="7"/>
      <circle cx="206" cy="264" r="6.5" fill="#3a3532"/>
      <circle cx="306" cy="264" r="18" fill="#ffffff" stroke="#3a3532" stroke-width="7"/>
      <circle cx="306" cy="264" r="6.5" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="21" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="21" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 浮誇攤手 -->
      <path d="M148 318 Q106 286 128 262 Q162 276 176 314 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M364 318 Q406 286 384 262 Q350 276 336 314 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">戲很多</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-flex-svg",
    category: "daily",
    categoryLabel: "日常吐槽",
    tone: "元氣鼓勵",
    title: "自信爆棚企鵝",
    caption: "穩啦穩",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fefce8"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 墨鏡造型但保留腮紅與喙 -->
      <rect x="176" y="250" width="64" height="30" rx="10" fill="#3a3532"/>
      <rect x="272" y="250" width="64" height="30" rx="10" fill="#3a3532"/>
      <line x1="240" y1="264" x2="272" y2="264" stroke="#3a3532" stroke-width="8"/>
      <circle cx="198" cy="262" r="4" fill="#ffffff"/>
      <circle cx="294" cy="262" r="4" fill="#ffffff"/>
      <ellipse cx="176" cy="294" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="294" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="288" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 雙手叉腰 -->
      <path d="M142 332 Q108 354 128 386 Q152 390 166 364 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M370 332 Q404 354 384 386 Q360 390 346 364 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">穩啦穩</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-melt-svg",
    category: "daily",
    categoryLabel: "日常吐槽",
    tone: "療癒暖心",
    title: "躺平融化企鵝",
    caption: "不想動",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff7ed"/>
      <!-- 融化扁身 -->
      <ellipse cx="256" cy="356" rx="134" ry="70" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="368" rx="98" ry="48" fill="#ffffff"/>
      <!-- 半瞇眼與腮紅 -->
      <circle cx="206" cy="328" r="11" fill="#3a3532"/>
      <circle cx="202" cy="324" r="3.5" fill="#ffffff"/>
      <circle cx="306" cy="328" r="11" fill="#3a3532"/>
      <circle cx="302" cy="324" r="3.5" fill="#ffffff"/>
      <ellipse cx="178" cy="348" rx="18" ry="9" fill="#ffccd5"/>
      <ellipse cx="334" cy="348" rx="18" ry="9" fill="#ffccd5"/>
      <ellipse cx="256" cy="342" rx="16" ry="8" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 攤平小手 -->
      <path d="M126 364 Q92 384 114 402 Q146 404 156 382 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M386 364 Q420 384 398 402 Q366 404 356 382 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="426" rx="22" ry="11" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="426" rx="22" ry="11" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">不想動</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-ghost-svg",
    category: "daily",
    categoryLabel: "日常吐槽",
    tone: "呆萌吐槽",
    title: "社恐隱身企鵝",
    caption: "我不在",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f5f3ff"/>
      <!-- 紙箱／遮掩罩 -->
      <rect x="156" y="218" width="200" height="196" rx="22" fill="#d6b48c" stroke="#3a3532" stroke-width="10"/>
      <!-- 偷看縫隙眼珠與腮紅 -->
      <circle cx="216" cy="296" r="13" fill="#3a3532"/>
      <circle cx="212" cy="292" r="4" fill="#ffffff"/>
      <circle cx="296" cy="296" r="13" fill="#3a3532"/>
      <circle cx="292" cy="292" r="4" fill="#ffffff"/>
      <ellipse cx="192" cy="318" rx="17" ry="9" fill="#ffccd5"/>
      <ellipse cx="320" cy="318" rx="17" ry="9" fill="#ffccd5"/>
      <ellipse cx="256" cy="310" rx="15" ry="8" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 抓著箱緣的小手 -->
      <path d="M156 322 Q126 336 138 362 Q158 366 168 346 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M356 322 Q386 336 374 362 Q354 366 344 346 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="424" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="424" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">我不在</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-wifi-svg",
    category: "work",
    categoryLabel: "職場吐槽",
    tone: "熱血搞笑",
    title: "斷線逃生企鵝",
    caption: "訊號差",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#ecfeff"/>
      <!-- 斷線波紋 -->
      <path d="M214 188 Q256 154 298 188" fill="none" stroke="#94a3b8" stroke-width="9" stroke-linecap="round" stroke-dasharray="10 10"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="206" cy="264" r="5" fill="#3a3532"/>
      <circle cx="306" cy="264" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="6"/>
      <circle cx="306" cy="264" r="5" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 舉天線小手 -->
      <path d="M148 318 Q112 280 136 258 Q166 270 176 312 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M364 318 Q400 280 376 258 Q346 270 336 312 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">訊號差</text>
    </svg>`,
  },
 {
    id: "penguin-chiikawa-boba-svg",
    category: "daily",
    categoryLabel: "日常反應",
    tone: "療癒暖心",
    title: "吸珍奶企鵝",
    caption: "喝一口！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff7ed"/>
      <!-- 企鵝身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="16" fill="#3a3532"/>
      <circle cx="200" cy="258" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="16" fill="#3a3532"/>
      <circle cx="300" cy="258" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 珍奶杯與吸管 -->
      <rect x="218" y="328" width="76" height="84" rx="14" fill="#fde68a" stroke="#3a3532" stroke-width="8"/>
      <line x1="256" y1="286" x2="256" y2="338" stroke="#3a3532" stroke-width="8" stroke-linecap="round"/>
      <circle cx="238" cy="390" r="6" fill="#3a3532"/>
      <circle cx="256" cy="394" r="6" fill="#3a3532"/>
      <circle cx="274" cy="388" r="6" fill="#3a3532"/>
      <!-- 捧杯小手 -->
      <path d="M188 352 Q216 356 222 390 Q192 400 178 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M324 352 Q296 356 290 390 Q320 400 334 374 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">喝一口！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-thumbsup-svg",
    category: "work",
    categoryLabel: "職場回覆",
    tone: "元氣鼓勵",
    title: "比讚給力企鵝",
    caption: "太讚啦！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f0fdf4"/>
      <!-- 閃亮星星 -->
      <path d="M126 196 L132 210 L146 216 L132 222 L126 236 L120 222 L106 216 L120 210 Z" fill="#ffe066" stroke="#3a3532" stroke-width="5" stroke-linejoin="round"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="16" fill="#3a3532"/>
      <circle cx="200" cy="258" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="16" fill="#3a3532"/>
      <circle cx="300" cy="258" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <path d="M238 304 Q256 322 274 304" fill="none" stroke="#3a3532" stroke-width="7" stroke-linecap="round"/>
      <!-- 左手叉腰、右手比讚 -->
      <path d="M142 332 Q108 352 126 382 Q148 386 160 362 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M332 332 Q378 320 388 286 Q408 286 404 316 Q400 356 348 362 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">太讚啦！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-typing-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "社畜共鳴",
    title: "狂敲鍵盤企鵝",
    caption: "打字中…",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#eef2ff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="306" rx="116" ry="104" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="326" rx="86" ry="76" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="258" r="15" fill="#3a3532"/>
      <circle cx="201" cy="253" r="5" fill="#ffffff"/>
      <circle cx="306" cy="258" r="15" fill="#3a3532"/>
      <circle cx="301" cy="253" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="282" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="282" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="274" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 鍵盤 -->
      <rect x="148" y="366" width="216" height="52" rx="12" fill="#cbd5e1" stroke="#3a3532" stroke-width="8"/>
      <line x1="174" y1="388" x2="210" y2="388" stroke="#3a3532" stroke-width="6" stroke-linecap="round"/>
      <line x1="234" y1="388" x2="278" y2="388" stroke="#3a3532" stroke-width="6" stroke-linecap="round"/>
      <line x1="302" y1="388" x2="338" y2="388" stroke="#3a3532" stroke-width="6" stroke-linecap="round"/>
      <!-- 敲鍵盤小手 -->
      <path d="M174 334 Q194 344 206 372 Q180 380 166 358 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M338 334 Q318 344 306 372 Q332 380 346 358 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="434" rx="22" ry="11" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="434" rx="22" ry="11" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">打字中…</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-mail-svg",
    category: "work",
    categoryLabel: "職場回覆",
    tone: "療癒暖心",
    title: "寄出信件企鵝",
    caption: "已寄出！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f0f9ff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <path d="M192 264 Q208 248 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 248 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 信封 -->
      <rect x="196" y="328" width="120" height="80" rx="12" fill="#ffffff" stroke="#3a3532" stroke-width="8"/>
      <path d="M196 334 L256 376 L316 334" fill="none" stroke="#3a3532" stroke-width="7" stroke-linejoin="round"/>
      <!-- 托信封小手 -->
      <path d="M162 356 Q192 364 202 396 Q172 404 156 378 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M350 356 Q320 364 310 396 Q340 404 356 378 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">已寄出！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-tv-svg",
    category: "daily",
    categoryLabel: "日常反應",
    tone: "呆萌吐槽",
    title: "追劇吃零食企鵝",
    caption: "追劇囉",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#faf5ff"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 星星眼與腮紅 -->
      <polygon points="206,248 212,260 225,260 215,268 219,280 206,273 193,280 197,268 187,260 200,260" fill="#ffe066" stroke="#3a3532" stroke-width="4"/>
      <polygon points="306,248 312,260 325,260 315,268 319,280 306,273 293,280 297,268 287,260 300,260" fill="#ffe066" stroke="#3a3532" stroke-width="4"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 爆米花桶 -->
      <polygon points="206,338 306,338 292,414 220,414" fill="#f43f5e" stroke="#3a3532" stroke-width="8" stroke-linejoin="round"/>
      <circle cx="226" cy="330" r="14" fill="#fef08a" stroke="#3a3532" stroke-width="6"/>
      <circle cx="256" cy="324" r="16" fill="#fef08a" stroke="#3a3532" stroke-width="6"/>
      <circle cx="286" cy="330" r="14" fill="#fef08a" stroke="#3a3532" stroke-width="6"/>
      <!-- 抓爆米花小手 -->
      <path d="M180 342 Q204 348 210 378 Q186 388 172 364 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M332 342 Q308 348 302 378 Q326 388 340 364 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="424" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="424" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">追劇囉</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-donut-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "甜甜撒嬌",
    title: "抱甜甜圈企鵝",
    caption: "好甜呀♡",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fdf2f8"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <path d="M192 264 Q208 248 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 248 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="22" ry="12" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="22" ry="12" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 甜甜圈 -->
      <circle cx="256" cy="364" r="44" fill="#f9a8d4" stroke="#3a3532" stroke-width="8"/>
      <circle cx="256" cy="364" r="15" fill="#ffffff" stroke="#3a3532" stroke-width="7"/>
      <!-- 抱圈小手 -->
      <path d="M194 344 Q216 352 218 386 Q192 394 180 370 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M318 344 Q296 352 294 386 Q320 394 332 370 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">好甜呀♡</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-photo-svg",
    category: "daily",
    categoryLabel: "日常反應",
    tone: "軟萌可愛",
    title: "拿相機拍照企鵝",
    caption: "拍一張！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f8fafc"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <circle cx="206" cy="264" r="15" fill="#3a3532"/>
      <circle cx="201" cy="259" r="5" fill="#ffffff"/>
      <circle cx="306" cy="264" r="15" fill="#3a3532"/>
      <circle cx="301" cy="259" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 相機 -->
      <rect x="200" y="330" width="112" height="72" rx="14" fill="#334155" stroke="#3a3532" stroke-width="8"/>
      <circle cx="256" cy="366" r="22" fill="#bae6fd" stroke="#3a3532" stroke-width="7"/>
      <circle cx="292" cy="346" r="6" fill="#fde047"/>
      <!-- 舉相機小手 -->
      <path d="M166 346 Q194 352 204 384 Q176 396 158 372 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M346 346 Q318 352 308 384 Q336 396 354 372 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">拍一張！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-rainy-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "療癒暖心",
    title: "淋雨委屈企鵝",
    caption: "下雨了…",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#eff6ff"/>
      <!-- 雨滴 -->
      <path d="M148 188 Q156 206 148 216 Q140 206 148 188 Z" fill="#7dd3fc" stroke="#3a3532" stroke-width="4"/>
      <path d="M364 196 Q372 214 364 224 Q356 214 364 196 Z" fill="#7dd3fc" stroke="#3a3532" stroke-width="4"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 委屈眼與腮紅 -->
      <circle cx="206" cy="266" r="14" fill="#3a3532"/>
      <circle cx="201" cy="261" r="4.5" fill="#ffffff"/>
      <circle cx="306" cy="266" r="14" fill="#3a3532"/>
      <circle cx="301" cy="261" r="4.5" fill="#ffffff"/>
      <ellipse cx="176" cy="290" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="290" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="282" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 抱緊自己小手 -->
      <path d="M168 334 Q212 344 242 368 Q208 386 164 366 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M344 334 Q300 344 270 368 Q304 386 348 366 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">下雨了…</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-cheers-svg",
    category: "daily",
    categoryLabel: "節慶祝福",
    tone: "熱血搞笑",
    title: "舉杯慶功企鵝",
    caption: "乾杯啦！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fefce8"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 眼睛與腮紅 -->
      <path d="M192 264 Q208 248 224 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M288 264 Q304 248 320 264" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 雙手舉杯 -->
      <path d="M156 322 Q124 286 144 266 Q174 276 184 316 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M356 322 Q388 286 368 266 Q338 276 328 316 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <rect x="116" y="218" width="54" height="64" rx="10" fill="#fde047" stroke="#3a3532" stroke-width="7"/>
      <rect x="342" y="218" width="54" height="64" rx="10" fill="#fb923c" stroke="#3a3532" stroke-width="7"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">乾杯啦！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-afk-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "呆萌吐槽",
    title: "靈魂出竅摸魚企鵝",
    caption: "已登出",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f1f5f9"/>
      <!-- 飄出小靈魂 -->
      <circle cx="364" cy="184" r="24" fill="#ffffff" fill-opacity="0.9" stroke="#3a3532" stroke-width="6"/>
      <circle cx="356" cy="180" r="4" fill="#3a3532"/>
      <circle cx="372" cy="180" r="4" fill="#3a3532"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 豆豆眼與腮紅 -->
      <circle cx="206" cy="266" r="10" fill="#3a3532"/>
      <circle cx="306" cy="266" r="10" fill="#3a3532"/>
      <ellipse cx="176" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="19" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="280" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 垂手小翅 -->
      <path d="M148 326 Q116 346 134 374 Q158 378 172 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M364 326 Q396 346 378 374 Q354 378 340 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">已登出</text>
    </svg>`,
  }, 
 {
    id: "penguin-chiikawa-wahaha-svg",
    category: "daily",
    categoryLabel: "日常反應",
    tone: "軟萌可愛",
    title: "呀哈～興奮企鵝",
    caption: "呀哈！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff9f0"/>
      <!-- 興奮閃光 -->
      <path d="M128 190 L134 206 L150 212 L134 218 L128 234 L122 218 L106 212 L122 206 Z" fill="#ffe066" stroke="#3a3532" stroke-width="5" stroke-linejoin="round"/>
      <path d="M386 170 L391 182 L403 187 L391 192 L386 204 L381 192 L369 187 L381 182 Z" fill="#ffe066" stroke="#3a3532" stroke-width="5" stroke-linejoin="round"/>
      <!-- 小翅膀高舉 -->
      <path d="M168 308 Q116 250 132 222 Q166 234 196 286 Z" fill="#7c8791" stroke="#3a3532" stroke-width="10" stroke-linejoin="round"/>
      <path d="M344 308 Q396 250 380 222 Q346 234 316 286 Z" fill="#7c8791" stroke="#3a3532" stroke-width="10" stroke-linejoin="round"/>
      <!-- 圓滾滾身體 -->
      <ellipse cx="256" cy="306" rx="122" ry="118" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="328" rx="92" ry="86" fill="#ffffff"/>
      <!-- 閃亮大眼 -->
      <circle cx="206" cy="264" r="18" fill="#3a3532"/>
      <circle cx="200" cy="256" r="6" fill="#ffffff"/>
      <circle cx="212" cy="270" r="3" fill="#ffffff"/>
      <circle cx="306" cy="264" r="18" fill="#3a3532"/>
      <circle cx="300" cy="256" r="6" fill="#ffffff"/>
      <circle cx="312" cy="270" r="3" fill="#ffffff"/>
      <!-- 腮紅與斜線 -->
      <ellipse cx="176" cy="292" rx="22" ry="12" fill="#ffccd5"/>
      <ellipse cx="336" cy="292" rx="22" ry="12" fill="#ffccd5"/>
      <line x1="168" y1="296" x2="174" y2="288" stroke="#f28482" stroke-width="3" stroke-linecap="round"/>
      <line x1="178" y1="296" x2="184" y2="288" stroke="#f28482" stroke-width="3" stroke-linecap="round"/>
      <line x1="328" y1="296" x2="334" y2="288" stroke="#f28482" stroke-width="3" stroke-linecap="round"/>
      <line x1="338" y1="296" x2="344" y2="288" stroke="#f28482" stroke-width="3" stroke-linecap="round"/>
      <!-- 開心張嘴與喙 -->
      <ellipse cx="256" cy="278" rx="18" ry="10" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <path d="M238 302 Q256 326 274 302 Z" fill="#f28482" stroke="#3a3532" stroke-width="6" stroke-linejoin="round"/>
      <!-- 腳 -->
      <ellipse cx="206" cy="422" rx="24" ry="14" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="306" cy="422" rx="24" ry="14" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="56" font-weight="900" fill="#3a3532" letter-spacing="4">呀哈！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-cry-svg",
    category: "daily",
    categoryLabel: "日常反應",
    tone: "崩潰可愛",
    title: "哇泣哭哭企鵝",
    caption: "嗚哇…",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f0f5fa"/>
      <!-- 身體 -->
      <ellipse cx="256" cy="316" rx="118" ry="110" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="88" ry="82" fill="#ffffff"/>
      <!-- 眼淚瀑布 -->
      <path d="M188 280 Q176 340 162 400 L196 400 Q206 340 208 280 Z" fill="#a2d2ff" stroke="#3a3532" stroke-width="6" stroke-linejoin="round"/>
      <path d="M324 280 Q336 340 350 400 L316 400 Q306 340 304 280 Z" fill="#a2d2ff" stroke="#3a3532" stroke-width="6" stroke-linejoin="round"/>
      <!-- 擠眼哭哭 -->
      <path d="M182 260 Q206 276 226 254" fill="none" stroke="#3a3532" stroke-width="10" stroke-linecap="round"/>
      <path d="M330 260 Q306 276 286 254" fill="none" stroke="#3a3532" stroke-width="10" stroke-linecap="round"/>
      <!-- 臉紅 -->
      <ellipse cx="176" cy="288" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="18" ry="10" fill="#ffccd5"/>
      <!-- 自然貼側的遮眼小手 -->
      <path d="M150 326 Q130 288 158 274 Q184 284 182 326 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M362 326 Q382 288 354 274 Q328 284 330 326 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 嚎啕大哭嘴與喙 -->
      <ellipse cx="256" cy="280" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <ellipse cx="256" cy="318" rx="28" ry="22" fill="#f28482" stroke="#3a3532" stroke-width="7"/>
      <path d="M234 328 Q256 314 278 328" fill="#ffccd5"/>
      <!-- 腳 -->
      <ellipse cx="210" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="302" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="54" font-weight="900" fill="#3a3532" letter-spacing="4">嗚哇…</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-huh-svg",
    category: "daily",
    categoryLabel: "日常反應",
    tone: "呆萌吐槽",
    title: "蛤？黑人問號企鵝",
    caption: "蛤？",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f8f6f0"/>
      <!-- 問號群 -->
      <text x="128" y="196" font-size="58" font-weight="900" fill="#f28482" stroke="#3a3532" stroke-width="4">?</text>
      <text x="366" y="182" font-size="72" font-weight="900" fill="#ffe066" stroke="#3a3532" stroke-width="4">?</text>
      <!-- 歪頭身體 -->
      <g transform="rotate(6 256 320)">
        <!-- 順著身體弧度微張的小手 -->
        <path d="M150 324 Q108 328 112 356 Q134 370 166 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
        <path d="M362 324 Q404 328 400 356 Q378 370 346 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
        <ellipse cx="256" cy="316" rx="118" ry="110" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
        <ellipse cx="256" cy="336" rx="88" ry="82" fill="#ffffff"/>
        <!-- 呆滯豆豆眼 -->
        <circle cx="212" cy="264" r="10" fill="#3a3532"/>
        <circle cx="300" cy="264" r="10" fill="#3a3532"/>
        <ellipse cx="182" cy="288" rx="18" ry="10" fill="#ffccd5"/>
        <ellipse cx="330" cy="288" rx="18" ry="10" fill="#ffccd5"/>
        <!-- 喙與微張小嘴 -->
        <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
        <circle cx="256" cy="306" r="8" fill="#3a3532"/>
        <ellipse cx="206" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
        <ellipse cx="306" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      </g>
      <text x="256" y="96" text-anchor="middle" font-size="56" font-weight="900" fill="#3a3532" letter-spacing="4">蛤？</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-weeding-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "努力加油",
    title: "認真除草企鵝",
    caption: "努力中…",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f3f9ee"/>
      <!-- 草地 -->
      <ellipse cx="256" cy="426" rx="140" ry="24" fill="#b7e4c7" stroke="#3a3532" stroke-width="6"/>
      <!-- 左手叉腰 -->
      <path d="M142 332 Q108 352 126 382 Q148 386 160 362 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 企鵝 -->
      <ellipse cx="242" cy="316" rx="112" ry="106" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="248" cy="336" rx="82" ry="78" fill="#ffffff"/>
      <!-- 右手自然往前伸去拔草 -->
      <path d="M324 334 Q368 344 374 378 Q352 388 326 364 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 認真頭帶 -->
      <path d="M148 232 Q242 212 336 232" fill="none" stroke="#f28482" stroke-width="18" stroke-linecap="round"/>
      <path d="M148 232 Q242 212 336 232" fill="none" stroke="#3a3532" stroke-width="4" stroke-linecap="round"/>
      <!-- 眼神 -->
      <circle cx="204" cy="272" r="13" fill="#3a3532"/>
      <circle cx="200" cy="267" r="4" fill="#ffffff"/>
      <circle cx="288" cy="272" r="13" fill="#3a3532"/>
      <circle cx="284" cy="267" r="4" fill="#ffffff"/>
      <ellipse cx="176" cy="296" rx="16" ry="9" fill="#ffccd5"/>
      <ellipse cx="316" cy="296" rx="16" ry="9" fill="#ffccd5"/>
      <ellipse cx="246" cy="288" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 小汗滴 -->
      <path d="M352 228 Q364 246 352 258 Q340 246 352 228 Z" fill="#a2d2ff" stroke="#3a3532" stroke-width="5"/>
      <!-- 手拔小草 -->
      <path d="M358 416 Q350 374 334 362 M358 416 Q372 368 394 358" fill="none" stroke="#52b788" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="196" cy="420" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="288" cy="420" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">努力中…</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-ramen-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "療癒暖心",
    title: "吃拉麵企鵝",
    caption: "吃飽飽～",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff6eb"/>
      <!-- 企鵝上半身 -->
      <ellipse cx="256" cy="296" rx="116" ry="102" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="316" rx="86" ry="74" fill="#ffffff"/>
      <!-- 幸福瞇眼 -->
      <path d="M192 260 Q210 242 228 260" fill="none" stroke="#3a3532" stroke-width="10" stroke-linecap="round"/>
      <path d="M284 260 Q302 242 320 260" fill="none" stroke="#3a3532" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="176" cy="284" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="284" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="276" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 筷子從碗內夾麵延伸到嘴前 -->
      <path d="M236 336 Q248 312 254 294" fill="none" stroke="#f4d35e" stroke-width="7" stroke-linecap="round"/>
      <path d="M276 336 Q264 312 258 294" fill="none" stroke="#f4d35e" stroke-width="7" stroke-linecap="round"/>
      <!-- 超大拉麵碗 -->
      <path d="M126 334 Q256 468 386 334 Z" fill="#f28482" stroke="#3a3532" stroke-width="10" stroke-linejoin="round"/>
      <ellipse cx="256" cy="334" rx="130" ry="28" fill="#ffe5b4" stroke="#3a3532" stroke-width="8"/>
      <!-- 內扣捧碗的小手（疊在碗側前緣） -->
      <path d="M138 338 Q166 344 184 378 Q154 394 134 368 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M374 338 Q346 344 328 378 Q358 394 378 368 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 鳴門捲與蔥花 -->
      <circle cx="206" cy="332" r="18" fill="#ffffff" stroke="#3a3532" stroke-width="5"/>
      <path d="M206 324 A8 8 0 1 1 198 332" fill="none" stroke="#f28482" stroke-width="5" stroke-linecap="round"/>
      <circle cx="308" cy="334" r="10" fill="#70e000" stroke="#3a3532" stroke-width="4"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">吃飽飽～</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-offwork-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "社畜共鳴",
    title: "下班衝呀企鵝",
    caption: "下班囉！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#eef6ff"/>
      <!-- 速度線 -->
      <line x1="88" y1="260" x2="140" y2="260" stroke="#a2d2ff" stroke-width="8" stroke-linecap="round"/>
      <line x1="72" y1="310" x2="132" y2="310" stroke="#a2d2ff" stroke-width="8" stroke-linecap="round"/>
      <line x1="94" y1="360" x2="144" y2="360" stroke="#a2d2ff" stroke-width="8" stroke-linecap="round"/>
      <!-- 奔跑傾斜身體 -->
      <g transform="rotate(14 268 310)">
        <!-- 奔跑擺臂（一前一後更自然） -->
        <path d="M168 312 Q122 292 128 326 Q146 346 178 338 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
        <path d="M362 326 Q408 334 402 364 Q376 376 346 356 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
        <ellipse cx="268" cy="316" rx="112" ry="104" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
        <ellipse cx="282" cy="336" rx="80" ry="74" fill="#ffffff"/>
        <!-- 閃亮期待眼 -->
        <circle cx="242" cy="268" r="16" fill="#3a3532"/>
        <circle cx="236" cy="262" r="5" fill="#ffffff"/>
        <circle cx="326" cy="268" r="16" fill="#3a3532"/>
        <circle cx="320" cy="262" r="5" fill="#ffffff"/>
        <ellipse cx="218" cy="292" rx="16" ry="9" fill="#ffccd5"/>
        <ellipse cx="348" cy="292" rx="16" ry="9" fill="#ffccd5"/>
        <ellipse cx="286" cy="282" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
        <!-- 對齊衣領下方的紅色小領帶 -->
        <polygon points="286,304 262,332 286,368 310,332" fill="#f28482" stroke="#3a3532" stroke-width="6" stroke-linejoin="round"/>
        <!-- 奔跑小腳 -->
        <ellipse cx="218" cy="416" rx="26" ry="14" fill="#ffb347" stroke="#3a3532" stroke-width="8" transform="rotate(-24 218 416)"/>
        <ellipse cx="316" cy="422" rx="26" ry="14" fill="#ffb347" stroke="#3a3532" stroke-width="8" transform="rotate(18 316 422)"/>
      </g>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">下班囉！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-pajama-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "軟萌可愛",
    title: "睡午覺流口水企鵝",
    caption: "晚安 Zzz",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f5f0ff"/>
      <!-- Zzz -->
      <text x="348" y="210" font-size="40" font-weight="900" fill="#9d4edd">Z</text>
      <text x="382" y="176" font-size="30" font-weight="900" fill="#9d4edd">z</text>
      <!-- 枕頭 -->
      <rect x="96" y="346" width="320" height="88" rx="40" fill="#ffd6e0" stroke="#3a3532" stroke-width="10"/>
      <!-- 圓滾滾趴睡企鵝 -->
      <ellipse cx="256" cy="306" rx="124" ry="96" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="328" rx="90" ry="66" fill="#ffffff"/>
      <!-- 趴睡貼枕頭的小手 -->
      <path d="M138 332 Q108 352 128 372 Q158 374 168 352 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M374 332 Q404 352 384 372 Q354 374 344 352 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 睡眼 -->
      <path d="M192 288 Q210 302 228 288" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <path d="M284 288 Q302 302 320 288" fill="none" stroke="#3a3532" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="176" cy="306" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="306" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="298" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 睡覺吹泡泡 -->
      <circle cx="298" cy="306" r="24" fill="#e0f2fe" fill-opacity="0.85" stroke="#3a3532" stroke-width="6"/>
      <circle cx="290" cy="298" r="6" fill="#ffffff"/>
      <text x="256" y="96" text-anchor="middle" font-size="50" font-weight="900" fill="#3a3532" letter-spacing="4">晚安 Zzz</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-praise-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "療癒暖心",
    title: "好棒棒讚美企鵝",
    caption: "好棒棒！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fffdf0"/>
      <!-- 小花圈背景 -->
      <circle cx="146" cy="236" r="14" fill="#ffccd5" stroke="#3a3532" stroke-width="4"/>
      <circle cx="366" cy="236" r="14" fill="#bde0fe" stroke="#3a3532" stroke-width="4"/>
      <!-- 企鵝身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 超大眼睛 -->
      <circle cx="208" cy="264" r="16" fill="#3a3532"/>
      <circle cx="202" cy="258" r="5" fill="#ffffff"/>
      <circle cx="304" cy="264" r="16" fill="#3a3532"/>
      <circle cx="298" cy="258" r="5" fill="#ffffff"/>
      <ellipse cx="176" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="20" ry="11" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 拍手小翅膀 -->
      <ellipse cx="222" cy="356" rx="24" ry="34" fill="#7c8791" stroke="#3a3532" stroke-width="8" transform="rotate(-20 222 356)"/>
      <ellipse cx="290" cy="356" rx="24" ry="34" fill="#7c8791" stroke="#3a3532" stroke-width="8" transform="rotate(20 290 356)"/>
      <!-- 舉高滿分牌 -->
      <g transform="rotate(-12 152 292)">
        <rect x="116" y="256" width="76" height="62" rx="12" fill="#ffe066" stroke="#3a3532" stroke-width="6"/>
        <text x="154" y="298" text-anchor="middle" font-size="30" font-weight="900" fill="#e63946">100</text>
      </g>
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">好棒棒！</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-fight-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "熱血搞笑",
    title: "討伐出動企鵝",
    caption: "衝鴨討伐",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#fff0f3"/>
      <!-- 左側助威小手 -->
      <path d="M142 328 Q106 318 116 350 Q138 366 160 348 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <!-- 企鵝身體 -->
      <ellipse cx="242" cy="316" rx="112" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="242" cy="336" rx="82" ry="78" fill="#ffffff"/>
      <!-- 粉紅討伐棒（穿過右手握把位置） -->
      <line x1="336" y1="400" x2="394" y2="196" stroke="#3a3532" stroke-width="20" stroke-linecap="round"/>
      <line x1="336" y1="400" x2="394" y2="196" stroke="#ff8fab" stroke-width="10" stroke-linecap="round"/>
      <path d="M372 192 L416 206 L410 162 Z" fill="#ffe066" stroke="#3a3532" stroke-width="6" stroke-linejoin="round"/>
        <!-- 右手包覆握住討伐棒 -->
      <path d="M322 316 Q364 316 364 344 Q346 364 320 346 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M336 332 L364 338" stroke="#3a3532" stroke-width="6" stroke-linecap="round"/>
      <!-- 認真眉毛與大眼 -->
      <line x1="176" y1="242" x2="216" y2="254" stroke="#3a3532" stroke-width="8" stroke-linecap="round"/>
      <line x1="308" y1="242" x2="268" y2="254" stroke="#3a3532" stroke-width="8" stroke-linecap="round"/>
      <circle cx="198" cy="268" r="15" fill="#3a3532"/>
      <circle cx="193" cy="262" r="5" fill="#ffffff"/>
      <circle cx="286" cy="268" r="15" fill="#3a3532"/>
      <circle cx="281" cy="262" r="5" fill="#ffffff"/>
      <ellipse cx="168" cy="292" rx="16" ry="9" fill="#ffccd5"/>
      <ellipse cx="316" cy="292" rx="16" ry="9" fill="#ffccd5"/>
      <ellipse cx="242" cy="284" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <ellipse cx="196" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="288" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">衝鴨討伐</text>
    </svg>`,
  },
  {
    id: "penguin-chiikawa-money-svg",
    category: "work",
    categoryLabel: "職場生活",
    tone: "社畜共鳴",
    title: "發薪水囉企鵝",
    caption: "發薪啦！",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <circle cx="256" cy="280" r="184" fill="#f0fff4"/>
      <!-- 金幣飛舞 -->
      <circle cx="142" cy="212" r="22" fill="#ffe066" stroke="#3a3532" stroke-width="6"/>
      <text x="142" y="221" text-anchor="middle" font-size="24" font-weight="900" fill="#3a3532">$</text>
      <circle cx="372" cy="222" r="22" fill="#ffe066" stroke="#3a3532" stroke-width="6"/>
      <text x="372" y="231" text-anchor="middle" font-size="24" font-weight="900" fill="#3a3532">$</text>
      <!-- 企鵝身體 -->
      <ellipse cx="256" cy="316" rx="116" ry="108" fill="#7c8791" stroke="#3a3532" stroke-width="10"/>
      <ellipse cx="256" cy="336" rx="86" ry="78" fill="#ffffff"/>
      <!-- 星星眼 -->
      <polygon points="208,244 214,258 228,258 217,267 221,280 208,272 195,280 199,267 188,258 202,258" fill="#ffe066" stroke="#3a3532" stroke-width="4"/>
      <polygon points="304,244 310,258 324,258 313,267 317,280 304,272 291,280 295,267 284,258 298,258" fill="#ffe066" stroke="#3a3532" stroke-width="4"/>
      <ellipse cx="176" cy="288" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="336" cy="288" rx="18" ry="10" fill="#ffccd5"/>
      <ellipse cx="256" cy="278" rx="16" ry="9" fill="#ffb347" stroke="#3a3532" stroke-width="6"/>
      <!-- 抱著的薪水袋 -->
      <rect x="206" y="314" width="100" height="82" rx="14" fill="#d8f3dc" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="368" text-anchor="middle" font-size="36" font-weight="900" fill="#2d6a4f">¥$</text>
      <!-- 內扣抱袋的小手（疊在薪水袋前緣） -->
      <path d="M184 334 Q216 344 222 378 Q194 388 180 364 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <path d="M328 334 Q296 344 290 378 Q318 388 332 364 Z" fill="#7c8791" stroke="#3a3532" stroke-width="9" stroke-linejoin="round"/>
      <ellipse cx="208" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <ellipse cx="304" cy="422" rx="22" ry="12" fill="#ffb347" stroke="#3a3532" stroke-width="8"/>
      <text x="256" y="96" text-anchor="middle" font-size="52" font-weight="900" fill="#3a3532" letter-spacing="4">發薪啦！</text>
    </svg>`,
  },
  {
    id: "penguin-goodmorning-svg",
    category: "daily",
    categoryLabel: "日常祝福",
    tone: "元氣早安",
    title: "早安企鵝",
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
    title: "晚安企鵝",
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
    title: "謝謝你企鵝",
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
    title: "加油企鵝",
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
    title: "拍謝企鵝",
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
    title: "想你了企鵝",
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
    title: "沒問題企鵝",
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
    title: "等你喔企鵝",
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
    title: "恭喜恭喜企鵝",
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
    title: "畢業快樂企鵝",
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
    title: "喬遷之喜企鵝",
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
    title: "榮升恭喜企鵝",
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
    title: "新婚快樂企鵝",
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
    title: "母親節快樂企鵝",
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
    title: "父親節快樂企鵝",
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
    title: "情人節快樂企鵝",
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
    title: "跨年快樂企鵝",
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
    title: "天冷保暖企鵝",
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
    title: "夏天消暑企鵝",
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
    title: "旅途愉快企鵝",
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
    title: "早日康復企鵝",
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
      category: "newyear",
      categoryLabel: "農曆春節",
      tone: "喜氣熱鬧",
      title: "新年快樂企鵝",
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
      category: "newyear",
      categoryLabel: "農曆春節",
      tone: "俏皮可愛",
      title: "元宵吃飽飽企鵝",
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
      title: "愛你唷企鵝",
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
      title: "端午安康企鵝",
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
      title: "中秋節快樂企鵝",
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
      title: "不給糖就搗蛋企鵝",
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
      title: "聖誕快樂企鵝",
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
      title: "生日快樂企鵝",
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
      title: "天天開心企鵝",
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