import HomeClient from "./HomeClient";
import { ALL_TOOLS, STICKERS, TOOLS } from "@/data/tools";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "叮鈴百寶箱",
  description: "免費實用工具與資源庫｜懶人必備的免費工具大全",
};

export default function HomePage() {
  return (
    <HomeClient
      tools={TOOLS}
      stickers={STICKERS}
      allTools={ALL_TOOLS}
      changelogHref="/changelog"
      blogHref="/blog"
    />
  );
}