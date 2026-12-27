import type { Metadata } from "next";
import TemplateCheatsheet, {
  type ReplyTemplate,
} from "@/components/TemplateCheatsheet";
import rawTemplates from "@/data/ja-wishes.json";

export const metadata: Metadata = {
  title: "日文祝福用語複製｜敬語生日、新年、升遷與結婚祝賀一鍵複製",
  description:
    "免登入、區分敬語與親友語氣的日文祝福用語工具，涵蓋お誕生日、明けましておめでとう、ご昇進與ご結婚賀詞，一鍵複製不失禮。",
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

export default function JaWishesPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <TemplateCheatsheet
        title="日文祝福用語複製"
        description="涵蓋日文生日、商業新年、升遷與結婚祝賀句型，支援敬語分類、自訂收藏與一鍵複製。"
        storageKeyPrefix="ja_wishes"
        backupFilePrefix="ja-wishes"
        builtinTemplates={rawTemplates as ReplyTemplate[]}
        categories={CATEGORIES}
        customCategoryOptions={CUSTOM_CATEGORY_OPTIONS}
        quickVariables={["對象", "節日"]}
        searchPlaceholder="搜尋日文祝福情境（例如：生日、新年、昇進、結婚...）"
        customPlaceholder="例如：{對象}さん、{節日}おめでとうございます！"
      />
    </div>
  );
}