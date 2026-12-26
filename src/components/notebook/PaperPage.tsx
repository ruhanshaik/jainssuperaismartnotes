import { useEffect, useRef, useState } from "react";
import { transliterate } from "@/lib/translit";
import {
  baselinePadding,
  getStyle,
  paperBackground,
  type Note,
  type NotePage,
} from "@/lib/notebook";

export type DrawTool = "text" | "pen" | "pencil" | "highlighter" | "eraser";

type Props = {
  note: Note;
  page: NotePage;
  pageNumber: number;
  totalPages: number;
  school: string;
  teacher: string;
  zoom: number;
  tool: DrawTool;
  penColor: string;
  penSize: number;
  editable?: boolean;
  phonetic?: boolean;
  onChangeHtml: (html: string) => void;
  onChangeDrawing: (data: string) => void;
  onHeaderChange?: (patch: Partial<Note["header"]>) => void;
  editorRef?: React.RefObject<HTMLDivElement | null>;
  printOnly?: boolean;
};

const PAGE_W = 794; // A4 @ 96dpi
const PAGE_H = 1123;

export function PaperPage({
  note,
  page,
  pageNumber,
  totalPages,
  school,
  teacher,
  zoom,
  tool,
  penColor,
  penSize,
  editable = true,
  phonetic = false,
  onChangeHtml,
  onChangeDrawing,
  onHeaderChange,
  editorRef,
  printOnly = false,
}: Props) {
  const style = getStyle(note.styleId);
  const innerRef = useRef<HTMLDivElement>(null);
  const ref = editorRef ?? innerRef;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const buffer = useRef("");
  const prevOut = useRef("");
  const phoneticRange = useRef<Range | null>(null);
  const composing = useRef(false);
  const [metrics, setMetrics] = useState<{ size: number; offset: number } | null>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);

  const group = style.group;
  const fontSize = group * style.fontScale * note.fontScale;
  const padTop = baselinePadding(style, 1, note.fontScale);
  const font = note.language === "kn" ? (note.font.includes("Kannada") ? note.font : "Noto Sans Kannada") : note.language === "hi" ? (note.font.includes("Devanagari") || note.font === "Kalam" ? note.font : "Noto Sans Devanagari") : note.font;
  const resetPhonetic = () => { buffer.current = ""; prevOut.current = ""; phoneticRange.current = null; };

  useEffect(() => {
    let active = true;
    const measure = async () => {
      await document.fonts.load(`${fontSize}px '${font}'`);
      if (!active) return;
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return;
      ctx.font = `${fontSize}px '${font}'`;
      let size = fontSize;
      if (style.id === "english4" || style.id === "cursive4") {
        const cap = ctx.measureText("H").actualBoundingBoxAscent;
        if (cap > 0) size = (fontSize * group * 2 / 3 / cap) * note.fontScale;
      }
      ctx.font = `${size}px '${font}'`;
      const m = ctx.measureText(note.language === "hi" ? "क" : "H");
      const baseline = (group - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
      const target = note.language === "hi" ? m.actualBoundingBoxAscent : style.baseline * group;
      setMetrics({ size, offset: target - baseline });
    };
    void measure();
    return () => { active = false; };
  }, [font, fontSize, group, note.fontScale, note.language, style.id, style.baseline]);

  // load saved strokes
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    if (page.drawing) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, c.width, c.height);
      img.src = page.drawing;
    }
  }, [page.drawing, pageNumber]);

  // keep the DOM html in sync only when the note/page identity changes
  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== page.html) {
      ref.current.innerHTML = page.html;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note.id, pageNumber]);

  useEffect(() => { resetPhonetic(); }, [note.id, pageNumber, note.language, phonetic]);

  const pos = (e: React.PointerEvent) => {
    const c = canvasRef.current;
    if (!c) return null;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
  };

  const start = (e: React.PointerEvent) => {
    if (tool === "text") return;
    const p = pos(e);
    if (!p) return;
    drawing.current = true;
    last.current = p;
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const move = (e: React.PointerEvent) => {
    if (!drawing.current || tool === "text") return;
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const p = pos(e);
    if (!p) return;
    const l = last.current ?? p;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = penSize * 6;
      ctx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = penColor;
      ctx.globalAlpha = tool === "highlighter" ? 0.3 : tool === "pencil" ? 0.7 : 1;
      ctx.lineWidth = tool === "highlighter" ? penSize * 8 : tool === "pencil" ? penSize : penSize * 1.5;
    }
    ctx.beginPath();
    ctx.moveTo(l.x, l.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.globalAlpha = 1;
    last.current = p;
  };

  const end = () => {
    if (!drawing.current) return;
    drawing.current = false;
    last.current = null;
    const c = canvasRef.current;
    if (c) onChangeDrawing(c.toDataURL("image/png"));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const lang = note.language;
    if (composing.current || e.nativeEvent.isComposing || !phonetic || (lang !== "hi" && lang !== "kn")) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[a-zA-Z]$/.test(e.key) || (e.key === "Backspace" && buffer.current)) {
      const selection = window.getSelection();
      if (!selection || !selection.rangeCount) return;
      const current = selection.getRangeAt(0);
      if (phoneticRange.current && (!current.collapsed || current.endContainer !== phoneticRange.current.endContainer || current.endOffset !== phoneticRange.current.endOffset)) resetPhonetic();
      if (e.key === "Backspace" && !buffer.current) return;
      e.preventDefault();
      buffer.current = e.key === "Backspace" ? buffer.current.slice(0, -1) : buffer.current + e.key;
      const out = transliterate(buffer.current, lang);
      const range = phoneticRange.current ?? current.cloneRange();
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand("insertText", false, out);
      if (selection.rangeCount) {
        const endRange = selection.getRangeAt(0).cloneRange();
        if (endRange.endContainer.nodeType === Node.TEXT_NODE) {
          endRange.setStart(endRange.endContainer, Math.max(0, endRange.endOffset - out.length));
          phoneticRange.current = endRange;
        } else resetPhonetic();
      }
      prevOut.current = out;
      onChangeHtml((e.currentTarget as HTMLDivElement).innerHTML);
      return;
    }
    resetPhonetic();
  };

  return (
    <div
      className={`jis-page relative mx-auto ${printOnly ? "jis-print-only" : "jis-screen-page"}`}
      style={{
        width: PAGE_W,
        minHeight: PAGE_H,
        transform: `scale(${zoom})`,
        transformOrigin: "top center",
      }}
    >
      {/* red left margin */}
      <div className="pointer-events-none absolute inset-y-0 left-[72px] w-px bg-[#e2607a]" />

      {/* header fields */}
      <div className="relative px-6 pt-5 pb-3">
        <div className="flex items-baseline justify-between border-b border-[#c9d6ea] pb-2 pl-[60px] text-[13px] text-[#334155]">
          <span className="font-semibold tracking-wide uppercase">{school}</span>
          <span>{teacher}</span>
        </div>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-1 pl-[60px] text-[14px] text-[#1e293b]">
          <Field label="Subject" value={note.subject} readOnly />
          <Field label="Class" value={note.className} readOnly />
          <Field
            label="Chapter"
            value={note.header.chapter}
            placeholder="chapter name"
            onChange={(v) => onHeaderChange?.({ chapter: v })}
          />
          <Field
            label="Date"
            value={note.header.date}
            onChange={(v) => onHeaderChange?.({ date: v })}
          />
        </div>
      </div>

      {/* writing area: background + text + drawing layers */}
      <div className="relative px-6 pl-[92px] pr-8 pb-16">
        <div className="relative">
          <div
            className="pointer-events-none absolute inset-0"
            style={paperBackground(style)}
            aria-hidden
          />
          <div
            ref={ref}
            className="jis-writing relative outline-none"
            contentEditable={editable && tool === "text"}
            suppressContentEditableWarning
            spellCheck={false}
            dir="ltr"
            lang={note.language === "kn" ? "kn" : note.language === "hi" ? "hi" : "en"}
            role="textbox"
            aria-label={`Notebook page ${pageNumber}`}
            aria-multiline="true"
            onInput={(e) => onChangeHtml((e.target as HTMLDivElement).innerHTML)}
            onKeyDown={onKeyDown}
            onCompositionStart={() => { composing.current = true; resetPhonetic(); }}
            onCompositionEnd={(e) => { composing.current = false; onChangeHtml(e.currentTarget.innerHTML); }}
            onPointerDown={resetPhonetic}
            onBlur={resetPhonetic}
            onPaste={(e) => { e.preventDefault(); resetPhonetic(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); }}
            style={{
              minHeight: PAGE_H - 260,
              fontFamily: `'${font}', 'Noto Sans Devanagari', 'Noto Sans Kannada', sans-serif`,
              fontSize: metrics?.size ?? fontSize,
              lineHeight: `${group}px`,
              paddingTop: Math.max(0, metrics?.offset ?? padTop),
              top: Math.min(0, metrics?.offset ?? padTop),
              color: page.ink || "#1c3fa8",
              caretColor: page.ink || "#1c3fa8",
            }}
          />
          <canvas
            ref={canvasRef}
            width={PAGE_W - 124}
            height={PAGE_H - 260}
            className="absolute inset-0 h-full w-full"
            style={{ pointerEvents: tool === "text" ? "none" : "auto", touchAction: "none" }}
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={end}
            onPointerLeave={end}
          />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-4 text-center text-[12px] text-[#64748b]">
        Page {pageNumber} of {totalPages}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  readOnly,
}: {
  label: string;
  value: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  readOnly?: boolean;
}) {
  return (
    <span className="inline-flex items-baseline gap-1">
      <span className="text-[#64748b]">{label}:</span>
      <input
        value={value}
        readOnly={readOnly}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-32 border-b border-dashed border-[#9fb6d9] bg-transparent px-1 text-[#1e293b] outline-none focus:border-solid focus:border-[#1c3fa8]"
      />
    </span>
  );
}
