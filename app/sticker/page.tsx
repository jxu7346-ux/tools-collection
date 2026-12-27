import type { Metadata } from "next";
import FestivalStickerBoard from "@/components/StickerBoard";

export const metadata: Metadata = {
  title: "高情商回覆小抄 | 免費回覆與祝福用語工具",
  description: "瀏覽所有免費線上回覆與祝福用語複製工具，免登入、一鍵複製。",
};

export default function StickerBoard() {
  return < FestivalStickerBoard />;
}