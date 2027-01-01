"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpToLine,
  ArrowDownToLine,
  Check,
  Circle,
  Code2,
  Copy,
  Download,
  Eraser,
  Grid,
  Layers,
  Minus,
  MousePointer2,
  Pencil,
  Redo2,
  RotateCw,
  Sparkles,
  Square,
  Trash2,
  Type,
  Undo2,
} from "lucide-react";

type ToolType = "select" | "pen" | "line" | "rect" | "circle" | "text" | "eraser";
type BgMode = "transparent" | "white" | "slate";
type CanvasSize = 512 | 1024;
type ResizeHandle = "nw" | "ne" | "sw" | "se";

interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface BaseShape {
  id: string;
  stroke: string;
  fill: string;
  strokeWidth: number;
  rotation?: number;
}

interface PathShape extends BaseShape {
  type: "pen";
  points: { x: number; y: number }[];
}

interface LineShape extends BaseShape {
  type: "line";
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface RectShape extends BaseShape {
  type: "rect";
  x: number;
  y: number;
  width: number;
  height: number;
}

interface CircleShape extends BaseShape {
  type: "circle";
  cx: number;
  cy: number;
  r: number;
}

interface TextShape extends BaseShape {
  type: "text";
  x: number;
  y: number;
  text: string;
  fontSize: number;
}

type DrawShape = PathShape | LineShape | RectShape | CircleShape | TextShape;

interface SvgDrawerToolProps {
  badgeText?: string;
  title?: string;
  description?: string;
}

const COLOR_PRESETS = [
  "#0f172a",
  "#059669",
  "#e11d48",
  "#f59e0b",
  "#2563eb",
  "#7c3aed",
  "#ffffff",
];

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

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function measureTextAdvance(text: string, fontSize: number): number {
  let advance = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    const isFullWidth =
      code > 0x2e7f ||
      (code >= 0x3000 && code <= 0x9fff) ||
      (code >= 0xff00 && code <= 0xffef);
    advance += fontSize * (isFullWidth ? 1.02 : 0.62);
  }
  return advance;
}

function estimateTextBox(shape: TextShape) {
  const fs = shape.fontSize;
  const padX = Math.max(10, fs * 0.36);
  const padY = Math.max(8, fs * 0.24);
  const radius = Math.max(8, Math.min(28, fs * 0.24));
  const textWidth = Math.max(fs * 0.8, measureTextAdvance(shape.text, fs));
  const ascent = fs * 0.86;
  const descent = fs * 0.24;
  const width = textWidth + padX * 2;
  const height = ascent + descent + padY * 2;
  const x = shape.x - padX;
  const y = shape.y - ascent - padY;
  return { x, y, width, height, radius };
}

function getShapeBounds(shape: DrawShape): Bounds {
  switch (shape.type) {
    case "pen": {
      if (shape.points.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const p of shape.points) {
        if (p.x < minX) minX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.x > maxX) maxX = p.x;
        if (p.y > maxY) maxY = p.y;
      }
      const pad = Math.max(4, shape.strokeWidth / 2);
      return {
        x: minX - pad,
        y: minY - pad,
        width: Math.max(12, maxX - minX + pad * 2),
        height: Math.max(12, maxY - minY + pad * 2),
      };
    }
    case "line": {
      const minX = Math.min(shape.x1, shape.x2);
      const minY = Math.min(shape.y1, shape.y2);
      const maxX = Math.max(shape.x1, shape.x2);
      const maxY = Math.max(shape.y1, shape.y2);
      const pad = Math.max(4, shape.strokeWidth / 2);
      return {
        x: minX - pad,
        y: minY - pad,
        width: Math.max(12, maxX - minX + pad * 2),
        height: Math.max(12, maxY - minY + pad * 2),
      };
    }
    case "rect":
      return {
        x: shape.x,
        y: shape.y,
        width: Math.max(8, shape.width),
        height: Math.max(8, shape.height),
      };
    case "circle":
      return {
        x: shape.cx - shape.r,
        y: shape.cy - shape.r,
        width: Math.max(8, shape.r * 2),
        height: Math.max(8, shape.r * 2),
      };
    case "text": {
      const box = estimateTextBox(shape);
      return {
        x: box.x,
        y: box.y,
        width: box.width,
        height: box.height,
      };
    }
  }
}

function getShapeCenter(shape: DrawShape): { cx: number; cy: number } {
  const b = getShapeBounds(shape);
  return { cx: b.x + b.width / 2, cy: b.y + b.height / 2 };
}

function getShapeLabel(shape: DrawShape): string {
  switch (shape.type) {
    case "pen":
      return "手繪線條";
    case "line":
      return "直線";
    case "rect":
      return "矩形";
    case "circle":
      return "圓形";
    case "text":
      return shape.text.trim() ? `文字「${shape.text.trim().slice(0, 8)}」` : "文字";
  }
}

function scaleShapeFromBounds(
  shape: DrawShape,
  oldB: Bounds,
  newB: Bounds,
  canvasSize: CanvasSize
): DrawShape {
  const safeOldW = Math.max(1, oldB.width);
  const safeOldH = Math.max(1, oldB.height);
  const sx = newB.width / safeOldW;
  const sy = newB.height / safeOldH;
  const clamp = (v: number) => Math.max(0, Math.min(canvasSize, v));

  switch (shape.type) {
    case "pen":
      return {
        ...shape,
        points: shape.points.map((p) => ({
          x: clamp(newB.x + (p.x - oldB.x) * sx),
          y: clamp(newB.y + (p.y - oldB.y) * sy),
        })),
      };
    case "line":
      return {
        ...shape,
        x1: clamp(newB.x + (shape.x1 - oldB.x) * sx),
        y1: clamp(newB.y + (shape.y1 - oldB.y) * sy),
        x2: clamp(newB.x + (shape.x2 - oldB.x) * sx),
        y2: clamp(newB.y + (shape.y2 - oldB.y) * sy),
      };
    case "rect":
      return {
        ...shape,
        x: clamp(newB.x),
        y: clamp(newB.y),
        width: Math.max(8, Math.min(canvasSize, newB.width)),
        height: Math.max(8, Math.min(canvasSize, newB.height)),
      };
    case "circle": {
      const newR = Math.max(6, Math.min(newB.width, newB.height) / 2);
      return {
        ...shape,
        cx: clamp(newB.x + newB.width / 2),
        cy: clamp(newB.y + newB.height / 2),
        r: newR,
      };
    }
    case "text": {
      const scale = Math.max(sx, sy);
      const nextFontSize = Math.max(12, Math.min(200, Math.round(shape.fontSize * scale)));
      return {
        ...shape,
        x: clamp(newB.x + (shape.x - oldB.x) * sx),
        y: clamp(newB.y + (shape.y - oldB.y) * sy),
        fontSize: nextFontSize,
      };
    }
  }
}

function pointsToPathD(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) {
    const p = points[0];
    return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${(p.x + 0.1).toFixed(1)} ${p.y.toFixed(1)}`;
  }
  return points
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
}

function translateShape(
  shape: DrawShape,
  dx: number,
  dy: number,
  canvasSize: CanvasSize
): DrawShape {
  switch (shape.type) {
    case "pen":
      return {
        ...shape,
        points: shape.points.map((p) => ({
          x: Math.max(0, Math.min(canvasSize, p.x + dx)),
          y: Math.max(0, Math.min(canvasSize, p.y + dy)),
        })),
      };
    case "line":
      return {
        ...shape,
        x1: Math.max(0, Math.min(canvasSize, shape.x1 + dx)),
        y1: Math.max(0, Math.min(canvasSize, shape.y1 + dy)),
        x2: Math.max(0, Math.min(canvasSize, shape.x2 + dx)),
        y2: Math.max(0, Math.min(canvasSize, shape.y2 + dy)),
      };
    case "rect":
      return {
        ...shape,
        x: Math.max(0, Math.min(canvasSize - shape.width, shape.x + dx)),
        y: Math.max(0, Math.min(canvasSize - shape.height, shape.y + dy)),
      };
    case "circle":
      return {
        ...shape,
        cx: Math.max(0, Math.min(canvasSize, shape.cx + dx)),
        cy: Math.max(0, Math.min(canvasSize, shape.cy + dy)),
      };
    case "text":
      return {
        ...shape,
        x: Math.max(0, Math.min(canvasSize, shape.x + dx)),
        y: Math.max(0, Math.min(canvasSize, shape.y + dy)),
      };
  }
}

function shapeToSvgString(shape: DrawShape): string {
  const rotation = shape.rotation ?? 0;
  const { cx, cy } = getShapeCenter(shape);
  const transformAttr =
    Math.abs(rotation) > 0.01
      ? ` transform="rotate(${rotation.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})"`
      : "";

  switch (shape.type) {
    case "pen":
      return `  <path d="${pointsToPathD(shape.points)}" fill="none" stroke="${shape.stroke}" stroke-width="${shape.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"${transformAttr} />`;
    case "line":
      return `  <line x1="${shape.x1.toFixed(1)}" y1="${shape.y1.toFixed(1)}" x2="${shape.x2.toFixed(1)}" y2="${shape.y2.toFixed(1)}" stroke="${shape.stroke}" stroke-width="${shape.strokeWidth}" stroke-linecap="round"${transformAttr} />`;
    case "rect":
      return `  <rect x="${shape.x.toFixed(1)}" y="${shape.y.toFixed(1)}" width="${shape.width.toFixed(1)}" height="${shape.height.toFixed(1)}" rx="8" fill="${shape.fill}" stroke="${shape.stroke}" stroke-width="${shape.strokeWidth}"${transformAttr} />`;
    case "circle":
      return `  <circle cx="${shape.cx.toFixed(1)}" cy="${shape.cy.toFixed(1)}" r="${shape.r.toFixed(1)}" fill="${shape.fill}" stroke="${shape.stroke}" stroke-width="${shape.strokeWidth}"${transformAttr} />`;
    case "text": {
      const box = estimateTextBox(shape);
      const bgPart =
        shape.fill && shape.fill !== "transparent"
          ? `  <rect x="${box.x.toFixed(1)}" y="${box.y.toFixed(1)}" width="${box.width.toFixed(1)}" height="${box.height.toFixed(1)}" rx="${box.radius.toFixed(1)}" fill="${shape.fill}"${transformAttr} />\n`
          : "";
      return `${bgPart}  <text x="${shape.x.toFixed(1)}" y="${shape.y.toFixed(1)}" fill="${shape.stroke}" font-size="${shape.fontSize}" font-weight="700" font-family="sans-serif"${transformAttr}>${escapeXml(shape.text)}</text>`;
    }
  }
}

function buildFullSvg(
  shapes: DrawShape[],
  bgMode: BgMode,
  canvasSize: CanvasSize
): string {
  const slateRadius = Math.round(canvasSize * 0.09375);
  const bgRect =
    bgMode === "white"
      ? `  <rect width="${canvasSize}" height="${canvasSize}" fill="#ffffff" />\n`
      : bgMode === "slate"
        ? `  <rect width="${canvasSize}" height="${canvasSize}" rx="${slateRadius}" fill="#f1f5f9" />\n`
        : "";
  const body = shapes.map(shapeToSvgString).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${canvasSize} ${canvasSize}" width="${canvasSize}" height="${canvasSize}">\n${bgRect}${body}\n</svg>`;
}

function svgToPngBlob(svg: string, size = 512): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const objectUrl = URL.createObjectURL(svgBlob);
    const img = new Image();

    const cleanup = () => URL.revokeObjectURL(objectUrl);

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

export default function SvgDrawerTool({
  badgeText = "免登入・100% 本地運算・即時匯出",
  title = "SVG 向量貼圖繪製與匯出工具",
  description = "直接在畫布上繪製專屬貼圖或圖示，完成後可一鍵複製 SVG 程式碼、下載 SVG 圖檔或轉存高清 PNG。",
}: SvgDrawerToolProps) {
  const [tool, setTool] = useState<ToolType>("pen");
  const [strokeColor, setStrokeColor] = useState("#0f172a");
  const [fillColor, setFillColor] = useState("transparent");
  const [customFillColor, setCustomFillColor] = useState("#10b981");
  const [strokeWidth, setStrokeWidth] = useState(6);
  const [textInput, setTextInput] = useState("新年快樂");
  const [selectedShapeId, setSelectedShapeId] = useState<string | null>(null);
  const [canvasSize, setCanvasSize] = useState<CanvasSize>(512);
  const [bgMode, setBgMode] = useState<BgMode>("transparent");
  const [showGrid, setShowGrid] = useState(true);
  const [exportSize, setExportSize] = useState<512 | 1024>(512);
  const [fileName, setFileName] = useState("my-sticker");

  const [shapes, setShapes] = useState<DrawShape[]>([]);
  const [redoStack, setRedoStack] = useState<DrawShape[][]>([]);
  const [history, setHistory] = useState<DrawShape[][]>([]);
  const [draftShape, setDraftShape] = useState<DrawShape | null>(null);

  const [dragOffset, setDragOffset] = useState<{ id: string; dx: number; dy: number } | null>(null);

  const [copiedCode, setCopiedCode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDrawingRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const activePointersRef = useRef<Set<number>>(new Set());
  const shapesRef = useRef<DrawShape[]>(shapes);
  const draftShapeRef = useRef<DrawShape | null>(null);
  const shapeSeqRef = useRef(0);
  const statusTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const pendingOffsetRef = useRef<{ id: string; dx: number; dy: number } | null>(null);
  const draggingShapeRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    initialShape: DrawShape;
    initialShapes: DrawShape[];
    hasMoved: boolean;
  } | null>(null);

  const resizingShapeRef = useRef<{
    id: string;
    handle: ResizeHandle;
    initialShape: DrawShape;
    initialBounds: Bounds;
    initialShapes: DrawShape[];
    hasMoved: boolean;
  } | null>(null);

  const rotatingShapeRef = useRef<{
    id: string;
    centerX: number;
    centerY: number;
    startAngle: number;
    initialRotation: number;
    initialShapes: DrawShape[];
    hasMoved: boolean;
  } | null>(null);

  useEffect(() => {
    shapesRef.current = shapes;
  }, [shapes]);

  useEffect(() => {
    draftShapeRef.current = draftShape;
  }, [draftShape]);

  const createShapeId = () => {
    shapeSeqRef.current += 1;
    return `shape-${Date.now()}-${shapeSeqRef.current}-${Math.random().toString(36).slice(2, 6)}`;
  };

  const selectedShape = useMemo(
    () => shapes.find((s) => s.id === selectedShapeId) ?? null,
    [shapes, selectedShapeId]
  );

  const selectedBounds = useMemo(() => {
    if (!selectedShape || tool !== "select") return null;
    const base = getShapeBounds(selectedShape);
    if (dragOffset && dragOffset.id === selectedShape.id) {
      return {
        ...base,
        x: base.x + dragOffset.dx,
        y: base.y + dragOffset.dy,
      };
    }
    return base;
  }, [selectedShape, tool, dragOffset]);

  // 圖層列表：最上層排在最前面
  const layersTopToBottom = useMemo(
    () =>
      shapes
        .map((shape, index) => ({ shape, index }))
        .reverse(),
    [shapes]
  );

  const flashStatus = useCallback((msg: string) => {
    setStatusMessage(msg);
    if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
    statusTimerRef.current = window.setTimeout(() => setStatusMessage(null), 2600);
  }, []);

  // 鍵盤快捷鍵：選取狀態下按 Delete/Backspace 刪除、Escape 取消選取
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (!selectedShapeId) return;
      if (e.key === "Escape") {
        setSelectedShapeId(null);
      } else if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        const base = shapesRef.current;
        const next = base.filter((s) => s.id !== selectedShapeId);
        setHistory((prev) => [...prev.slice(-30), base]);
        setRedoStack([]);
        shapesRef.current = next;
        setShapes(next);
        setSelectedShapeId(null);
        flashStatus("已刪除選取元素");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedShapeId, flashStatus]);

  // 頁面捲動／視窗失焦時中止殘留繪製、縮放與旋轉
  useEffect(() => {
    const abortOnScrollOrBlur = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      activePointersRef.current.clear();
      draggingShapeRef.current = null;
      resizingShapeRef.current = null;
      rotatingShapeRef.current = null;
      pendingOffsetRef.current = null;
      setDragOffset(null);
      if (activePointerIdRef.current !== null) {
        try {
          if (svgRef.current?.hasPointerCapture(activePointerIdRef.current)) {
            svgRef.current.releasePointerCapture(activePointerIdRef.current);
          }
        } catch {
          // 忽略釋放失敗
        }
      }
      activePointerIdRef.current = null;
      isDrawingRef.current = false;
      draftShapeRef.current = null;
      setDraftShape(null);
    };

    window.addEventListener("scroll", abortOnScrollOrBlur, { passive: true });
    window.addEventListener("blur", abortOnScrollOrBlur);
    return () => {
      window.removeEventListener("scroll", abortOnScrollOrBlur);
      window.removeEventListener("blur", abortOnScrollOrBlur);
    };
  }, []);

  const svgCode = useMemo(
    () => buildFullSvg(shapes, bgMode, canvasSize),
    [shapes, bgMode, canvasSize]
  );

  const gridCellSize = canvasSize / 16;
  const slateRadius = Math.round(canvasSize * 0.09375);

  const safeCapturePointer = (pointerId: number) => {
    try {
      svgRef.current?.setPointerCapture(pointerId);
    } catch {
      // 忽略行動瀏覽器捕獲失敗
    }
  };

  const safeReleasePointer = (pointerId: number) => {
    try {
      if (svgRef.current?.hasPointerCapture(pointerId)) {
        svgRef.current.releasePointerCapture(pointerId);
      }
    } catch {
      // 忽略釋放失敗
    }
  };

  const resetDrawingState = (pointerId?: number) => {
    if (pointerId !== undefined) {
      safeReleasePointer(pointerId);
    } else if (activePointerIdRef.current !== null) {
      safeReleasePointer(activePointerIdRef.current);
    }
    activePointerIdRef.current = null;
    isDrawingRef.current = false;
    draftShapeRef.current = null;
    setDraftShape(null);
  };

  const getSvgCoords = (e: React.PointerEvent<Element>) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };
    const x = ((e.clientX - rect.left) / rect.width) * canvasSize;
    const y = ((e.clientY - rect.top) / rect.height) * canvasSize;
    return {
      x: Math.max(0, Math.min(canvasSize, x)),
      y: Math.max(0, Math.min(canvasSize, y)),
    };
  };

  const commitShapes = (next: DrawShape[]) => {
    const base = shapesRef.current;
    setHistory((prev) => [...prev.slice(-30), base]);
    setRedoStack([]);
    shapesRef.current = next;
    setShapes(next);
  };

  const syncShapeStyleToToolbar = (shape: DrawShape) => {
    setStrokeColor(shape.stroke);
    setStrokeWidth(shape.strokeWidth);
    if (shape.type === "rect" || shape.type === "circle" || shape.type === "text") {
      setFillColor(shape.fill);
      if (shape.fill && shape.fill !== "transparent" && /^#[0-9a-fA-F]{6}$/.test(shape.fill)) {
        setCustomFillColor(shape.fill);
      }
    }
    if (shape.type === "text") {
      setTextInput(shape.text);
    }
  };

  // 圖層順序操作：index 越大代表越上層
  const handleMoveLayer = (id: string, action: "up" | "down" | "top" | "bottom") => {
    const base = shapesRef.current;
    const idx = base.findIndex((s) => s.id === id);
    if (idx === -1) return;

    const next = [...base];
    const [item] = next.splice(idx, 1);

    if (action === "up") {
      if (idx === base.length - 1) return;
      next.splice(idx + 1, 0, item);
      flashStatus("已將圖層上移一層");
    } else if (action === "down") {
      if (idx === 0) return;
      next.splice(idx - 1, 0, item);
      flashStatus("已將圖層下移一層");
    } else if (action === "top") {
      if (idx === base.length - 1) return;
      next.push(item);
      flashStatus("已移至最上層");
    } else if (action === "bottom") {
      if (idx === 0) return;
      next.unshift(item);
      flashStatus("已移至最下層");
    }

    commitShapes(next);
  };

  const handleSelectLayer = (shape: DrawShape) => {
    setTool("select");
    setSelectedShapeId(shape.id);
    syncShapeStyleToToolbar(shape);
  };

  const handleDeleteLayer = (id: string) => {
    if (selectedShapeId === id) setSelectedShapeId(null);
    commitShapes(shapesRef.current.filter((s) => s.id !== id));
    flashStatus("已刪除圖層");
  };

  const handleTextInputChange = (val: string) => {
    setTextInput(val);
    if (selectedShapeId) {
      setShapes((prev) => {
        const next = prev.map((s) =>
          s.id === selectedShapeId && s.type === "text" ? { ...s, text: val } : s
        );
        shapesRef.current = next;
        return next;
      });
    }
  };

  const handleStrokeColorChange = (color: string) => {
    setStrokeColor(color);
    if (selectedShapeId) {
      setShapes((prev) => {
        const next = prev.map((s) =>
          s.id === selectedShapeId ? { ...s, stroke: color } : s
        );
        shapesRef.current = next;
        return next;
      });
    }
  };

  const handleFillColorChange = (color: string) => {
    setFillColor(color);
    if (color !== "transparent" && /^#[0-9a-fA-F]{6}$/.test(color)) {
      setCustomFillColor(color);
    }
    if (selectedShapeId) {
      const target = shapesRef.current.find((s) => s.id === selectedShapeId);
      if (target && (target.type === "rect" || target.type === "circle" || target.type === "text")) {
        commitShapes(
          shapesRef.current.map((s) =>
            s.id === selectedShapeId ? { ...s, fill: color } : s
          )
        );
      } else if (target && color !== "transparent") {
        flashStatus("已設定填滿色，適用於矩形、圓形與文字底色");
      }
    }
  };

  const handleStrokeWidthChange = (width: number) => {
    setStrokeWidth(width);
    if (selectedShapeId) {
      setShapes((prev) => {
        const next = prev.map((s) => {
          if (s.id !== selectedShapeId) return s;
          if (s.type === "text") {
            return { ...s, strokeWidth: width, fontSize: Math.max(24, width * 6) };
          }
          return { ...s, strokeWidth: width };
        });
        shapesRef.current = next;
        return next;
      });
    }
  };

  const handleRotateHandlePointerDown = (
    e: React.PointerEvent<SVGElement>,
    shape: DrawShape
  ) => {
    if (tool !== "select") return;
    if (e.button !== 0 && e.pointerType === "mouse") return;

    e.stopPropagation();
    activePointersRef.current.add(e.pointerId);
    activePointerIdRef.current = e.pointerId;
    safeCapturePointer(e.pointerId);

    const { x, y } = getSvgCoords(e);
    const { cx, cy } = getShapeCenter(shape);
    const startAngle = (Math.atan2(y - cy, x - cx) * 180) / Math.PI;

    rotatingShapeRef.current = {
      id: shape.id,
      centerX: cx,
      centerY: cy,
      startAngle,
      initialRotation: shape.rotation ?? 0,
      initialShapes: shapesRef.current,
      hasMoved: false,
    };
  };

  const handleResizeHandlePointerDown = (
    e: React.PointerEvent<SVGElement>,
    shape: DrawShape,
    handle: ResizeHandle
  ) => {
    if (tool !== "select") return;
    if (e.button !== 0 && e.pointerType === "mouse") return;

    e.stopPropagation();
    activePointersRef.current.add(e.pointerId);
    activePointerIdRef.current = e.pointerId;
    safeCapturePointer(e.pointerId);

    resizingShapeRef.current = {
      id: shape.id,
      handle,
      initialShape: shape,
      initialBounds: getShapeBounds(shape),
      initialShapes: shapesRef.current,
      hasMoved: false,
    };
  };

  // 僅在「選取 / 移動」模式下選中並拖曳物件
  const handleShapePointerDown = (
    e: React.PointerEvent<SVGElement>,
    shape: DrawShape
  ) => {
    if (tool !== "select") return;
    if (e.button !== 0 && e.pointerType === "mouse") return;

    e.stopPropagation();
    activePointersRef.current.add(e.pointerId);

    const coords = getSvgCoords(e);
    activePointerIdRef.current = e.pointerId;
    safeCapturePointer(e.pointerId);

    setSelectedShapeId(shape.id);
    syncShapeStyleToToolbar(shape);

    draggingShapeRef.current = {
      id: shape.id,
      startX: coords.x,
      startY: coords.y,
      initialShape: shape,
      initialShapes: shapesRef.current,
      hasMoved: false,
    };
    setDragOffset({ id: shape.id, dx: 0, dy: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    activePointersRef.current.add(e.pointerId);

    // 手機多指觸控時視為滑動/縮放手勢，取消正在進行的繪製、拖曳、縮放或旋轉
    if (e.pointerType === "touch" && activePointersRef.current.size > 1) {
      draggingShapeRef.current = null;
      resizingShapeRef.current = null;
      rotatingShapeRef.current = null;
      pendingOffsetRef.current = null;
      setDragOffset(null);
      resetDrawingState();
      return;
    }

    if (tool === "eraser") return;
    if (e.button !== 0 && e.pointerType === "mouse") return;

    if (isDrawingRef.current || activePointerIdRef.current !== null) {
      resetDrawingState();
    }

    const { x, y } = getSvgCoords(e);

    if (tool === "select") {
      setSelectedShapeId(null);
      return;
    }

    if (selectedShapeId) {
      setSelectedShapeId(null);
    }

    activePointerIdRef.current = e.pointerId;
    safeCapturePointer(e.pointerId);

    if (tool === "text") {
      activePointerIdRef.current = null;
      const content = textInput.trim();
      if (!content) {
        flashStatus("請先在工具列輸入要放置的文字");
        return;
      }
      const newText: TextShape = {
        id: createShapeId(),
        type: "text",
        x,
        y,
        text: content,
        fontSize: Math.max(24, strokeWidth * 6),
        stroke: strokeColor,
        fill: fillColor,
        strokeWidth,
        rotation: 0,
      };
      commitShapes([...shapesRef.current, newText]);
      return;
    }

    const id = createShapeId();
    let initialDraft: DrawShape | null = null;

    if (tool === "pen") {
      initialDraft = {
        id,
        type: "pen",
        points: [{ x, y }],
        stroke: strokeColor,
        fill: "none",
        strokeWidth,
        rotation: 0,
      };
    } else if (tool === "line") {
      initialDraft = {
        id,
        type: "line",
        x1: x,
        y1: y,
        x2: x,
        y2: y,
        stroke: strokeColor,
        fill: "none",
        strokeWidth,
        rotation: 0,
      };
    } else if (tool === "rect") {
      initialDraft = {
        id,
        type: "rect",
        x,
        y,
        width: 0,
        height: 0,
        stroke: strokeColor,
        fill: fillColor,
        strokeWidth,
        rotation: 0,
      };
    } else if (tool === "circle") {
      initialDraft = {
        id,
        type: "circle",
        cx: x,
        cy: y,
        r: 0,
        stroke: strokeColor,
        fill: fillColor,
        strokeWidth,
        rotation: 0,
      };
    }

    if (!initialDraft) {
      activePointerIdRef.current = null;
      return;
    }

    isDrawingRef.current = true;
    draftShapeRef.current = initialDraft;
    setDraftShape(initialDraft);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "touch" && activePointersRef.current.size > 1) {
      draggingShapeRef.current = null;
      resizingShapeRef.current = null;
      rotatingShapeRef.current = null;
      pendingOffsetRef.current = null;
      setDragOffset(null);
      resetDrawingState();
      return;
    }

    // 處理物件旋轉
    if (rotatingShapeRef.current) {
      const { x, y } = getSvgCoords(e);
      const { id, centerX, centerY, startAngle, initialRotation } = rotatingShapeRef.current;
      const currentAngle = (Math.atan2(y - centerY, x - centerX) * 180) / Math.PI;
      let nextRotation = initialRotation + (currentAngle - startAngle);

      if (e.shiftKey) {
        nextRotation = Math.round(nextRotation / 15) * 15;
      }

      // 正規化到 -180 ~ 180
      nextRotation = ((((nextRotation + 180) % 360) + 360) % 360) - 180;

      rotatingShapeRef.current.hasMoved = true;
      setShapes((prev) => {
        const next = prev.map((s) => (s.id === id ? { ...s, rotation: nextRotation } : s));
        shapesRef.current = next;
        return next;
      });
      return;
    }

    // 處理物件縮放
    if (resizingShapeRef.current) {
      const { x, y } = getSvgCoords(e);
      const { id, handle, initialShape, initialBounds } = resizingShapeRef.current;
      const minSize = 16;

      let left = initialBounds.x;
      let top = initialBounds.y;
      let right = initialBounds.x + initialBounds.width;
      let bottom = initialBounds.y + initialBounds.height;

      if (handle === "nw" || handle === "sw") {
        left = Math.min(x, right - minSize);
      }
      if (handle === "ne" || handle === "se") {
        right = Math.max(x, left + minSize);
      }
      if (handle === "nw" || handle === "ne") {
        top = Math.min(y, bottom - minSize);
      }
      if (handle === "sw" || handle === "se") {
        bottom = Math.max(y, top + minSize);
      }

      const nextBounds: Bounds = {
        x: left,
        y: top,
        width: Math.max(minSize, right - left),
        height: Math.max(minSize, bottom - top),
      };

      resizingShapeRef.current.hasMoved = true;
      const scaled = scaleShapeFromBounds(
        initialShape,
        initialBounds,
        nextBounds,
        canvasSize
      );

      setShapes((prev) => {
        const next = prev.map((s) => (s.id === id ? scaled : s));
        shapesRef.current = next;
        return next;
      });
      return;
    }

    if (draggingShapeRef.current) {
      const { x, y } = getSvgCoords(e);
      const { id, startX, startY } = draggingShapeRef.current;
      const dx = x - startX;
      const dy = y - startY;
      if (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) {
        draggingShapeRef.current.hasMoved = true;
      }
      pendingOffsetRef.current = { id, dx, dy };
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          if (pendingOffsetRef.current) {
            setDragOffset(pendingOffsetRef.current);
          }
        });
      }
      return;
    }

    if (!isDrawingRef.current || !draftShapeRef.current) return;
    if (
      activePointerIdRef.current !== null &&
      e.pointerId !== activePointerIdRef.current
    ) {
      return;
    }

    const { x, y } = getSvgCoords(e);
    const current = draftShapeRef.current;
    let updated: DrawShape = current;

    if (current.type === "pen") {
      const last = current.points[current.points.length - 1];
      if (!last || Math.hypot(x - last.x, y - last.y) >= 0.5) {
        updated = { ...current, points: [...current.points, { x, y }] };
      }
    } else if (current.type === "line") {
      updated = { ...current, x2: x, y2: y };
    } else if (current.type === "rect") {
      updated = {
        ...current,
        width: Math.abs(x - current.x),
        height: Math.abs(y - current.y),
      };
    } else if (current.type === "circle") {
      const dx = x - current.cx;
      const dy = y - current.cy;
      updated = { ...current, r: Math.sqrt(dx * dx + dy * dy) };
    }

    draftShapeRef.current = updated;
    setDraftShape(updated);
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    activePointersRef.current.delete(e.pointerId);

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (rotatingShapeRef.current) {
      safeReleasePointer(e.pointerId);
      activePointerIdRef.current = null;
      const { initialShapes, hasMoved } = rotatingShapeRef.current;
      rotatingShapeRef.current = null;
      if (hasMoved) {
        setHistory((prev) => [...prev.slice(-30), initialShapes]);
        setRedoStack([]);
      }
      return;
    }

    if (resizingShapeRef.current) {
      safeReleasePointer(e.pointerId);
      activePointerIdRef.current = null;
      const { initialShapes, hasMoved } = resizingShapeRef.current;
      resizingShapeRef.current = null;
      if (hasMoved) {
        setHistory((prev) => [...prev.slice(-30), initialShapes]);
        setRedoStack([]);
      }
      return;
    }

    if (draggingShapeRef.current) {
      safeReleasePointer(e.pointerId);
      activePointerIdRef.current = null;
      const { id, initialShape, initialShapes, hasMoved } = draggingShapeRef.current;
      const finalOffset = pendingOffsetRef.current ?? dragOffset;
      draggingShapeRef.current = null;
      pendingOffsetRef.current = null;
      setDragOffset(null);

      if (hasMoved && finalOffset && finalOffset.id === id) {
        const movedShape = translateShape(
          initialShape,
          finalOffset.dx,
          finalOffset.dy,
          canvasSize
        );
        setHistory((prev) => [...prev.slice(-30), initialShapes]);
        setRedoStack([]);
        const nextShapes = shapesRef.current.map((s) => (s.id === id ? movedShape : s));
        shapesRef.current = nextShapes;
        setShapes(nextShapes);
      }
      return;
    }

    const finishedDraft = draftShapeRef.current;
    const wasDrawing = isDrawingRef.current;
    resetDrawingState(e.pointerId);

    if (!wasDrawing || !finishedDraft) return;

    const isTiny =
      (finishedDraft.type === "rect" &&
        finishedDraft.width < 2 &&
        finishedDraft.height < 2) ||
      (finishedDraft.type === "circle" && finishedDraft.r < 2);

    if (!isTiny) {
      commitShapes([...shapesRef.current, finishedDraft]);
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<SVGSVGElement>) => {
    activePointersRef.current.delete(e.pointerId);

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    draggingShapeRef.current = null;
    resizingShapeRef.current = null;
    rotatingShapeRef.current = null;
    pendingOffsetRef.current = null;
    setDragOffset(null);
    resetDrawingState(e.pointerId);
  };

  const handleEraseShape = (id: string) => {
    if (tool !== "eraser") return;
    if (selectedShapeId === id) setSelectedShapeId(null);
    commitShapes(shapesRef.current.filter((s) => s.id !== id));
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, shapesRef.current]);
    shapesRef.current = previous;
    setShapes(previous);
    setSelectedShapeId(null);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setHistory((prev) => [...prev, shapesRef.current]);
    shapesRef.current = next;
    setShapes(next);
    setSelectedShapeId(null);
  };

  const handleClear = () => {
    if (shapesRef.current.length === 0) return;
    setSelectedShapeId(null);
    commitShapes([]);
    flashStatus("已清空畫布");
  };

  const handleCopySvgCode = async () => {
    try {
      await writeTextFallback(svgCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1600);
      flashStatus("已複製 SVG 程式碼，可直接貼到貼圖庫或網頁中使用！");
    } catch {
      flashStatus("複製 SVG 程式碼失敗");
    }
  };

  const handleDownloadSvg = () => {
    const safeName = fileName.trim() || "my-sticker";
    const blob = new Blob([svgCode], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${safeName}.svg`;
    link.click();
    URL.revokeObjectURL(url);
    flashStatus(`已下載 ${safeName}.svg`);
  };

  const handleDownloadPng = async () => {
    const safeName = fileName.trim() || "my-sticker";
    try {
      const blob = await svgToPngBlob(svgCode, exportSize);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${safeName}.png`;
      link.click();
      URL.revokeObjectURL(url);
      flashStatus(`已下載 ${safeName}.png（${exportSize}px）`);
    } catch {
      flashStatus("下載 PNG 失敗");
    }
  };

  const renderShapeElement = (shape: DrawShape, interactive: boolean) => {
    const rotation = shape.rotation ?? 0;
    const { cx, cy } = getShapeCenter(shape);
    const rotateTransform =
      Math.abs(rotation) > 0.01 ? `rotate(${rotation} ${cx} ${cy})` : undefined;
    const translateTransform =
      interactive && dragOffset && dragOffset.id === shape.id
        ? `translate(${dragOffset.dx} ${dragOffset.dy})`
        : undefined;
    const combinedTransform =
      [translateTransform, rotateTransform].filter(Boolean).join(" ") || undefined;

    const interactionProps = interactive
      ? tool === "eraser"
        ? {
            className: "cursor-pointer hover:opacity-50",
            onClick: (e: React.MouseEvent) => {
              e.stopPropagation();
              handleEraseShape(shape.id);
            },
          }
        : tool === "select"
          ? {
              className:
                selectedShapeId === shape.id
                  ? "cursor-grab active:cursor-grabbing select-none"
                  : "cursor-pointer select-none",
              onPointerDown: (e: React.PointerEvent<SVGElement>) =>
                handleShapePointerDown(e, shape),
            }
          : {
              className: "select-none pointer-events-none",
            }
      : {};

    switch (shape.type) {
      case "pen": {
        const d = pointsToPathD(shape.points);
        const hitStrokeWidth = Math.max(shape.strokeWidth + 28, 40);
        return (
          <g key={shape.id} transform={combinedTransform} {...interactionProps}>
            {interactive &&
              tool !== "pen" &&
              tool !== "line" &&
              tool !== "rect" &&
              tool !== "circle" &&
              tool !== "text" && (
                <path
                  d={d}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={hitStrokeWidth}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pointerEvents="stroke"
                />
              )}
            <path
              d={d}
              fill="none"
              stroke={shape.stroke}
              strokeWidth={shape.strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      }
      case "line": {
        const hitStrokeWidth = Math.max(shape.strokeWidth + 28, 40);
        return (
          <g key={shape.id} transform={combinedTransform} {...interactionProps}>
            {interactive &&
              tool !== "pen" &&
              tool !== "line" &&
              tool !== "rect" &&
              tool !== "circle" &&
              tool !== "text" && (
                <line
                  x1={shape.x1}
                  y1={shape.y1}
                  x2={shape.x2}
                  y2={shape.y2}
                  stroke="transparent"
                  strokeWidth={hitStrokeWidth}
                  strokeLinecap="round"
                  pointerEvents="stroke"
                />
              )}
            <line
              x1={shape.x1}
              y1={shape.y1}
              x2={shape.x2}
              y2={shape.y2}
              stroke={shape.stroke}
              strokeWidth={shape.strokeWidth}
              strokeLinecap="round"
            />
          </g>
        );
      }
      case "rect":
        return (
          <g key={shape.id} transform={combinedTransform} {...interactionProps}>
            <rect
              x={shape.x}
              y={shape.y}
              width={shape.width}
              height={shape.height}
              rx={8}
              fill={shape.fill}
              stroke={shape.stroke}
              strokeWidth={shape.strokeWidth}
              pointerEvents={tool === "select" || tool === "eraser" ? "all" : "none"}
            />
          </g>
        );
      case "circle":
        return (
          <g key={shape.id} transform={combinedTransform} {...interactionProps}>
            <circle
              cx={shape.cx}
              cy={shape.cy}
              r={shape.r}
              fill={shape.fill}
              stroke={shape.stroke}
              strokeWidth={shape.strokeWidth}
              pointerEvents={tool === "select" || tool === "eraser" ? "all" : "none"}
            />
          </g>
        );
      case "text": {
        const box = estimateTextBox(shape);
        const hasBg = Boolean(shape.fill && shape.fill !== "transparent");
        return (
          <g key={shape.id} transform={combinedTransform} {...interactionProps}>
            <rect
              x={box.x}
              y={box.y}
              width={box.width}
              height={box.height}
              rx={box.radius}
              fill={hasBg ? shape.fill : "transparent"}
              pointerEvents={tool === "select" || tool === "eraser" ? "all" : "none"}
            />
            <text
              x={shape.x}
              y={shape.y}
              fill={shape.stroke}
              fontSize={shape.fontSize}
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {shape.text}
            </text>
          </g>
        );
      }
    }
  };

  const renderResizeOverlay = () => {
    if (!selectedShape || !selectedBounds || tool !== "select") return null;
    const { x, y, width, height } = selectedBounds;
    const cx = x + width / 2;
    const cy = y + height / 2;
    const rotation = selectedShape.rotation ?? 0;
    const stemLength = canvasSize === 1024 ? 56 : 36;
    const handleRadius = canvasSize === 1024 ? 12 : 7;
    const hitRadius = canvasSize === 1024 ? 32 : 20;

    const corners: { handle: ResizeHandle; cx: number; cy: number; cursor: string }[] = [
      { handle: "nw", cx: x, cy: y, cursor: "nwse-resize" },
      { handle: "ne", cx: x + width, cy: y, cursor: "nesw-resize" },
      { handle: "sw", cx: x, cy: y + height, cursor: "nesw-resize" },
      { handle: "se", cx: x + width, cy: y + height, cursor: "nwse-resize" },
    ];

    const rotateHandleY = y - stemLength;

    return (
      <g transform={`rotate(${rotation} ${cx} ${cy})`}>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill="none"
          stroke="#10b981"
          strokeWidth={canvasSize === 1024 ? 3 : 2}
          strokeDasharray="6 6"
          pointerEvents="none"
        />

        {/* 旋轉連線與控制點 */}
        <line
          x1={cx}
          y1={y}
          x2={cx}
          y2={rotateHandleY}
          stroke="#10b981"
          strokeWidth={canvasSize === 1024 ? 3 : 2}
          pointerEvents="none"
        />
        <g>
          <circle
            cx={cx}
            cy={rotateHandleY}
            r={hitRadius}
            fill="transparent"
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => handleRotateHandlePointerDown(e, selectedShape)}
          />
          <circle
            cx={cx}
            cy={rotateHandleY}
            r={handleRadius + 1.5}
            fill="#10b981"
            stroke="#ffffff"
            strokeWidth={canvasSize === 1024 ? 3 : 2}
            pointerEvents="none"
          />
        </g>

        {/* 四角縮放控制點 */}
        {corners.map(({ handle, cx: hcx, cy: hcy, cursor }) => (
          <g key={handle}>
            <circle
              cx={hcx}
              cy={hcy}
              r={hitRadius}
              fill="transparent"
              style={{ cursor }}
              onPointerDown={(e) =>
                handleResizeHandlePointerDown(e, selectedShape, handle)
              }
            />
            <circle
              cx={hcx}
              cy={hcy}
              r={handleRadius}
              fill="#ffffff"
              stroke="#10b981"
              strokeWidth={canvasSize === 1024 ? 3.5 : 2.5}
              pointerEvents="none"
            />
          </g>
        ))}
      </g>
    );
  };

  const toolItems: { id: ToolType; label: string; icon: React.ReactNode }[] = [
    { id: "select", label: "選取", icon: <MousePointer2 className="h-3.5 w-3.5" /> },
    { id: "pen", label: "畫筆", icon: <Pencil className="h-3.5 w-3.5" /> },
    { id: "line", label: "直線", icon: <Minus className="h-3.5 w-3.5" /> },
    { id: "rect", label: "矩形", icon: <Square className="h-3.5 w-3.5" /> },
    { id: "circle", label: "圓形", icon: <Circle className="h-3.5 w-3.5" /> },
    { id: "text", label: "文字", icon: <Type className="h-3.5 w-3.5" /> },
    { id: "eraser", label: "橡皮擦", icon: <Eraser className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-3 py-4 sm:px-6 sm:py-6">
      <div className="mb-4 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{badgeText}</span>
          </div>
          <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-300 sm:text-2xl">
            {title}
          </h1>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">{description}</p>
          <p className="mt-1 text-sm text-slate-600">想將自行製作的SVG轉換成貼圖嗎？快複製您的SVG程式碼並前往
            <Link
                  href="/sticker"
                  className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-emerald-700"
                >
                  <span>貼圖複製工具平台</span>
            </Link>並製作出專屬您自己的貼圖吧！</p>
        </div>
        {statusMessage && (
          <div className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-sm">
            {statusMessage}
          </div>
        )}
      </div>

      {/* <AdSlot slotId="svg-drawer-top" label="頂部廣告版位" className="mb-4 h-20 sm:mb-6 sm:h-24" /> */}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 lg:col-span-8">
          {/* 工具列 */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {toolItems.map((item) => {
              const active = tool === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTool(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition sm:px-3 sm:py-2 ${
                    active
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="ml-auto flex items-center gap-1">
              <button
                type="button"
                onClick={handleUndo}
                disabled={history.length === 0}
                title="復原"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 sm:p-2"
              >
                <Undo2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                disabled={redoStack.length === 0}
                title="重做"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 sm:p-2"
              >
                <Redo2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleClear}
                disabled={shapes.length === 0}
                title="清空畫布"
                className="rounded-lg border border-rose-200 p-1.5 text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40 sm:p-2"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 樣式控制列 */}
          <div className="flex flex-col gap-2.5 rounded-xl bg-slate-50 p-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-slate-500">線條</span>
              {COLOR_PRESETS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleStrokeColorChange(color)}
                  aria-label={`線條顏色 ${color}`}
                  className={`h-6 w-6 rounded-full border transition ${
                    strokeColor === color
                      ? "scale-110 ring-2 ring-emerald-500 ring-offset-1"
                      : "border-slate-300"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
              <input
                type="color"
                value={strokeColor}
                onChange={(e) => handleStrokeColorChange(e.target.value)}
                aria-label="自訂線條顏色"
                className="h-6 w-8 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <span>填滿</span>
                <button
                  type="button"
                  onClick={() => handleFillColorChange("transparent")}
                  className={`rounded-md border px-2 py-1 text-xs font-medium transition ${
                    fillColor === "transparent"
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  透明
                </button>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-300 bg-white px-1.5 py-0.5">
                  <input
                    type="color"
                    value={customFillColor}
                    onChange={(e) => handleFillColorChange(e.target.value)}
                    aria-label="自訂填滿顏色"
                    className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                  />
                  <span className="font-mono text-[11px] text-slate-600">
                    {fillColor === "transparent" ? "自訂" : fillColor.toUpperCase()}
                  </span>
                </label>
              </div>

              <label className="flex items-center gap-1.5 text-xs text-slate-600">
                <span>粗細</span>
                <input
                  type="range"
                  min={2}
                  max={28}
                  value={strokeWidth}
                  onChange={(e) => handleStrokeWidthChange(Number(e.target.value))}
                  className="w-20 accent-slate-900 sm:w-24"
                />
                <span className="w-6 text-right font-mono text-[11px]">{strokeWidth}</span>
              </label>
            </div>
          </div>

          {tool === "text" || selectedShape?.type === "text" ? (
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <Type className="h-4 w-4 shrink-0 text-slate-500" />
              <input
                type="text"
                value={textInput}
                onChange={(e) => handleTextInputChange(e.target.value)}
                placeholder="輸入要放置的文字..."
                className="w-full bg-transparent text-sm text-slate-900 outline-none"
              />
            </div>
          ) : null}

          {/* 畫布容器 */}
          <div className="relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${canvasSize} ${canvasSize}`}
              className="h-full w-full touch-none select-none"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
            >
              {bgMode === "white" && (
                <rect width={canvasSize} height={canvasSize} fill="#ffffff" />
              )}
              {bgMode === "slate" && (
                <rect
                  width={canvasSize}
                  height={canvasSize}
                  rx={slateRadius}
                  fill="#f1f5f9"
                />
              )}

              {showGrid && (
                <g pointerEvents="none" opacity={0.45}>
                  {Array.from({ length: 17 }).map((_, i) => {
                    const pos = i * gridCellSize;
                    return (
                      <React.Fragment key={i}>
                        <line
                          x1={pos}
                          y1={0}
                          x2={pos}
                          y2={canvasSize}
                          stroke="#cbd5e1"
                          strokeWidth={i % 4 === 0 ? 1.5 : 0.75}
                        />
                        <line
                          x1={0}
                          y1={pos}
                          x2={canvasSize}
                          y2={pos}
                          stroke="#cbd5e1"
                          strokeWidth={i % 4 === 0 ? 1.5 : 0.75}
                        />
                      </React.Fragment>
                    );
                  })}
                </g>
              )}

              {shapes.map((shape) => renderShapeElement(shape, true))}
              {draftShape && renderShapeElement(draftShape, false)}
              {renderResizeOverlay()}
            </svg>
          </div>

          {/* 畫布設定列 */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowGrid((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-medium transition ${
                  showGrid
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Grid className="h-3.5 w-3.5" />
                <span>格線</span>
              </button>

              <select
                value={bgMode}
                onChange={(e) => setBgMode(e.target.value as BgMode)}
                aria-label="背景模式"
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700"
              >
                <option value="transparent">背景：透明</option>
                <option value="white">背景：純白</option>
                <option value="slate">背景：圓角淺灰</option>
              </select>

              <select
                value={canvasSize}
                onChange={(e) => setCanvasSize(Number(e.target.value) as CanvasSize)}
                aria-label="畫布尺寸"
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700"
              >
                <option value={512}>畫布：512px</option>
                <option value={1024}>畫布：1024px</option>
              </select>

              {selectedShape && tool === "select" && (
                <button
                  type="button"
                  onClick={() =>
                    commitShapes(
                      shapesRef.current.map((s) =>
                        s.id === selectedShape.id ? { ...s, rotation: 0 } : s
                      )
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition hover:bg-slate-50"
                  title="重設旋轉角度"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>{Math.round(selectedShape.rotation ?? 0)}° (重設)</span>
                </button>
              )}
            </div>

            <span className="text-[11px] text-slate-400">
              物件數：{shapes.length}
            </span>
          </div>
             <span className="text-[11px] text-slate-400">
              *點選『選取』則可拖曳或編輯物件
            </span>
        </section>

        {/* 右側匯出、圖層與程式碼面板 */}
        <aside className="space-y-4 lg:col-span-4">
                  {/* 圖層面板 */}
          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                <Layers className="h-4 w-4 text-slate-500" />
                <span>圖層</span>
              </div>
              <span className="text-[11px] text-slate-400">上方為最上層</span>
            </div>

            {layersTopToBottom.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-3 py-4 text-center text-xs text-slate-400">
                尚無物件，開始繪製後可在此調整圖層順序
              </p>
            ) : (
              <ul className="max-h-56 space-y-1.5 overflow-y-auto pr-0.5">
                {layersTopToBottom.map(({ shape, index }) => {
                  const isSelected = selectedShapeId === shape.id;
                  const isTop = index === shapes.length - 1;
                  const isBottom = index === 0;
                  return (
                    <li
                      key={shape.id}
                      onClick={() => handleSelectLayer(shape)}
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-xs transition ${
                        isSelected
                          ? "border-emerald-500 bg-emerald-50 text-slate-900"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-slate-300"
                          style={{
                            backgroundColor:
                              shape.fill && shape.fill !== "transparent" && shape.fill !== "none"
                                ? shape.fill
                                : shape.stroke,
                          }}
                        />
                        <span className="truncate font-medium">
                          {getShapeLabel(shape)}
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-slate-400">
                          #{index + 1}
                        </span>
                      </div>

                      <div
                        className="flex shrink-0 items-center gap-0.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => handleMoveLayer(shape.id, "top")}
                          disabled={isTop}
                          title="移至最上層"
                          className="rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ArrowUpToLine className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveLayer(shape.id, "up")}
                          disabled={isTop}
                          title="上移一層"
                          className="rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveLayer(shape.id, "down")}
                          disabled={isBottom}
                          title="下移一層"
                          className="rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveLayer(shape.id, "bottom")}
                          disabled={isBottom}
                          title="移至最下層"
                          className="rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ArrowDownToLine className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteLayer(shape.id)}
                          title="刪除圖層"
                          className="rounded p-1 text-rose-500 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>


          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                <Code2 className="h-4 w-4 text-slate-500" />
                <span>SVG 程式碼</span>
              </div>
              <button
                type="button"
                onClick={handleCopySvgCode}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {copiedCode ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>已複製</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>複製</span>
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-64 overflow-auto rounded-xl bg-slate-950 p-3 font-mono text-[11px] leading-relaxed text-slate-100">
              <code>{svgCode}</code>
            </pre>
          </div>

            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <h2 className="text-sm font-semibold text-slate-900">匯出與分享</h2>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                檔案名稱
              </label>
              <input
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                <Download className="h-4 w-4" />
                <span>下載 SVG</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                <Download className="h-4 w-4" />
                <span>下載 PNG</span>
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-600">
              <span>PNG 匯出解析度</span>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5">
                {([512, 1024] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setExportSize(sz)}
                    className={`rounded-md px-2.5 py-1 font-medium transition ${
                      exportSize === sz
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {sz}px
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* <AdSlot slotId="svg-drawer-sidebar" label="側邊廣告版位" className="h-36 sm:h-44" /> */}
        </aside>
      </div>
    </div>
  );
}