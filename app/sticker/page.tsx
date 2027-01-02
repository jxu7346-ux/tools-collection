import type { Metadata } from "next";
import FestivalStickerBoard from "@/components/StickerBoard";

export const metadata: Metadata = {
  title: "免費貼圖庫｜可愛、日常、節慶貼圖一鍵複製，支援 LINE、Facebook、IG等社群媒體 | 叮鈴百寶箱",
  description: "免下載、免登入！精選多款可愛、日常、節慶祝賀貼圖，依節日或聊天情境快速挑選。點擊一下即可一鍵複製圖片，輕鬆貼到 LINE、IG 或 FB 留言區，讓回訊更生動！",
};

export default function StickerBoard() {
  return < FestivalStickerBoard />;
}