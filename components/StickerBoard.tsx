"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Heart,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  BUILTIN_FESTIVAL_STICKERS,
  STICKER_CATEGORIES,
  type FestivalSticker,
  type StickerCategory,
} from "@/data/stickers";

const PINNED_STORAGE_KEY = "festival_stickers_pinned_ids_v1";
const CUSTOM_STORAGE_KEY = "festival_stickers_custom_v1";
const CUSTOM_CATEGORY_OPTION_VALUE = "__custom__";

type FilterTabId = "all" | "pinned" | "custom" | StickerCategory | string;

interface FestivalStickerGalleryProps {
  badgeText?: string;
  title?: string;
  description?: string;
  stickers?: FestivalSticker[];
  disclaimerText?: string;
}

function slugifyCategoryId(label: string) {
  const normalized = label
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return normalized ? `custom-${normalized}` : `custom-cat-${Date.now()}`;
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

function toSafeImageSrc(imageUrl: string): string {
  const trimmed = imageUrl.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("data:") || trimmed.startsWith("blob:")) return trimmed;
  try {
    return encodeURI(decodeURI(trimmed));
  } catch {
    return encodeURI(trimmed);
  }
}

function normalizeSvgMarkup(svg: string): string {
  const trimmed = svg.trim();
  if (!trimmed) return "";
  if (trimmed.includes("xmlns=")) return trimmed;
  return trimmed.replace(
    /<svg\b/i,
    '<svg xmlns="http://www.w3.org/2000/svg"'
  );
}

function svgToPngBlob(svg: string, size = 512): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const normalized = normalizeSvgMarkup(svg);
    if (!normalized) {
      reject(new Error("Empty SVG markup"));
      return;
    }

    const svgBlob = new Blob([normalized], {
      type: "image/svg+xml;charset=utf-8",
    });
    const objectUrl = URL.createObjectURL(svgBlob);
    const img = new Image();

    const cleanup = () => {
      URL.revokeObjectURL(objectUrl);
    };

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          cleanup();
          reject(new Error("Canvas 2D unavailable"));
          return;
        }
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(img, 0, 0, size, size);
        canvas.toBlob((blob) => {
          cleanup();
          if (blob) resolve(blob);
          else reject(new Error("SVG to PNG blob failed"));
        }, "image/png");
      } catch (err) {
        cleanup();
        reject(err);
      }
    };

    img.onerror = () => {
      cleanup();
      reject(new Error("SVG load failed"));
    };

    img.src = objectUrl;
  });
}

async function imageUrlToPngBlob(imageUrl: string): Promise<Blob> {
  const src = toSafeImageSrc(imageUrl);
  const res = await fetch(src, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Fetch failed: ${res.status}`);
  }
  const blob = await res.blob();
  if (blob.type === "image/png") return blob;

  const bitmap = await createImageBitmap(blob);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width || 512;
    canvas.height = bitmap.height || 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D unavailable");
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((png) => {
        if (png) resolve(png);
        else reject(new Error("PNG conversion failed"));
      }, "image/png");
    });
  } finally {
    bitmap.close();
  }
}

async function writeTextFallback(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

function buildPngBlobPromise(sticker: FestivalSticker): Promise<Blob> {
  if (sticker.imageUrl) {
    return imageUrlToPngBlob(sticker.imageUrl).catch(() => svgToPngBlob(sticker.svg));
  }
  return svgToPngBlob(sticker.svg);
}

async function copyStickerImage(sticker: FestivalSticker): Promise<void> {
  if (
    typeof navigator === "undefined" ||
    !navigator.clipboard?.write ||
    typeof ClipboardItem === "undefined"
  ) {
    throw new Error("UNSUPPORTED_CLIPBOARD_IMAGE");
  }

  // 同步建立 ClipboardItem（傳入 Promise<Blob>），避免先 await 導致手勢過期
  const blobPromise = buildPngBlobPromise(sticker);

  try {
    await navigator.clipboard.write([
      new ClipboardItem({
        "image/png": blobPromise,
      }),
    ]);
  } catch {
    // 若瀏覽器不接受 ClipboardItem 內的 Promise<Blob>，改為先解析再寫入
    const pngBlob = await blobPromise;
    await navigator.clipboard.write([
      new ClipboardItem({
        "image/png": pngBlob,
      }),
    ]);
  }
}

export default function FestivalStickerGallery({
  badgeText = "免登入・100% 本地儲存・一鍵複製",
  title = "免費貼圖庫與一鍵複製",
  description = "不用再佔手機空間存圖！這裡整理了新年、聖誕節、生日祝福與日常等情境貼圖與可愛企鵝插圖。只要依節日或聊天情境挑選，點一下即可一鍵複製圖片，直接貼到 LINE、IG 或 FB 留言區，免登入、免下載，隨時隨地用圖回訊超方便。",
  stickers = BUILTIN_FESTIVAL_STICKERS,
  disclaimerText = "本站提供之貼圖與祝福短句僅供日常社群分享參考；部分 App 內建瀏覽器可能限制剪貼簿寫入圖片，若複製失敗請改用外部瀏覽器開啟或下載 PNG。所有釘選與自訂貼圖僅儲存於您的瀏覽器本機（localStorage）。",
}: FestivalStickerGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<FilterTabId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const savedPins = window.localStorage.getItem(PINNED_STORAGE_KEY);
      if (!savedPins) return [];
      const parsed = JSON.parse(savedPins);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [customStickers, setCustomStickers] = useState<FestivalSticker[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const savedCustom = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
      if (!savedCustom) return [];
      const parsed = JSON.parse(savedCustom);
      return Array.isArray(parsed)
        ? parsed.map((item) => ({ ...item, isCustom: true }))
        : [];
    } catch {
      return [];
    }
  });
  const [brokenImageIds, setBrokenImageIds] = useState<Record<string, boolean>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copiedImageId, setCopiedImageId] = useState<string | null>(null);
  const [copiedCaptionId, setCopiedCaptionId] = useState<string | null>(null);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCustomId, setEditingCustomId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<string>("daily");
  const [customCategoryLabel, setCustomCategoryLabel] = useState("");
  const [newTone, setNewTone] = useState("自訂常用");
  const [newCaption, setNewCaption] = useState("");
  const [newSvg, setNewSvg] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const statusTimerRef = useRef<number | null>(null);

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
    statusTimerRef.current = window.setTimeout(() => setStatusMessage(null), 2800);
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(pinnedIds));
    } catch {
      // ignore
    }
  }, [pinnedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(customStickers));
    } catch {
      // ignore
    }
  }, [customStickers]);

  const allStickers = useMemo(
    () => [...customStickers, ...stickers],
    [customStickers, stickers]
  );

  const categoryLabelMap = useMemo(() => {
    const map = new Map<string, string>([
      ["christmas", "聖誕節"],
      ["newyear", "跨年／元旦"],
      ["lunar", "農曆春節"],
      ["midautumn", "中秋節"],
      ["dragonboat", "端午節"],
      ["halloween", "萬聖節"],
      ["birthday", "生日"],
      ["daily", "日常祝福"],
    ]);
    for (const c of STICKER_CATEGORIES) {
      if (c.id !== "all" && c.id !== "pinned") {
        map.set(c.id, c.label);
      }
    }
    for (const item of allStickers) {
      if (item.category && item.categoryLabel) {
        map.set(item.category, item.categoryLabel);
      }
    }
    return map;
  }, [allStickers]);

  const customCategoryOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of STICKER_CATEGORIES) {
      if (c.id !== "all" && c.id !== "pinned") {
        map.set(c.id, c.label);
      }
    }
    for (const item of customStickers) {
      if (item.category && item.categoryLabel && !map.has(item.category)) {
        map.set(item.category, item.categoryLabel);
      }
    }
    return Array.from(map.entries()).map(([id, label]) => ({ id, label }));
  }, [customStickers]);

  const filterTabs = useMemo<{ id: FilterTabId; label: string }[]>(() => {
    const baseTabs: FilterTabId[] = STICKER_CATEGORIES.map((c) => c.id as FilterTabId);
    const existingIds = new Set(baseTabs);
    const extraTabs: { id: FilterTabId; label: string }[] = [];

    for (const item of customStickers) {
      if (item.category && !existingIds.has(item.category)) {
        existingIds.add(item.category);
        extraTabs.push({
          id: item.category,
          label: item.categoryLabel || item.category,
        });
      }
    }

    return [
      ...STICKER_CATEGORIES.map((c) => ({ id: c.id as FilterTabId, label: c.label })),
      ...extraTabs,
      { id: "custom", label: "私人自訂" },
    ];
  }, [customStickers]);

  const filteredStickers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allStickers
      .filter((item) => {
        if (activeCategory === "all") {
          // 全部顯示
        } else if (activeCategory === "pinned") {
          if (!pinnedIds.includes(item.id)) return false;
        } else if (activeCategory === "custom") {
          if (!item.isCustom) return false;
        } else {
          if (item.category !== activeCategory) return false;
        }

        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.tone.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          (item.caption?.toLowerCase().includes(q) ?? false)
        );
      })
      .sort((a, b) => {
        const aPinned = pinnedIds.includes(a.id) ? 1 : 0;
        const bPinned = pinnedIds.includes(b.id) ? 1 : 0;
        return bPinned - aPinned;
      });
  }, [allStickers, activeCategory, searchQuery, pinnedIds]);

  const togglePin = (id: string) => {
    setPinnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const resetForm = () => {
    setEditingCustomId(null);
    setNewTitle("");
    setNewCategory("daily");
    setCustomCategoryLabel("");
    setNewTone("自訂常用");
    setNewCaption("");
    setNewSvg("");
    setShowAddForm(false);
  };

  const handleStartEdit = (item: FestivalSticker) => {
    setEditingCustomId(item.id);
    setNewTitle(item.title);
    const existsInOptions = customCategoryOptions.some((c) => c.id === item.category);
    if (existsInOptions) {
      setNewCategory(item.category);
      setCustomCategoryLabel("");
    } else {
      setNewCategory(CUSTOM_CATEGORY_OPTION_VALUE);
      setCustomCategoryLabel(item.categoryLabel);
    }
    setNewTone(item.tone);
    setNewCaption(item.caption || "");
    setNewSvg(item.svg || "");
    setShowAddForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = newTitle.trim();
    if (!trimmedTitle) return;

    const isCustomCategory = newCategory === CUSTOM_CATEGORY_OPTION_VALUE;
    const trimmedCustomLabel = customCategoryLabel.trim();
    if (isCustomCategory && !trimmedCustomLabel) return;

    const matchedExisting = customCategoryOptions.find(
      (c) => c.label === trimmedCustomLabel
    );
    const resolvedCategory = isCustomCategory
      ? matchedExisting?.id || slugifyCategoryId(trimmedCustomLabel)
      : (newCategory as StickerCategory);
    const resolvedCategoryLabel = isCustomCategory
      ? matchedExisting?.label || trimmedCustomLabel
      : categoryLabelMap.get(newCategory) || "日常祝福";

    const fallbackSvg =
      newSvg.trim() ||
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="64" fill="#f1f5f9"/><text x="256" y="276" text-anchor="middle" font-size="72" fill="#0f172a">🐧</text></svg>`;

    if (editingCustomId) {
      setCustomStickers((prev) =>
        prev.map((item) =>
          item.id === editingCustomId
            ? {
                ...item,
                category: resolvedCategory as StickerCategory,
                categoryLabel: resolvedCategoryLabel,
                tone: newTone.trim() || "自訂常用",
                title: trimmedTitle,
                caption: newCaption.trim() || undefined,
                imageUrl: undefined,
                svg: normalizeSvgMarkup(fallbackSvg),
                isCustom: true,
              }
            : item
        )
      );
      setBrokenImageIds((prev) => {
        const next = { ...prev };
        delete next[editingCustomId];
        return next;
      });
      resetForm();
      flashStatus("已更新自訂貼圖");
      return;
    }

    const created: FestivalSticker = {
      id: `custom-sticker-${Date.now()}`,
      category: resolvedCategory as StickerCategory,
      categoryLabel: resolvedCategoryLabel,
      tone: newTone.trim() || "自訂常用",
      title: trimmedTitle,
      caption: newCaption.trim() || undefined,
      svg: normalizeSvgMarkup(fallbackSvg),
      isCustom: true,
    };

    setCustomStickers((prev) => [created, ...prev]);
    resetForm();
    flashStatus("已新增自訂貼圖");
  };

  const handleDeleteCustom = (id: string) => {
    setCustomStickers((prev) => prev.filter((item) => item.id !== id));
    setPinnedIds((prev) => prev.filter((pinId) => pinId !== id));
    if (selectedId === id) setSelectedId(null);
    if (editingCustomId === id) resetForm();
    flashStatus("已刪除自訂貼圖");
  };

  const handleCopyImage = async (sticker: FestivalSticker) => {
    try {
      await copyStickerImage(sticker);
      setCopiedImageId(sticker.id);
      window.setTimeout(() => setCopiedImageId(null), 1600);
      flashStatus(`已複製「${sticker.title}」圖片，可直接貼上！`);
    } catch {
      if (sticker.caption) {
        await writeTextFallback(sticker.caption).catch(() => {});
        flashStatus("此瀏覽器封鎖複製圖片，已改複製短句；可點「下載 PNG」後傳送");
      } else {
        flashStatus("此瀏覽器不支援直接複製圖片，請改用外部瀏覽器或點「下載 PNG」");
      }
    }
  };

  const handleCopyCaption = async (sticker: FestivalSticker) => {
    if (!sticker.caption) return;
    try {
      await writeTextFallback(sticker.caption);
      setCopiedCaptionId(sticker.id);
      window.setTimeout(() => setCopiedCaptionId(null), 1600);
      flashStatus(`已複製短句：${sticker.caption}`);
    } catch {
      flashStatus("複製短句失敗");
    }
  };

  const handleDownloadPng = async (sticker: FestivalSticker) => {
    try {
      const blob = await buildPngBlobPromise(sticker);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${sticker.title}.png`;
      link.click();
      URL.revokeObjectURL(url);
      flashStatus(`已下載 ${sticker.title}.png`);
    } catch {
      flashStatus("下載 PNG 失敗");
    }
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
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-300">
            {title}
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
          <p className="mt-1 text-sm text-slate-600">想了解更多有關於此工具的使用方法，請參考 
            <Link
                  href="/blog#festivalStickerIntroduction"
                  className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-emerald-700"
                >
                  <span>SVG 貼圖庫使用教學</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700" />
            </Link></p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          <button
            type="button"
            onClick={() => {
              if (showAddForm) resetForm();
              else {
                setEditingCustomId(null);
                setShowAddForm(true);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            {showAddForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {showAddForm ? "收合表單" : "新增自訂貼圖"}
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
          onSubmit={handleSaveCustom}
          className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 shadow-sm"
        >
          <h2 className="mb-3 text-sm font-semibold text-slate-900">
            {editingCustomId ? "編輯自訂貼圖（僅儲存於本機）" : "新增自訂貼圖（僅儲存於本機）"}
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="貼圖名稱（例如：冬至湯圓企鵝）"
              className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
            <select
              value={newCategory}
              onChange={(e) => {
                const nextValue = e.target.value;
                setNewCategory(nextValue);
                if (nextValue !== CUSTOM_CATEGORY_OPTION_VALUE) {
                  setCustomCategoryLabel("");
                }
              }}
              className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            >
              {customCategoryOptions.map((opt) => (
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
              placeholder="語氣標籤（例如：喜氣熱鬧）"
              className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          {newCategory === CUSTOM_CATEGORY_OPTION_VALUE && (
            <input
              type="text"
              required
              value={customCategoryLabel}
              onChange={(e) => setCustomCategoryLabel(e.target.value)}
              placeholder="輸入自訂分類名稱（例如：冬至、紀念日）"
              className="mt-3 w-full rounded-xl border border-emerald-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
          )}
          <div className="mt-3">
            <input
              type="text"
              value={newCaption}
              onChange={(e) => setNewCaption(e.target.value)}
              placeholder="附帶短句（選填）"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <textarea
            rows={3}
            value={newSvg}
            onChange={(e) => setNewSvg(e.target.value)}
            placeholder="自訂 SVG 字串（選填，未填時會用預設圖示）"
            className="mt-3 w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs text-slate-800 focus:border-emerald-500 focus:outline-none"
          />
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
            *請確保您上傳或貼上的 SVG 具有合法使用權；僅於本機轉換與儲存，因內容衍生之版權或法律責任由使用者自行承擔。
          </p>
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              取消
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              {editingCustomId ? "更新貼圖" : "儲存貼圖"}
            </button>
          </div>
        </form>
      )}

      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-4">
        <div className="relative min-w-0">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜尋節慶、企鵝貼圖或短句..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <nav
        aria-label="貼圖分類"
        className="-mx-4 mb-6 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {filterTabs.map((cat) => (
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
            {cat.id === "custom" && customStickers.length > 0 && ` (${customStickers.length})`}
          </button>
        ))}
      </nav>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-6">
          {filteredStickers.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              找不到符合條件的貼圖，試試其他關鍵字，或點右上角「新增自訂貼圖」。
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredStickers.map((item) => {
                const isPinned = pinnedIds.includes(item.id);
                const isSelected = selectedId === item.id;
                const isCopiedImg = copiedImageId === item.id;
                const isCopiedCap = copiedCaptionId === item.id;
                const showImg = Boolean(item.imageUrl) && !brokenImageIds[item.id];

                return (
                  <article
                    key={item.id}
                    onClick={() =>
                      setSelectedId((prev) => (prev === item.id ? null : item.id))
                    }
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
                                onClick={() => handleStartEdit(item)}
                                aria-label="編輯自訂貼圖"
                                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-emerald-50 hover:text-emerald-700"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteCustom(item.id)}
                                aria-label="刪除自訂貼圖"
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

                      <div className="relative my-2 flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3">
                        {showImg ? (
                          <img
                            src={toSafeImageSrc(item.imageUrl!)}
                            alt={item.title}
                            loading="lazy"
                            onError={() =>
                              setBrokenImageIds((prev) => ({ ...prev, [item.id]: true }))
                            }
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-1">
                            <div
                              className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
                              dangerouslySetInnerHTML={{ __html: item.svg }}
                            />
                            {brokenImageIds[item.id] && item.imageUrl && (
                              <span className="max-w-full truncate rounded bg-amber-50 px-2 py-0.5 text-[10px] text-amber-700">
                                找不到圖檔：{item.imageUrl}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {item.caption && (
                        <p className="truncate text-xs text-slate-500">{item.caption}</p>
                      )}
                    </div>

                    <div
                      className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-1.5">
                        {item.caption && (
                          <button
                            type="button"
                            onClick={() => handleCopyCaption(item)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            {isCopiedCap ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                            {isCopiedCap ? "已複製短句" : "複製短句"}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDownloadPng(item)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          下載 PNG
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyImage(item)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          isCopiedImg
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-900 text-white hover:bg-slate-800"
                        }`}
                      >
                        {isCopiedImg ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            已複製圖片
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            複製圖片
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>


        <aside className="space-y-4">
       <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">
            常見問題與使用小叮嚀
          </h2>
          <dl className="mt-3 space-y-3 text-xs leading-relaxed text-slate-600">
            <div>
              <dt className="font-semibold text-slate-800">
                Q：如何使用一鍵複製貼圖，貼到 LINE 或社群平台？
              </dt>
              <dd className="mt-0.5">
                挑選喜歡的企鵝或節慶貼圖後，點「複製圖片」，切換到 LINE、FB 或 IG 長按「貼上」即可發送。若遇 App 內建瀏覽器無法直接複製，建議改用外部瀏覽器開啟或使用下載 PNG 功能替代。
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-800">
                Q：常用的節慶或企鵝貼圖很多，怎麼快速找到？
              </dt>
              <dd className="mt-0.5">
                點貼圖上的「愛心」即可釘選為常用貼圖，之後依節日或情境篩選時，釘選的貼圖會自動排在最前面。
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-800">
                Q：需要註冊登入嗎？自訂貼圖與釘選會存在哪裡？
              </dt>
              <dd className="mt-0.5">
                不需登入！所有自訂貼圖與釘選紀錄皆僅存於您的本機瀏覽器（localStorage），伺服器不會收集或儲存。貼心提醒：清除快取、使用無痕模式或更換裝置皆可能導致資料遺失，重要內容請自行備份。
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-800">
                Q：這些節慶與企鵝貼圖可以免費使用或商用嗎？
              </dt>
              <dd className="mt-0.5">
                所有內建貼圖僅限「個人非商業」之日常交流與社群分享免費使用，未經書面授權嚴禁用於販售、印製商品或廣告宣傳等商業用途。
              </dd>
            </div>
          </dl>
        </div>
          <p className="text-[11px] leading-relaxed text-slate-400">{disclaimerText}</p>
           {/*   <div className="hidden lg:block">
          <div className="sticky top-20">
            <AdSlot
              slotId="sidebar-sticky-300x600"
              label="Google AdSense 側邊欄（300×600）"
              className="min-h-[600px] w-[300px]"
            />
          </div>
        </div> */}
        </aside>
      </div>
 {/*      <AdSlot
            slotId="bottom-responsive-rect"
            label="Google AdSense 底部橫幅"
            className="min-h-[120px] w-full mt-6"
          /> */}
    </div>
  );
}