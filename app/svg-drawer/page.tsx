import type { Metadata } from "next";
import SvgDrawerTool from "@/components/SvgDrawerTool";

export const metadata: Metadata = {
  title: "SVG 向量貼圖繪製與匯出工具",
  description:
    "免登入線上繪製 SVG 貼圖與圖示，完成後可一鍵複製 SVG 程式碼、下載 SVG 或轉存高清 PNG。",
};

export default function SvgDrawerPage() {
  return <SvgDrawerTool />;
}