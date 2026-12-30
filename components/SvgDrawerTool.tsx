"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  Check,
  Circle,
  Code2,
  Copy,
  Download,
  Eraser,
  Grid,
  Minus,
  Pencil,
  Redo2,
  Sparkles,
  Square,
  Trash2,
  Type,
  Undo2,
} from "lucide-react";

type ToolType = "pen" | "line" | "rect" | "circle" | "text" | "eraser";
type BgMode = "transparent" | "white" | "slate";
type CanvasSize = 512 | 1024;

interface BaseShape {
  id: string;
  stroke: string;
  fill: string;
  strokeWidth: number;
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
  switch (shape.type) {
    case "pen":
      return `  <path d="${pointsToPathD(shape.points)}" fill="none" stroke="${shape.stroke}" stroke-width="${shape.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />`;
    case "line":
      return `  <line x1="${shape.x1.toFixed(1)}" y1="${shape.y1.toFixed(1)}" x2="${shape.x2.toFixed(1)}" y2="${shape.y2.toFixed(1)}" stroke="${shape.stroke}" stroke-width="${shape.strokeWidth}" stroke-linecap="round" />`;
    case "rect":
      return `  <rect x="${shape.x.toFixed(1)}" y="${shape.y.toFixed(1)}" width="${shape.width.toFixed(1)}" height="${shape.height.toFixed(1)}" rx="8" fill="${shape.fill}" stroke="${shape.stroke}" stroke-width="${shape.strokeWidth}" />`;
    case "circle":
      return `  <circle cx="${shape.cx.toFixed(1)}" cy="${shape.cy.toFixed(1)}" r="${shape.r.toFixed(1)}" fill="${shape.fill}" stroke="${shape.stroke}" stroke-width="${shape.strokeWidth}" />`;
    case "text": {
      const box = estimateTextBox(shape);
      const bgPart =
        shape.fill && shape.fill !== "transparent"
          ? `  <rect x="${box.x.toFixed(1)}" y="${box.y.toFixed(1)}" width="${box.width.toFixed(1)}" height="${box.height.toFixed(1)}" rx="${box.radius.toFixed(1)}" fill="${shape.fill}" />\n`
          : "";
      return `${bgPart}  <text x="${shape.x.toFixed(1)}" y="${shape.y.toFixed(1)}" fill="${shape.stroke}" font-size="${shape.fontSize}" font-weight="700" font-family="sans-serif">${escapeXml(shape.text)}</text>`;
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

  const [copiedCode, setCopiedCode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDrawingRef = useRef(false);
  const statusTimerRef = useRef<number | null>(null);
  const draggingShapeRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    initialShape: DrawShape;
    initialShapes: DrawShape[];
    hasMoved: boolean;
  } | null>(null);

  const selectedShape = useMemo(
    () => shapes.find((s) => s.id === selectedShapeId) ?? null,
    [shapes, selectedShapeId]
  );

  const flashStatus = useCallback((msg: string) => {
    setStatusMessage(msg);
    if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
    statusTimerRef.current = window.setTimeout(() => setStatusMessage(null), 2600);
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
      // 部分行動瀏覽器在子元素觸發事件時不允許對父層捕獲指標，忽略即可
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

  const getSvgCoords = (e: React.PointerEvent<Element>) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvasSize;
    const y = ((e.clientY - rect.top) / rect.height) * canvasSize;
    return {
      x: Math.max(0, Math.min(canvasSize, x)),
      y: Math.max(0, Math.min(canvasSize, y)),
    };
  };

  const commitShapes = (next: DrawShape[]) => {
    setHistory((prev) => [...prev.slice(-30), shapes]);
    setRedoStack([]);
    setShapes(next);
  };

  const handleTextInputChange = (val: string) => {
    setTextInput(val);
    if (selectedShapeId) {
      setShapes((prev) =>
        prev.map((s) =>
          s.id === selectedShapeId && s.type === "text" ? { ...s, text: val } : s
        )
      );
    }
  };

  const handleStrokeColorChange = (color: string) => {
    setStrokeColor(color);
    if (selectedShapeId) {
      setShapes((prev) =>
        prev.map((s) =>
          s.id === selectedShapeId ? { ...s, stroke: color } : s
        )
      );
    }
  };

  const handleFillColorChange = (color: string) => {
    setFillColor(color);
    if (selectedShapeId) {
      setShapes((prev) =>
        prev.map((s) =>
          s.id === selectedShapeId &&
          (s.type === "rect" || s.type === "circle" || s.type === "text")
            ? { ...s, fill: color }
            : s
        )
      );
    }
  };

  const handleStrokeWidthChange = (width: number) => {
    setStrokeWidth(width);
    if (selectedShapeId) {
      setShapes((prev) =>
        prev.map((s) => {
          if (s.id !== selectedShapeId) return s;
          if (s.type === "text") {
            return { ...s, strokeWidth: width, fontSize: Math.max(24, width * 6) };
          }
          return { ...s, strokeWidth: width };
        })
      );
    }
  };

  const handleShapePointerDown = (
    e: React.PointerEvent<SVGElement>,
    shape: DrawShape
  ) => {
    if (tool === "eraser") return;
    e.stopPropagation();
    const coords = getSvgCoords(e);
    safeCapturePointer(e.pointerId);

    setSelectedShapeId(shape.id);
    setStrokeColor(shape.stroke);
    setStrokeWidth(shape.strokeWidth);
    if (shape.type === "rect" || shape.type === "circle" || shape.type === "text") {
      setFillColor(shape.fill);
    }
    if (shape.type === "text") {
      setTextInput(shape.text);
    }

    draggingShapeRef.current = {
      id: shape.id,
      startX: coords.x,
      startY: coords.y,
      initialShape: shape,
      initialShapes: shapes,
      hasMoved: false,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (tool === "eraser") return;
    const { x, y } = getSvgCoords(e);
    safeCapturePointer(e.pointerId);

    if (selectedShapeId) {
      setSelectedShapeId(null);
      return;
    }

    if (tool === "text") {
      const content = textInput.trim();
      if (!content) {
        flashStatus("請先在工具列輸入要放置的文字");
        return;
      }
      const newText: TextShape = {
        id: `shape-${Date.now()}`,
        type: "text",
        x,
        y,
        text: content,
        fontSize: Math.max(24, strokeWidth * 6),
        stroke: strokeColor,
        fill: fillColor,
        strokeWidth,
      };
      commitShapes([...shapes, newText]);
      setSelectedShapeId(newText.id);
      return;
    }

    isDrawingRef.current = true;
    const id = `shape-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    if (tool === "pen") {
      setDraftShape({
        id,
        type: "pen",
        points: [{ x, y }],
        stroke: strokeColor,
        fill: "none",
        strokeWidth,
      });
    } else if (tool === "line") {
      setDraftShape({
        id,
        type: "line",
        x1: x,
        y1: y,
        x2: x,
        y2: y,
        stroke: strokeColor,
        fill: "none",
        strokeWidth,
      });
    } else if (tool === "rect") {
      setDraftShape({
        id,
        type: "rect",
        x,
        y,
        width: 0,
        height: 0,
        stroke: strokeColor,
        fill: fillColor,
        strokeWidth,
      });
    } else if (tool === "circle") {
      setDraftShape({
        id,
        type: "circle",
        cx: x,
        cy: y,
        r: 0,
        stroke: strokeColor,
        fill: fillColor,
        strokeWidth,
      });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draggingShapeRef.current) {
      const { x, y } = getSvgCoords(e);
      const { id, startX, startY, initialShape } = draggingShapeRef.current;
      const dx = x - startX;
      const dy = y - startY;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        draggingShapeRef.current.hasMoved = true;
      }
      const movedShape = translateShape(initialShape, dx, dy, canvasSize);
      setShapes((prev) => prev.map((s) => (s.id === id ? movedShape : s)));
      return;
    }

    if (!isDrawingRef.current || !draftShape) return;
    const { x, y } = getSvgCoords(e);

    if (draftShape.type === "pen") {
      setDraftShape({
        ...draftShape,
        points: [...draftShape.points, { x, y }],
      });
    } else if (draftShape.type === "line") {
      setDraftShape({
        ...draftShape,
        x2: x,
        y2: y,
      });
    } else if (draftShape.type === "rect") {
      const startX = draftShape.x;
      const startY = draftShape.y;
      setDraftShape({
        ...draftShape,
        width: Math.abs(x - startX),
        height: Math.abs(y - startY),
      });
    } else if (draftShape.type === "circle") {
      const dx = x - draftShape.cx;
      const dy = y - draftShape.cy;
      setDraftShape({
        ...draftShape,
        r: Math.sqrt(dx * dx + dy * dy),
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    safeReleasePointer(e.pointerId);

    if (draggingShapeRef.current) {
      const { hasMoved, initialShapes } = draggingShapeRef.current;
      draggingShapeRef.current = null;
      if (hasMoved) {
        setHistory((prev) => [...prev.slice(-30), initialShapes]);
        setRedoStack([]);
      }
      return;
    }

    if (!isDrawingRef.current || !draftShape) return;
    isDrawingRef.current = false;

    const isTiny =
      (draftShape.type === "rect" && draftShape.width < 2 && draftShape.height < 2) ||
      (draftShape.type === "circle" && draftShape.r < 2);

    if (!isTiny) {
      commitShapes([...shapes, draftShape]);
      setSelectedShapeId(draftShape.id);
    }
    setDraftShape(null);
  };

  const handleEraseShape = (id: string) => {
    if (tool !== "eraser") return;
    if (selectedShapeId === id) setSelectedShapeId(null);
    commitShapes(shapes.filter((s) => s.id !== id));
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, shapes]);
    setShapes(previous);
    setSelectedShapeId(null);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setHistory((prev) => [...prev, shapes]);
    setShapes(next);
    setSelectedShapeId(null);
  };

  const handleClear = () => {
    if (shapes.length === 0) return;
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
    const isSelected = interactive && tool !== "eraser" && selectedShapeId === shape.id;
    const selectedStyle = isSelected
      ? { filter: "drop-shadow(0 0 3px rgba(16, 185, 129, 0.9))" }
      : undefined;

    const interactionProps = interactive
      ? tool === "eraser"
        ? {
            className: "cursor-pointer hover:opacity-50",
            onClick: (e: React.MouseEvent) => {
              e.stopPropagation();
              handleEraseShape(shape.id);
            },
          }
        : {
            className: "cursor-move select-none",
            onPointerDown: (e: React.PointerEvent<SVGElement>) =>
              handleShapePointerDown(e, shape),
          }
      : {};

    switch (shape.type) {
      case "pen": {
        const d = pointsToPathD(shape.points);
        const hitStrokeWidth = Math.max(shape.strokeWidth + 16, 28);
        return (
          <g key={shape.id} {...interactionProps}>
            {interactive && (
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
              style={selectedStyle}
            />
          </g>
        );
      }
      case "line": {
        const hitStrokeWidth = Math.max(shape.strokeWidth + 16, 28);
        return (
          <g key={shape.id} {...interactionProps}>
            {interactive && (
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
              style={selectedStyle}
            />
          </g>
        );
      }
      case "rect":
        return (
          <rect
            key={shape.id}
            x={shape.x}
            y={shape.y}
            width={shape.width}
            height={shape.height}
            rx={8}
            fill={shape.fill}
            stroke={shape.stroke}
            strokeWidth={shape.strokeWidth}
            pointerEvents="all"
            style={selectedStyle}
            {...interactionProps}
          />
        );
      case "circle":
        return (
          <circle
            key={shape.id}
            cx={shape.cx}
            cy={shape.cy}
            r={shape.r}
            fill={shape.fill}
            stroke={shape.stroke}
            strokeWidth={shape.strokeWidth}
            pointerEvents="all"
            style={selectedStyle}
            {...interactionProps}
          />
        );
      case "text": {
        const box = estimateTextBox(shape);
        const hasBg = Boolean(shape.fill && shape.fill !== "transparent");
        return (
          <g key={shape.id} {...interactionProps}>
            <rect
              x={box.x}
              y={box.y}
              width={box.width}
              height={box.height}
              rx={box.radius}
              fill={hasBg ? shape.fill : "transparent"}
              pointerEvents="all"
            />
            <text
              x={shape.x}
              y={shape.y}
              fill={shape.stroke}
              fontSize={shape.fontSize}
              fontWeight="700"
              fontFamily="sans-serif"
              style={
                isSelected
                  ? {
                      filter: "drop-shadow(0 0 2px rgba(16, 185, 129, 0.9))",
                      textDecoration: "underline",
                      textDecorationStyle: "dashed",
                    }
                  : undefined
              }
            >
              {shape.text}
            </text>
          </g>
        );
      }
    }
  };

  const toolItems: { id: ToolType; label: string; icon: React.ReactNode }[] = [
    { id: "pen", label: "畫筆", icon: <Pencil className="h-3.5 w-3.5" /> },
    { id: "line", label: "直線", icon: <Minus className="h-3.5 w-3.5" /> },
    { id: "rect", label: "矩形", icon: <Square className="h-3.5 w-3.5" /> },
    { id: "circle", label: "圓形", icon: <Circle className="h-3.5 w-3.5" /> },
    { id: "text", label: "文字", icon: <Type className="h-3.5 w-3.5" /> },
    { id: "eraser", label: "擦除元素", icon: <Eraser className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="mx-auto max-w-7xl overflow-x-clip px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            {badgeText}
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" />
            復原
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <Redo2 className="h-3.5 w-3.5" />
            重做
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            清空畫布
          </button>
        </div>
      </header>

      {statusMessage && (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-800">
          {statusMessage}
        </div>
      )}

      {/* 工具列 */}
      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {toolItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTool(item.id);
                  if (item.id === "eraser") setSelectedShapeId(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  tool === item.id
                    ? "bg-slate-900 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
              showGrid
                ? "bg-emerald-50 text-emerald-700"
                : "border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Grid className="h-3.5 w-3.5" />
            網格參考線
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-100 pt-3">
          {/* 描邊色 */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-600">描邊</span>
            <input
              type="color"
              value={strokeColor}
              onChange={(e) => handleStrokeColorChange(e.target.value)}
              className="h-7 w-7 cursor-pointer rounded border border-slate-200 bg-white p-0.5"
            />
            <div className="flex items-center gap-1">
              {COLOR_PRESETS.map((c) => (
                <button
                  key={`stroke-${c}`}
                  type="button"
                  onClick={() => handleStrokeColorChange(c)}
                  aria-label={`設定描邊色 ${c}`}
                  className={`h-5 w-5 rounded-full border ${
                    strokeColor === c ? "ring-2 ring-emerald-500" : "border-slate-300"
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {/* 填滿色 */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-600">填滿</span>
            <button
              type="button"
              onClick={() => handleFillColorChange("transparent")}
              className={`rounded-md border px-2 py-1 text-[11px] font-medium ${
                fillColor === "transparent"
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              透明
            </button>
            <input
              type="color"
              value={fillColor === "transparent" ? "#ffffff" : fillColor}
              onChange={(e) => handleFillColorChange(e.target.value)}
              className="h-7 w-7 cursor-pointer rounded border border-slate-200 bg-white p-0.5"
            />
          </div>

          {/* 筆刷粗細 */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-600">
              粗細 ({strokeWidth}px)
            </span>
            <input
              type="range"
              min={2}
              max={24}
              value={strokeWidth}
              onChange={(e) => handleStrokeWidthChange(Number(e.target.value))}
              className="w-24 accent-emerald-600"
            />
          </div>

          {(tool === "text" || selectedShape?.type === "text") && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-600">
                {selectedShape?.type === "text" ? "編輯文字" : "文字內容"}
              </span>
              <input
                type="text"
                value={textInput}
                onChange={(e) => handleTextInputChange(e.target.value)}
                placeholder="輸入要點擊放置的文字"
                className="w-40 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
          )}

          {selectedShape && (
            <button
              type="button"
              onClick={() => setSelectedShapeId(null)}
              className="rounded-md border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50"
            >
              完成編輯
            </button>
          )}
        </div>
      </div>

      {/* 主體區塊 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-6">
          {/* 畫布卡片 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-700">
                  繪圖畫布（{canvasSize} × {canvasSize}）
                </span>
                <div className="flex items-center gap-1 text-[11px]">
                  {([512, 1024] as const).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setCanvasSize(size);
                        setExportSize(size);
                        flashStatus(`已切換畫布尺寸為 ${size} × ${size}`);
                      }}
                      className={`rounded-md px-2 py-0.5 font-medium ${
                        canvasSize === size
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="text-slate-500">底色：</span>
                {(
                  [
                    { id: "transparent", label: "透明" },
                    { id: "white", label: "白底" },
                    { id: "slate", label: "淺灰圓角" },
                  ] as const
                ).map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => setBgMode(bg.id)}
                    className={`rounded-md px-2 py-0.5 font-medium ${
                      bgMode === bg.id
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {bg.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`relative mx-auto aspect-square w-full max-w-[512px] overflow-hidden rounded-xl border border-slate-200 ${
                bgMode === "transparent"
                  ? "bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[length:24px_24px] bg-[position:0_0,0_12px,12px_-12px,-12px_0px]"
                  : "bg-white"
              }`}
            >
              <svg
                ref={svgRef}
                viewBox={`0 0 ${canvasSize} ${canvasSize}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className={`h-full w-full touch-none select-none ${
                  tool === "eraser"
                    ? "cursor-pointer"
                    : tool === "text"
                      ? "cursor-text"
                      : "cursor-crosshair"
                }`}
              >
                {showGrid && (
                  <defs>
                    <pattern
                      id="canvas-grid"
                      width={gridCellSize}
                      height={gridCellSize}
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d={`M ${gridCellSize} 0 L 0 0 0 ${gridCellSize}`}
                        fill="none"
                        stroke="#cbd5e1"
                        strokeWidth="0.8"
                        strokeDasharray="2 2"
                      />
                    </pattern>
                  </defs>
                )}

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
                  <rect
                    width={canvasSize}
                    height={canvasSize}
                    fill="url(#canvas-grid)"
                    pointerEvents="none"
                  />
                )}

                {shapes.map((s) => renderShapeElement(s, true))}
                {draftShape && renderShapeElement(draftShape, false)}
              </svg>
            </div>
          </div>

          {/* 即時 SVG 程式碼預覽 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                <Code2 className="h-4 w-4 text-emerald-600" />
                SVG 程式碼預覽
              </div>
              <button
                type="button"
                onClick={handleCopySvgCode}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                {copiedCode ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    已複製程式碼
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    複製程式碼
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-56 overflow-auto rounded-xl bg-slate-900 p-3 font-mono text-xs leading-relaxed text-emerald-300">
              {svgCode}
            </pre>
          </div>
        </div>

        {/* 右側匯出與預留欄位 */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">匯出設定</h2>

            <div className="mt-3 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  檔案名稱
                </label>
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  placeholder="my-sticker"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  PNG 輸出解析度
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {([512, 1024] as const).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setExportSize(size)}
                      className={`rounded-xl border py-1.5 text-xs font-medium transition ${
                        exportSize === size
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {size} × {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={handleCopySvgCode}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-4 w-4" />
                      已複製 SVG 程式碼
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      複製 SVG 程式碼
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Download className="h-4 w-4" />
                  下載 SVG 圖檔 (.svg)
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Download className="h-4 w-4" />
                  下載 PNG 圖檔 (.png)
                </button>
              </div>
            </div>
          </div>

          <AdSlot
            slotId="drawer-sidebar-300x250"
            label="Google AdSense 側邊廣告"
            className="min-h-[250px] w-full"
          />
        </aside>
      </div>
    </div>
  );
}