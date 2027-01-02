export interface ToolItem {
  slug: string;
  href: string;
  title: string;
  category: string;
  description: string;
  status: "active" | "coming_soon";
  tags: string[];
}

export const TOOLS: ToolItem[] = [
  {
    slug: "eq-reply",
    href: "/tools/eq-reply",
    title: "高情商回覆小抄",
    category: "職場溝通",
    description: "涵蓋台灣職場婉拒、催進度、跨部門溝通與群組回覆，支援自訂私人語錄",
    status: "active",
    tags: ["免登入", "本地儲存", "一鍵複製"],
  },
  {
    slug: "en-wishes",
    href: "/tools/en-wishes",
    title: "英文祝福用語複製",
    category: "節日與祝福",
    description: "生日、聖誕、新年、結婚與升遷英文祝福語，附語氣分類與一鍵複製。",
    status: "active",
    tags: ["英文", "賀卡", "一鍵複製"],
  },
  {
    slug: "ja-wishes",
    href: "/tools/ja-wishes",
    title: "日文祝福用語複製",
    category: "節日與祝福",
    description: "區分敬語與親友口語的日文祝賀句子，適合傳給日本朋友或合作夥伴。",
    status: "active",
    tags: ["日文", "敬語", "一鍵複製"],
  },
  {
    slug: "ko-wishes",
    href: "/tools/ko-wishes",
    title: "韓文祝福用語複製",
    category: "節日與祝福",
    description: "韓文生日、節慶與應援祝福用語，涵蓋敬語與平語情境。",
    status: "active",
    tags: ["韓文", "祝賀", "一鍵複製"],
  },
];

export const STICKERS: ToolItem[] = [
  {
    slug: "stickers",
    href: "/sticker",
    title: "免費貼圖一鍵複製",
    category: "節慶貼圖",
    description: "一鍵複製即可使用在Line、Facebook、Instagram等社群媒體對話匡",
    status: "active",
    tags: ["免登入", "本地儲存", "一鍵複製"],
  }
];


export const SVG_EDITOR: ToolItem[] = [
  {
  slug: "svg-sticker-drawer",
  href: "/svg-drawer",
  title: "免費線上SVG貼圖繪製與匯出工具",
  category: "編輯工具",
  description:
    "免登入、100% 瀏覽器本地運算的線上 SVG 向量繪圖板！支援畫筆、直線、矩形、圓形與自訂文字背景框，繪製後可自由移動與二次編輯，一鍵複製 SVG 程式碼、下載透明背景 SVG 或轉存 1024px 高清 PNG。",
  status: "active",
  tags: ["免登入", "本地運算", "SVG繪製", "PNG轉檔", "一鍵複製"],
},
];

export const ALL_TOOLS: ToolItem[] = [...TOOLS, ...STICKERS, ...SVG_EDITOR];