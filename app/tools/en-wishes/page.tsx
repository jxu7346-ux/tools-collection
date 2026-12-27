import type { Metadata } from "next";
import TemplateCheatsheet, {
  type ReplyTemplate,
} from "@/components/TemplateCheatsheet";
import rawTemplates from "@/data/en-wishes.json";

export const metadata: Metadata = {
  title: "英文祝福用語複製｜生日、新年、升遷與結婚賀卡一鍵複製",
  description:
    "免登入、本地儲存的英文祝福語複製工具，涵蓋生日、聖誕新年、職場升遷與結婚賀卡，支援對象名稱快速替換與一鍵複製。",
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

export default function EnWishesPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <TemplateCheatsheet
        title="英文祝福用語複製"
        description="精選生日、節日、職場升遷與結婚英文賀詞，支援 {變數} 快速替換、自訂語錄與一鍵複製。"
        storageKeyPrefix="en_wishes"
        backupFilePrefix="en-wishes"
        builtinTemplates={rawTemplates as ReplyTemplate[]}
        categories={CATEGORIES}
        customCategoryOptions={CUSTOM_CATEGORY_OPTIONS}
        quickVariables={["對象", "節日"]}
        searchPlaceholder="搜尋英文祝福情境（例如：birthday、promotion、wedding...）"
        customPlaceholder="例如：Happy {節日}, {對象}! Wishing you all the best."
      />
    </div>
  );
}