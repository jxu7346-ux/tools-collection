import type { Metadata } from "next";
import TemplateCheatsheet, {
  type ReplyTemplate,
} from "@/components/TemplateCheatsheet";
import rawTemplates from "@/data/ko-wishes.json";

export const metadata: Metadata = {
  title: "韓文祝福用語複製｜生日、新年、升遷與結婚敬語一鍵複製",
  description:
    "免登入、支援韓文敬語與日常情境的祝福用語工具，收錄生日快樂、新年問候、職場升遷與結婚賀詞，支援變數替換與一鍵複製。",
};

const CATEGORIES = [
  { id: "all", label: "全部" },
  { id: "pinned", label: "我的常用" },
  { id: "custom", label: "我的自訂" },
  { id: "birthday", label: "生日祝福" },
  { id: "holiday", label: "節日慶祝" },
  { id: "career", label: "職場與升遷" },
  { id: "wedding", label: "結婚與喜事" },
];

const CUSTOM_CATEGORY_OPTIONS = CATEGORIES.slice(3);

export default function KoWishesPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <TemplateCheatsheet
        title="韓文祝福用語複製"
        description="精選韓文生日、新年、升遷與結婚祝賀用語，支援對象快速代入、自訂語錄與一鍵複製。"
        storageKeyPrefix="ko_wishes"
        backupFilePrefix="ko-wishes"
        builtinTemplates={rawTemplates as ReplyTemplate[]}
        categories={CATEGORIES}
        customCategoryOptions={CUSTOM_CATEGORY_OPTIONS}
        quickVariables={["對象", "節日"]}
        searchPlaceholder="搜尋韓文祝福情境（例如：생일、새해、승진、결혼...）"
        customPlaceholder="例如：{對象}님, {節日} 진심으로 축하드립니다!"
      />
    </div>
  );
}