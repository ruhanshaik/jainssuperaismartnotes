import { FONTS, PAPER_STYLES, type Note } from "@/lib/notebook";
import type { DrawTool } from "./PaperPage";
import { Button } from "@/components/ui/button";

const HIGHLIGHTS = ["#fff59d", "#b9f6ca", "#b3e5fc", "#f8bbd0", "#ffe0b2"];
const INKS = ["#1c3fa8", "#c0392b", "#111827", "#166534", "#6d28d9"];

const cmd = (name: string, value?: string) => {
  document.execCommand(name, false, value);
};

type Props = {
  note: Note;
  tool: DrawTool;
  penColor: string;
  penSize: number;
  zoom: number;
  saved: boolean;
  onNote: (patch: Partial<Note>) => void;
  onTool: (t: DrawTool) => void;
  onPenColor: (c: string) => void;
  onPenSize: (n: number) => void;
  onZoom: (z: number) => void;
  phonetic: boolean;
  onPhonetic: (v: boolean) => void;
  onTeach: () => void;
  onExport: () => void;
  focusEditor: () => void;
};

export function Toolbar(p: Props) {
  const run = (name: string, value?: string) => {
    p.focusEditor();
    cmd(name, value);
  };

  return (
    <div className="jis-toolbar sticky top-0 z-30 flex flex-wrap items-center gap-1.5 border-b border-black/8 bg-white/85 px-2 py-2 backdrop-blur-xl sm:px-4">
      <Group>
        <Btn title="Undo (Ctrl+Z)" onClick={() => run("undo")}><UndoIcon /></Btn>
        <Btn title="Redo (Ctrl+Y)" onClick={() => run("redo")}><RedoIcon /></Btn>
      </Group>

      <Group>
        <select
          title="Notebook style"
          className="h-10 max-w-44 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm text-[#1C1C1E] outline-none"
          value={p.note.styleId}
          onChange={(e) => {
             const s = PAPER_STYLES.find((x) => x.id === e.target.value);
             if (!s) return;
            p.onNote({ styleId: s.id, language: s.lang, font: s.font });
          }}
        >
          {PAPER_STYLES.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <select
          title="Handwriting font"
          className="h-10 w-36 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm text-[#1C1C1E] outline-none"
          value={p.note.font}
          onChange={(e) => p.onNote({ font: e.target.value })}
          style={{ fontFamily: `'${p.note.font}', sans-serif` }}
        >
           {FONTS.filter((f) => f.lang.includes(p.note.language)).map((f) => (
            <option key={f.name} value={f.name} style={{ fontFamily: `'${f.name}', sans-serif` }}>
              {f.label} — {f.category}
            </option>
          ))}
        </select>
        <select
          title="Writing size"
          className="h-10 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm text-[#1C1C1E] outline-none"
          value={p.note.fontScale}
          onChange={(e) => p.onNote({ fontScale: Number(e.target.value) })}
        >
          {[0.8, 0.9, 1, 1.1, 1.25, 1.5].map((v) => (
            <option key={v} value={v}>{Math.round(v * 100)}%</option>
          ))}
        </select>
      </Group>

      <Group>
        <Btn title="Bold (Ctrl+B)" onClick={() => run("bold")}><b>B</b></Btn>
        <Btn title="Italic (Ctrl+I)" onClick={() => run("italic")}><i>I</i></Btn>
        <Btn title="Underline (Ctrl+U)" onClick={() => run("underline")}><u>U</u></Btn>
        <Btn title="Superscript" onClick={() => run("superscript")}>x²</Btn>
        <Btn title="Subscript" onClick={() => run("subscript")}>x₂</Btn>
      </Group>

      <Group>
        {INKS.map((c) => (
          <button
            key={c}
            title="Ink colour"
            onClick={() => run("foreColor", c)}
            className="size-9 rounded-full border border-black/12"
            style={{ backgroundColor: c }}
          />
        ))}
        <input
          type="color"
          title="Custom ink"
          className="size-9 cursor-pointer rounded-xl border border-black/12 bg-white"
          onChange={(e) => run("foreColor", e.target.value)}
        />
      </Group>

      <Group>
        {HIGHLIGHTS.map((c) => (
          <button
            key={c}
            title="Highlight"
            onClick={() => run("hiliteColor", c)}
            className="size-9 rounded-xl border border-black/12"
            style={{ backgroundColor: c }}
          />
        ))}
        <Btn title="Remove highlight" onClick={() => run("hiliteColor", "transparent")}>✕</Btn>
      </Group>

      <Group>
        <Btn title="Align left" onClick={() => run("justifyLeft")}><AlignLeftIcon /></Btn>
        <Btn title="Align centre" onClick={() => run("justifyCenter")}><AlignCenterIcon /></Btn>
        <Btn title="Align right" onClick={() => run("justifyRight")}><AlignRightIcon /></Btn>
        <Btn title="Bullet list" onClick={() => run("insertUnorderedList")}><ListIcon /></Btn>
        <Btn title="Numbered list" onClick={() => run("insertOrderedList")}><NumberListIcon /></Btn>
        <Btn title="Indent" onClick={() => run("indent")}><IndentIcon /></Btn>
        <Btn title="Outdent" onClick={() => run("outdent")}><OutdentIcon /></Btn>
      </Group>

      <Group>
        {(["text", "pen", "pencil", "highlighter", "eraser"] as DrawTool[]).map((t) => (
          <Btn key={t} title={t} active={p.tool === t} onClick={() => p.onTool(t)}>
            {t === "text" ? <TextIcon /> : t === "pen" ? <PenIcon /> : t === "pencil" ? <PencilIcon /> : t === "highlighter" ? <HighlightIcon /> : <EraserIcon />}
          </Btn>
        ))}
        <input
          type="color"
          title="Pen colour"
          value={p.penColor}
          onChange={(e) => p.onPenColor(e.target.value)}
          className="size-9 cursor-pointer rounded-xl border border-[rgba(28,28,30,0.12)] bg-white"
        />
        <input
          type="range"
          min={1}
          max={8}
          value={p.penSize}
          title="Pen thickness"
          onChange={(e) => p.onPenSize(Number(e.target.value))}
          className="w-20"
        />
      </Group>

      <Group>
        <Btn title="Insert arrow" onClick={() => run("insertText", "→")}>→</Btn>
        <Btn title="Insert up arrow" onClick={() => run("insertText", "↑")}>↑</Btn>
        <Btn
          title="Insert table"
          onClick={() => {
            const rows = Number(prompt("Rows?", "3")) || 3;
            const cols = Number(prompt("Columns?", "3")) || 3;
            const cells = `<tr>${'<td style="border:1px solid #64748b;padding:4px;min-width:70px"><br></td>'.repeat(cols)}</tr>`;
            run("insertHTML", `<table style="border-collapse:collapse;margin:8px 0">${cells.repeat(rows)}</table>`);
          }}
        >
          <TableIcon />
        </Btn>
        <label className="inline-flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-2 text-[#1C1C1E] shadow-sm transition hover:bg-[#F4F5F2] active:scale-[0.98]" title="Insert image">
          <ImageIcon />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const r = new FileReader();
              r.onload = () => run("insertHTML", `<img src="${r.result}" style="max-width:100%" />`);
              r.readAsDataURL(f);
              e.target.value = "";
            }}
          />
        </label>
      </Group>

      {(p.note.language === "hi" || p.note.language === "kn") && (
        <Group>
          <Btn
            title="Phonetic typing: type in English letters, get Kannada/Hindi script"
            active={p.phonetic}
            onClick={() => p.onPhonetic(!p.phonetic)}
          >
            {p.note.language === "kn" ? "ಕ" : "क"} Phonetic
          </Btn>
        </Group>
      )}

      <Group>
        <Btn title="Zoom out" onClick={() => p.onZoom(Math.max(0.4, +(p.zoom - 0.1).toFixed(2)))}>−</Btn>
        <span className="min-w-12 px-1 text-center text-sm tabular-nums text-[#5C6066]">{Math.round(p.zoom * 100)}%</span>
        <Btn title="Zoom in" onClick={() => p.onZoom(Math.min(2, +(p.zoom + 0.1).toFixed(2)))}>+</Btn>
      </Group>

      <div className="ml-auto flex items-center gap-1.5">
        <span className="px-2 text-sm text-[#5C6066]">{p.saved ? "✓ Saved" : "Saving…"}</span>
        <Btn title="Teach / projector mode" active onClick={p.onTeach}><ChalkboardIcon /><span className="ml-1.5">Teach</span></Btn>
        <button title="Export PDF / Print" aria-label="Export PDF / Print" onClick={p.onExport} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#F28C38] bg-[#F28C38] px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E07A26] active:scale-[0.98]"><PdfIcon />PDF</button>
      </div>
    </div>
  );
}

function Group({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-[rgba(28,28,30,0.08)] bg-[#F4F5F2]/70 p-1">{children}</div>
  );
}

function Btn({
  children,
  onClick,
  title,
  active,
}: {
  children: React.ReactNode;
  onClick: () => void;
  title: string;
  active?: boolean;
}) {
  return (
    <Button variant="outline"
      type="button"
      title={title}
      aria-label={title}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-xl border px-2 text-sm shadow-sm transition hover:bg-[#F4F5F2] active:scale-[0.98] ${
        active
          ? "border-[#2B8AC4] bg-[#EAF5FC] text-[#2176AA]"
          : "border-[rgba(28,28,30,0.12)] bg-white text-[#1C1C1E]"
      }`}
    >
      {children}
    </Button>
  );
}

function SvgIcon({ children }: { children: React.ReactNode }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">{children}</svg>;
}
const UndoIcon = () => <SvgIcon><path d="M9 7 4 12l5 5" /><path d="M4 12h9a6 6 0 0 1 6 6" /></SvgIcon>;
const RedoIcon = () => <SvgIcon><path d="m15 7 5 5-5 5" /><path d="M20 12h-9a6 6 0 0 0-6 6" /></SvgIcon>;
const AlignLeftIcon = () => <SvgIcon><path d="M4 6h16M4 10h10M4 14h16M4 18h12" /></SvgIcon>;
const AlignCenterIcon = () => <SvgIcon><path d="M4 6h16M7 10h10M4 14h16M6 18h12" /></SvgIcon>;
const AlignRightIcon = () => <SvgIcon><path d="M4 6h16M10 10h10M4 14h16M8 18h12" /></SvgIcon>;
const ListIcon = () => <SvgIcon><path d="M8 6h12M8 12h12M8 18h12" /><circle cx="4" cy="6" r="1" fill="currentColor" stroke="none" /><circle cx="4" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="4" cy="18" r="1" fill="currentColor" stroke="none" /></SvgIcon>;
const NumberListIcon = () => <SvgIcon><path d="M10 6h10M10 12h10M10 18h10" /><path d="M4 6h1M3.5 10.5h2L4 12l1.5 2h-2" /><path d="M3.5 16.5h2L4 18l1.5 2h-2" /></SvgIcon>;
const IndentIcon = () => <SvgIcon><path d="M10 6h10M10 12h10M10 18h10M4 12l4-4v8z" /></SvgIcon>;
const OutdentIcon = () => <SvgIcon><path d="M10 6h10M10 12h10M10 18h10M8 12l-4-4v8z" /></SvgIcon>;
const TextIcon = () => <SvgIcon><path d="M5 5h14M12 5v14M8 19h8" /></SvgIcon>;
const PenIcon = () => <SvgIcon><path d="m4 20 4-1 11-11-3-3L5 16zM14 7l3 3" /></SvgIcon>;
const PencilIcon = () => <SvgIcon><path d="m4 20 5-1 10-10-4-4L5 15zM13 7l4 4" /></SvgIcon>;
const HighlightIcon = () => <SvgIcon><path d="M4 20h16M7 16l8-8 4 4-8 8H7zM13 10l3-3 4 4-3 3" /></SvgIcon>;
const EraserIcon = () => <SvgIcon><path d="m4 15 8-8 7 7-6 6H8zM8 18h12" /></SvgIcon>;
const TableIcon = () => <SvgIcon><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11M15 9v11" /></SvgIcon>;
const ImageIcon = () => <SvgIcon><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8" cy="9" r="2" /><path d="m21 15-5-5L7 20" /></SvgIcon>;
const ChalkboardIcon = () => <SvgIcon><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4M7 8h10" /></SvgIcon>;
const PdfIcon = () => <SvgIcon><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h4" /></SvgIcon>;
