import { useEffect, useRef, useState } from "react";
import { getStyle, paperBackground } from "@/lib/notebook";
import { PRAISE } from "@/lib/kg";

type Props = {
  char: string;
  notebook: string;
  font?: string;
  guide: boolean; // show dotted letter to trace
  repeats?: number;
  height?: number;
  onDone?: (message: string) => void;
};

type Tool = "pencil" | "pen" | "eraser";

export function TracingBoard({ char, notebook, font, guide, repeats = 4, height = 260, onDone }: Props) {
  const style = getStyle(notebook);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const undoStack = useRef<ImageData[]>([]);
  const redoStack = useRef<ImageData[]>([]);
  const [tool, setTool] = useState<Tool>("pencil");
  const [size, setSize] = useState(5);
  const [color, setColor] = useState("#1c3fa8");
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    undoStack.current = [];
    redoStack.current = [];
    setFeedback(null);
  }, [char, guide]);

  const ctx = () => canvasRef.current!.getContext("2d")!;

  const snapshot = () => {
    const c = canvasRef.current!;
    undoStack.current.push(ctx().getImageData(0, 0, c.width, c.height));
    if (undoStack.current.length > 25) undoStack.current.shift();
    redoStack.current = [];
  };

  const pos = (e: React.PointerEvent) => {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
  };

  const down = (e: React.PointerEvent) => {
    snapshot();
    drawing.current = true;
    last.current = pos(e);
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return;
    const g = ctx();
    const p = pos(e);
    const l = last.current ?? p;
    g.lineCap = "round";
    g.lineJoin = "round";
    if (tool === "eraser") {
      g.globalCompositeOperation = "destination-out";
      g.lineWidth = size * 5;
      g.strokeStyle = "#000";
    } else {
      g.globalCompositeOperation = "source-over";
      g.strokeStyle = color;
      g.globalAlpha = tool === "pencil" ? 0.85 : 1;
      g.lineWidth = tool === "pencil" ? size : size * 1.6;
    }
    g.beginPath();
    g.moveTo(l.x, l.y);
    g.lineTo(p.x, p.y);
    g.stroke();
    g.globalAlpha = 1;
    last.current = p;
  };

  const up = () => {
    drawing.current = false;
    last.current = null;
  };

  const clear = () => {
    snapshot();
    const c = canvasRef.current!;
    ctx().clearRect(0, 0, c.width, c.height);
    setFeedback(null);
  };

  const undo = () => {
    const img = undoStack.current.pop();
    if (!img) return;
    const c = canvasRef.current!;
    redoStack.current.push(ctx().getImageData(0, 0, c.width, c.height));
    ctx().putImageData(img, 0, 0);
  };

  const redo = () => {
    const img = redoStack.current.pop();
    if (!img) return;
    snapshot();
    ctx().putImageData(img, 0, 0);
  };

  const check = () => {
    const c = canvasRef.current!;
    const data = ctx().getImageData(0, 0, c.width, c.height).data;
    let ink = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i]! > 20) ink++;
    const coverage = ink / (c.width * c.height);
    let msg: string;
    if (coverage < 0.001) msg = "Good Start! Try writing a little more. ✏️";
    else if (coverage < 0.006) msg = "Nice Try! Make your letters a bit bigger. 🙂";
    else msg = PRAISE[Math.floor(Math.random() * PRAISE.length)]!;
    setFeedback(msg);
    onDone?.(msg);
  };

  const ghost = Array.from({ length: repeats }, (_, i) => i);

  return (
    <div className="w-full">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {(["pencil", "pen", "eraser"] as Tool[]).map((t) => (
          <button key={t} className={`kg-chip ${tool === t ? "kg-chip-on" : ""}`} onClick={() => setTool(t)}>
            {t === "pencil" ? "✏ Pencil" : t === "pen" ? "🖊 Pen" : "🧽 Eraser"}
          </button>
        ))}
        {["#1c3fa8", "#c0392b", "#15803d", "#7c3aed"].map((c) => (
          <button
            key={c}
            aria-label={`ink ${c}`}
            onClick={() => setColor(c)}
            className={`h-8 w-8 rounded-full border-2 ${color === c ? "border-slate-800" : "border-white"}`}
            style={{ backgroundColor: c }}
          />
        ))}
        <label className="flex items-center gap-2 text-sm text-slate-600">
          Size
          <input type="range" min={2} max={14} value={size} onChange={(e) => setSize(Number(e.target.value))} />
        </label>
        <button className="kg-btn" onClick={undo}>↶ Undo</button>
        <button className="kg-btn" onClick={redo}>↷ Redo</button>
        <button className="kg-btn" onClick={clear}>🧹 Clear</button>
        <button className="kg-btn kg-btn-primary" onClick={check}>✓ Check My Writing</button>
      </div>

      <div ref={wrapRef} className="relative overflow-hidden rounded-2xl border-4 border-sky-100 bg-[#fffdf7]">
        <div className="pointer-events-none absolute inset-0" style={paperBackground(style)} aria-hidden />
        {guide && (
          <div
            className="pointer-events-none absolute inset-0 flex items-center gap-8 overflow-hidden px-8"
            aria-hidden
          >
            {ghost.map((i) => (
              <span
                key={i}
                className="select-none leading-none text-slate-300"
                style={{ fontFamily: font, fontSize: height * 0.52 }}
              >
                {char}
              </span>
            ))}
          </div>
        )}
        <canvas
          ref={canvasRef}
          width={1000}
          height={height}
          className="relative block w-full"
          style={{ height, touchAction: "none" }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerLeave={up}
        />
      </div>

      {feedback && (
        <p className="mt-3 rounded-xl bg-green-50 px-4 py-3 text-lg font-semibold text-green-700">{feedback}</p>
      )}
    </div>
  );
}
