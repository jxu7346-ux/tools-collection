"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Heart,
  Languages,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";

export interface ReplyTemplate {
  id: string;
  category: string;
  categoryLabel: string;
  tone: string;
  title: string;
  variables: string[];
  template: string;
  translation?: string;
  tags?: string[];
  isCustom?: boolean;
}

export interface CategoryOption {
  id: string;
  label: string;
}

interface TemplateCheatsheetProps {
  badgeText?: string;
  title: string;
  description: string;
  storageKeyPrefix: string;
  backupFilePrefix: string;
  builtinTemplates: ReplyTemplate[];
  categories: CategoryOption[];
  customCategoryOptions: CategoryOption[];
  quickVariables?: [string, string];
  searchPlaceholder?: string;
  customPlaceholder?: string;
  disclaimerText?: string;
}

const RESERVED_CATEGORY_IDS = new Set(["all", "pinned", "custom"]);
const CUSTOM_CATEGORY_OPTION_VALUE = "__custom__";

function slugifyCategoryId(label: string) {
  const normalized = label
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return normalized ? `custom-${normalized}` : `custom-cat-${Date.now()}`;
}

function fillTemplate(template: string, values: Record<string, string>) {
  return template.replace(/\{([^}]+)\}/g, (match, key) => {
    const val = values[key]?.trim();
    return val ? val : match;
  });
}

function extractVariables(template: string): string[] {
  const matches = template.match(/\{([^}]+)\}/g) || [];
  const unique = new Set(matches.map((m) => m.slice(1, -1).trim()).filter(Boolean));
  return Array.from(unique);
}

function AdSlot({
  slotId,
  label,
  className = "",
}: {
  slotId: string;
  label: string;
  className?: string;
}) {
  return (
    <aside
      data-ad-slot={slotId}
      aria-label={label}
      className={`flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 text-center text-xs text-slate-400 ${className}`}
    >
      <div>
        <p className="font-medium text-slate-500">{label}</p>
        <p className="mt-0.5 text-[11px]">AdSense Slot: {slotId}</p>
      </div>
    </aside>
  );
}

export default function TemplateCheatsheet({
  badgeText = "免登入・100% 本地儲存・一鍵複製",
  title,
  description,
  storageKeyPrefix,
  backupFilePrefix,
  builtinTemplates,
  categories,
  customCategoryOptions,
  quickVariables = ["對象", "節日"],
  searchPlaceholder = "搜尋情境（例如：生日、新年、升遷...）",
  customPlaceholder = "輸入祝福內容，可用大括號加入變數，例如：Happy Birthday, {對象}!",
  disclaimerText = "本站提供之祝福語模板僅供日常賀卡與訊息參考，實際寄出前請依對象關係與語境自行微調。所有釘選紀錄與自訂語錄僅儲存於您的瀏覽器本機（localStorage），本站不會蒐集或上傳您的文字資料。",
}: TemplateCheatsheetProps) {
  void quickVariables;
  void backupFilePrefix;

  const pinStorageKey = `${storageKeyPrefix}_pinned_ids_v1`;
  const customStorageKey = `${storageKeyPrefix}_custom_templates_v1`;

  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const savedPins = window.localStorage.getItem(pinStorageKey);
      if (!savedPins) return [];
      const parsed = JSON.parse(savedPins);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [customTemplates, setCustomTemplates] = useState<ReplyTemplate[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const savedCustom = window.localStorage.getItem(customStorageKey);
      if (!savedCustom) return [];
      const parsed = JSON.parse(savedCustom);
      return Array.isArray(parsed)
        ? parsed.map((item) => ({
            ...item,
            tags: Array.isArray(item.tags) ? item.tags : [],
            isCustom: true,
          }))
        : [];
    } catch {
      return [];
    }
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [recentSelectedIds, setRecentSelectedIds] = useState<string[]>([]);
  const [varValues, setVarValues] = useState<Record<string, string>>({});
  const [openTranslationIds, setOpenTranslationIds] = useState<string[]>([]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCustomId, setEditingCustomId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState(customCategoryOptions[0]?.id || "general");
  const [customCategoryLabel, setCustomCategoryLabel] = useState("");
  const [newTone, setNewTone] = useState("自訂常用");
  const [newTemplate, setNewTemplate] = useState("");
  const [newTags, setNewTags] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const varInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 2600);
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(pinStorageKey, JSON.stringify(pinnedIds));
    } catch {
      // 忽略儲存錯誤
    }
  }, [pinStorageKey, pinnedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(customStorageKey, JSON.stringify(customTemplates));
    } catch {
      // 忽略儲存錯誤
    }
  }, [customStorageKey, customTemplates]);

  const allTemplates = useMemo(
    () => [...customTemplates, ...builtinTemplates],
    [customTemplates, builtinTemplates]
  );

  // 依據每筆資料的 categoryLabel 同步更新既有分類標籤，並自動補齊 allTemplates 中未列於 categories 的分類
  const syncedCategories = useMemo(() => {
    const labelByCategory = new Map<string, string>();
    for (const item of allTemplates) {
      if (item.category && item.categoryLabel) {
        labelByCategory.set(item.category, item.categoryLabel);
      }
    }

    const existingIds = new Set(categories.map((cat) => cat.id));

    const updatedBase = categories.map((cat) => {
      const updatedLabel = labelByCategory.get(cat.id);
      return updatedLabel ? { ...cat, label: updatedLabel } : cat;
    });

    const extraCategories: CategoryOption[] = [];
    for (const [id, label] of labelByCategory.entries()) {
      if (!existingIds.has(id)) {
        extraCategories.push({ id, label });
      }
    }

    return [...updatedBase, ...extraCategories];
  }, [allTemplates, categories]);

  // 自訂語錄表單的分類下拉選單自動同步（保留 customCategoryOptions 順序，並納入 syncedCategories 裡的一般分類）
  const syncedCustomCategoryOptions = useMemo(() => {
    const map = new Map<string, string>();

    for (const opt of customCategoryOptions) {
      if (!RESERVED_CATEGORY_IDS.has(opt.id)) {
        map.set(opt.id, opt.label);
      }
    }

    for (const cat of syncedCategories) {
      if (!RESERVED_CATEGORY_IDS.has(cat.id) && !map.has(cat.id)) {
        map.set(cat.id, cat.label);
      }
    }

    return Array.from(map.entries()).map(([id, label]) => ({ id, label }));
  }, [customCategoryOptions, syncedCategories]);

  const resolvedNewCategory = useMemo(() => {
    if (newCategory === CUSTOM_CATEGORY_OPTION_VALUE) return newCategory;
    if (syncedCustomCategoryOptions.length === 0) return newCategory;
    const exists = syncedCustomCategoryOptions.some((opt) => opt.id === newCategory);
    return exists ? newCategory : syncedCustomCategoryOptions[0].id;
  }, [syncedCustomCategoryOptions, newCategory]);

  const selectedTemplate = useMemo(
    () => allTemplates.find((item) => item.id === selectedTemplateId) || null,
    [allTemplates, selectedTemplateId]
  );

  const selectedVariables = useMemo(() => {
    if (!selectedTemplate) return [];
    const rawVars = selectedTemplate.variables?.length
      ? selectedTemplate.variables
      : extractVariables(selectedTemplate.template);
    return Array.from(new Set(rawVars.map((v) => v.trim()).filter(Boolean)));
  }, [selectedTemplate]);

  const handleSelectTemplate = (item: ReplyTemplate) => {
    const isAlreadySelected = selectedTemplateId === item.id;
    setSelectedTemplateId(isAlreadySelected ? null : item.id);
    setRecentSelectedIds((prev) => {
      const withoutCurrent = prev.filter((id) => id !== item.id);
      return isAlreadySelected ? withoutCurrent : [item.id, ...withoutCurrent];
    });

    const vars = item.variables?.length ? item.variables : extractVariables(item.template);
    const firstVar = vars[0]?.trim();
    if (firstVar && !isAlreadySelected) {
      window.requestAnimationFrame(() => {
        varInputRefs.current[firstVar]?.focus();
      });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const togglePin = (id: string) => {
    setPinnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const toggleTranslation = (id: string) => {
    setOpenTranslationIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setNewTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  const resetCustomForm = () => {
    setEditingCustomId(null);
    setNewTitle("");
    setNewCategory(syncedCustomCategoryOptions[0]?.id || "general");
    setCustomCategoryLabel("");
    setNewTone("自訂常用");
    setNewTemplate("");
    setNewTags([]);
    setShowAddForm(false);
  };

  const handleStartEditCustom = (item: ReplyTemplate) => {
    setSelectedTemplateId(item.id);
    setRecentSelectedIds((prev) => [item.id, ...prev.filter((id) => id !== item.id)]);
    setEditingCustomId(item.id);
    setNewTitle(item.title);
    const existsInOptions = syncedCustomCategoryOptions.some((c) => c.id === item.category);
    if (existsInOptions) {
      setNewCategory(item.category);
      setCustomCategoryLabel("");
    } else {
      setNewCategory(CUSTOM_CATEGORY_OPTION_VALUE);
      setCustomCategoryLabel(item.categoryLabel);
    }
    setNewTone(item.tone);
    setNewTemplate(item.template);
    setNewTags(item.tags || []);
    setShowAddForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddOrUpdateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = newTitle.trim();
    const trimmedTemplate = newTemplate.trim();
    if (!trimmedTitle || !trimmedTemplate) return;

    const isCustomCategory = resolvedNewCategory === CUSTOM_CATEGORY_OPTION_VALUE;
    const trimmedCustomCategoryLabel = customCategoryLabel.trim();
    if (isCustomCategory && !trimmedCustomCategoryLabel) return;

    const finalTags = Array.from(new Set(newTags));

    const matchedExisting = syncedCustomCategoryOptions.find(
      (c) => c.label === trimmedCustomCategoryLabel
    );
    const categoryObj = isCustomCategory
      ? matchedExisting || {
          id: slugifyCategoryId(trimmedCustomCategoryLabel),
          label: trimmedCustomCategoryLabel,
        }
      : syncedCustomCategoryOptions.find((c) => c.id === resolvedNewCategory) ||
        syncedCustomCategoryOptions[0] || { id: "general", label: "一般" };

    if (editingCustomId) {
      setCustomTemplates((prev) =>
        prev.map((item) =>
          item.id === editingCustomId
            ? {
                ...item,
                category: categoryObj.id,
                categoryLabel: categoryObj.label,
                tone: newTone.trim() || "自訂常用",
                title: trimmedTitle,
                variables: extractVariables(trimmedTemplate),
                template: trimmedTemplate,
                tags: finalTags,
                isCustom: true,
              }
            : item
        )
      );
      resetCustomForm();
      flashStatus("已更新自訂語錄並儲存於本機瀏覽器");
      return;
    }

    const created: ReplyTemplate = {
      id: `custom-${Date.now()}`,
      category: categoryObj.id,
      categoryLabel: categoryObj.label,
      tone: newTone.trim() || "自訂常用",
      title: trimmedTitle,
      variables: extractVariables(trimmedTemplate),
      template: trimmedTemplate,
      tags: finalTags,
      isCustom: true,
    };

    setCustomTemplates((prev) => [created, ...prev]);
    setSelectedTemplateId(created.id);
    setRecentSelectedIds((prev) => [created.id, ...prev.filter((id) => id !== created.id)]);
    resetCustomForm();
    flashStatus("已新增自訂語錄並儲存於本機瀏覽器");
  };

  const handleDeleteCustom = (id: string) => {
    setCustomTemplates((prev) => prev.filter((item) => item.id !== id));
    setPinnedIds((prev) => prev.filter((pinId) => pinId !== id));
    setRecentSelectedIds((prev) => prev.filter((recentId) => recentId !== id));
    setOpenTranslationIds((prev) => prev.filter((openId) => openId !== id));
    if (selectedTemplateId === id) {
      setSelectedTemplateId(null);
    }
    if (editingCustomId === id) {
      resetCustomForm();
    }
    flashStatus("已刪除該則自訂語錄");
  };

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allTemplates
      .filter((item) => {
        if (activeCategory === "pinned" && !pinnedIds.includes(item.id)) return false;
        if (activeCategory === "custom" && !item.isCustom) return false;
        if (
          activeCategory !== "all" &&
          activeCategory !== "pinned" &&
          activeCategory !== "custom" &&
          item.category !== activeCategory
        ) {
          return false;
        }
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.template.toLowerCase().includes(q) ||
          item.tone.toLowerCase().includes(q) ||
          (item.tags && item.tags.some((tag) => tag.toLowerCase().includes(q)))
        );
      })
      .sort((a, b) => {
        const aPinned = pinnedIds.includes(a.id) ? 1 : 0;
        const bPinned = pinnedIds.includes(b.id) ? 1 : 0;
        if (bPinned !== aPinned) return bPinned - aPinned;

        const aRecentIdx = recentSelectedIds.indexOf(a.id);
        const bRecentIdx = recentSelectedIds.indexOf(b.id);
        if (aRecentIdx !== -1 || bRecentIdx !== -1) {
          if (aRecentIdx === -1) return 1;
          if (bRecentIdx === -1) return -1;
          return aRecentIdx - bRecentIdx;
        }
        return 0;
      });
  }, [allTemplates, activeCategory, searchQuery, pinnedIds, recentSelectedIds]);

  const handleCopy = async (item: ReplyTemplate) => {
    const finalText = fillTemplate(item.template, varValues);
    try {
      await navigator.clipboard.writeText(finalText);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = finalText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="mx-auto max-w-7xl overflow-x-clip px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
  {/*     <AdSlot
        slotId="top-banner-728x90"
        label="Google AdSense 頂部橫幅"
        className="mb-6 min-h-[72px] w-full sm:min-h-[90px]"
      /> */}

      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            {badgeText}
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
          <p className="mt-1 text-sm text-slate-600">想了解更多有關於此工具的使用方法，請參考 
            <Link
                  href="/blog#wordToolsIntroduction"
                  className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-emerald-700"
                >
                  <span>文字模板複製工具使用教學</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700" />
            </Link></p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          <button
            type="button"
            onClick={() => {
              if (showAddForm) {
                resetCustomForm();
              } else {
                setEditingCustomId(null);
                setShowAddForm(true);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            {showAddForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {showAddForm ? "收合表單" : "新增自訂語錄"}
          </button>
        </div>
      </header>

      {statusMessage && (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-800">
          {statusMessage}
        </div>
      )}

      {showAddForm && (
        <form
          onSubmit={handleAddOrUpdateCustom}
          className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 shadow-sm"
        >
          <h2 className="mb-3 text-sm font-semibold text-slate-900">
            {editingCustomId
              ? "編輯自訂私人語錄（自動偵測 {變數}，僅儲存於本機）"
              : "新增自訂私人語錄（自動偵測 {變數}，僅儲存於本機）"}
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="情境標題"
              className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
            <select
              value={resolvedNewCategory}
              onChange={(e) => {
                const nextValue = e.target.value;
                setNewCategory(nextValue);
                if (nextValue !== CUSTOM_CATEGORY_OPTION_VALUE) {
                  setCustomCategoryLabel("");
                }
              }}
              className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            >
              {syncedCustomCategoryOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
              <option value={CUSTOM_CATEGORY_OPTION_VALUE}>自訂分類...</option>
            </select>
            <input
              type="text"
              value={newTone}
              onChange={(e) => setNewTone(e.target.value)}
              placeholder="語氣標籤（例如：親友、敬語）"
              className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          {resolvedNewCategory === CUSTOM_CATEGORY_OPTION_VALUE && (
            <input
              type="text"
              required
              value={customCategoryLabel}
              onChange={(e) => setCustomCategoryLabel(e.target.value)}
              placeholder="輸入自訂分類名稱（例如：滿月酒、感謝信）"
              className="mt-3 w-full rounded-xl border border-emerald-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
          )}
          <textarea
            required
            rows={3}
            value={newTemplate}
            onChange={(e) => setNewTemplate(e.target.value)}
            placeholder={customPlaceholder}
            className="mt-3 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
          />
          {newTags.length > 0 && (
            <div className="mt-3 rounded-xl border border-slate-200 bg-white px-3 py-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {newTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      aria-label={`移除標籤 ${tag}`}
                      className="rounded hover:bg-emerald-200/70"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={resetCustomForm}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              取消
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              {editingCustomId ? "更新語錄" : "儲存語錄"}
            </button>
          </div>
        </form>
      )}

      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="relative min-w-0 md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>
          {selectedTemplate &&
            selectedVariables.map((varName) => (
              <input
                key={varName}
                ref={(el) => {
                  varInputRefs.current[varName] = el;
                }}
                type="text"
                value={varValues[varName] || ""}
                onChange={(e) =>
                  setVarValues((prev) => ({ ...prev, [varName]: e.target.value }))
                }
                placeholder={`快速填入 {${varName}}`}
                className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            ))}
        </div>
      </div>

      <nav
        aria-label="語錄分類"
        className="-mx-4 mb-6 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {syncedCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              activeCategory === cat.id
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {cat.label}
            {cat.id === "pinned" && pinnedIds.length > 0 && ` (${pinnedIds.length})`}
            {cat.id === "custom" && customTemplates.length > 0 && ` (${customTemplates.length})`}
          </button>
        ))}
      </nav>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-6">
          {filteredTemplates.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              找不到符合條件的模板，試試其他關鍵字，或點右上角「新增自訂語錄」。
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredTemplates.map((item) => {
                const isPinned = pinnedIds.includes(item.id);
                const isSelected = selectedTemplateId === item.id;
                const isCopied = copiedId === item.id;
                const isTranslationOpen = openTranslationIds.includes(item.id);
                const previewText = fillTemplate(item.template, varValues);
                const translationText = item.translation
                  ? fillTemplate(item.translation, varValues)
                  : null;
                const itemVars = item.variables?.length
                  ? item.variables
                  : extractVariables(item.template);

                return (
                  <article
                    key={item.id}
                    onClick={() => handleSelectTemplate(item)}
                    className={`flex min-w-0 cursor-pointer flex-col justify-between rounded-2xl border bg-white p-4 shadow-sm transition ${
                      isPinned
                        ? "border-emerald-300 ring-1 ring-emerald-100"
                        : isSelected
                          ? "border-emerald-200 ring-1 ring-emerald-100"
                          : "border-slate-200"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                              {item.categoryLabel}・{item.tone}
                            </span>
                            {item.isCustom && (
                              <span className="inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                                私人自訂
                              </span>
                            )}
                          </div>
                          <h2 className="mt-1.5 break-words text-sm font-semibold text-slate-900">
                            {item.title}
                          </h2>
                        </div>
                        <div
                          className="flex shrink-0 items-center gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {item.isCustom && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleStartEditCustom(item)}
                                aria-label="編輯自訂語錄"
                                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-emerald-50 hover:text-emerald-700"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteCustom(item.id)}
                                aria-label="刪除自訂語錄"
                                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </>
                          )}
                          <button
                            type="button"
                            onClick={() => togglePin(item.id)}
                            aria-label={isPinned ? "取消釘選" : "加入我的常用"}
                            className={`rounded-lg p-1.5 transition ${
                              isPinned
                                ? "text-rose-500 hover:bg-rose-50"
                                : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${isPinned ? "fill-rose-500" : ""}`} />
                          </button>
                        </div>
                      </div>

                      <p className="whitespace-pre-line break-words text-sm leading-relaxed text-slate-700">
                        {previewText}
                      </p>

                      {item.tags && item.tags.length > 0 && (
                        <div
                          className="mt-2 flex flex-wrap gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {item.tags.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => setSearchQuery(tag)}
                              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
                            >
                              #{tag}
                            </button>
                          ))}
                        </div>
                      )}

                      {translationText && isTranslationOpen && (
                        <div className="mt-2.5 rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-2 text-xs leading-relaxed text-slate-700">
                          <span className="mr-1.5 rounded bg-emerald-600/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
                            中文
                          </span>
                          {translationText}
                        </div>
                      )}
                    </div>

                    <div
                      className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="truncate text-[11px] text-slate-400">
                        {itemVars.length > 0
                          ? isSelected
                            ? `已展開變數：${itemVars.join("、")}`
                            : `點選小卡填寫變數（${itemVars.join("、")}）`
                          : "可直接複製"}
                      </span>

                      <div className="flex shrink-0 items-center gap-2">
                        {translationText && (
                          <button
                            type="button"
                            onClick={() => toggleTranslation(item.id)}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                              isTranslationOpen
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            <Languages className="h-3.5 w-3.5" />
                            {isTranslationOpen ? "隱藏中文" : "看中文"}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleCopy(item)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                            isCopied
                              ? "bg-emerald-600 text-white"
                              : "bg-slate-900 text-white hover:bg-slate-800"
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              已複製
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              複製
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">使用小叮嚀</h2>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
              <li>・點選模板小卡可在上方快速填入變數，再按複製。</li>
              <li>・點愛心可釘選常用語錄，篩選時會排在最前面。</li>
              <li>・釘選與自訂語錄皆儲存於本機瀏覽器，免登入。</li>
            </ul>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-400">{disclaimerText}</p>
   {/*        <div className="hidden lg:block">
          <div className="sticky top-20">
            <AdSlot
              slotId="sidebar-sticky-300x600"
              label="Google AdSense 側邊欄（300×600）"
              className="min-h-[600px] w-[300px]"
            />
          </div>
        </div>  */}
        </aside>
      </div>
    {/*         <AdSlot
            slotId="bottom-responsive-rect"
            label="Google AdSense 底部橫幅"
            className="min-h-[120px] w-full mt-6"
          /> */}
    </div>
  );
}