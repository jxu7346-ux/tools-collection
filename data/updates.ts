export interface UpdateEntry {
  date: string;
  version: string;
  items: string[];
}

export const UPDATES: UpdateEntry[] = [
  {
    date: "2026-12-20",
    version: "v1.1.0",
    items: [
      "新增「所有工具」總覽頁、「部落格」與「更新日誌」頁面。",
      "調整全域導覽列，並強化手機版 RWD 體驗與分類列橫向捲動。",
      "新增免責聲明、聯絡、隱私權與關於頁面。",
    ],
  },
  {
    date: "2026-12-01",
    version: "v1.0.0",
    items: [
      "「高情商回覆小抄」上線，支援分類篩選、變數快填、自訂語錄。",
    ],
  },
];