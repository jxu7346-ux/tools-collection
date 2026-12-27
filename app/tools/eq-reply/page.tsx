import type { Metadata } from "next";
import TemplateCheatsheet, {
  type ReplyTemplate,
} from "@/components/TemplateCheatsheet";
import rawTemplates from "@/data/templates.json";

export const metadata: Metadata = {
  title: "高情商回覆小抄｜台灣職場婉拒、催進度、群組萬用回覆一鍵複製",
  description:
    "免登入、100% 本地處理的台灣職場與日常聊天回覆模板工具，支援變數填空與常用置頂，一鍵複製不尷尬。",
};

const CATEGORIES = [
  { id: "all", label: "全部" },
  { id: "pinned", label: "我的常用" },
  { id: "custom", label: "我的自訂" },
  { id: "decline", label: "婉拒不傷感情" },
  { id: "followup", label: "催進度與對帳" },
  { id: "cross_team", label: "跨部門與主管" },
  { id: "group_chat", label: "日常與群組" },
];

const CUSTOM_CATEGORY_OPTIONS = CATEGORIES.slice(3);

export default function EqReplyPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <TemplateCheatsheet
        title="高情商回覆小抄"
        description="涵蓋台灣職場婉拒、催進度、跨部門溝通與群組回覆，支援自訂私人語錄"
        storageKeyPrefix="eq_reply"
        backupFilePrefix="eq-reply"
        builtinTemplates={rawTemplates as ReplyTemplate[]}
        categories={CATEGORIES}
        customCategoryOptions={CUSTOM_CATEGORY_OPTIONS}
        quickVariables={["稱呼", "日期"]}
        searchPlaceholder="搜尋情境（例如：加班、催檔案、聚會...）"
        customPlaceholder="輸入回覆內容，可用大括號加入變數，例如：哈囉 {稱呼}，確認一下 {日期} 是否方便..."
        disclaimerText="本站提供之溝通模板為通用日常與職場情境參考，非特定書籍或課程內容，實際使用時請依對方關係與情境自行微調。所有釘選紀錄與自訂私人語錄僅儲存於您的瀏覽器本機（localStorage），本站不會蒐集或上傳您的文字資料。"
      />
    </div>
  );
}