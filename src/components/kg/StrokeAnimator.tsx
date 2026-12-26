import { useEffect, useMemo, useRef, useState } from "react";
import { STROKES } from "@/lib/kg";

type Props = {
  char: string;
  font?: string;
  size?: number;
  autoPlay?: boolean;
};

/**
 * Slow-motion, stroke-by-stroke letter demonstration.
 * Characters with authored stroke data animate path-by-path with numbered
 * start points; everything else falls back to a slow pen-reveal of the glyph
 * (teachers can also upload a demonstration video for those lessons).
 */
export function StrokeAnimator({ char, font, size = 260, autoPlay = true }: Props) {
  const strokes = useMemo(() => STROKES[char] ?? STROKES[char.toUpperCase()] ?? null, [char]);
  const [speed, setSpeed] = useState(0.5);
  const [playing, setPlaying] = useState(autoPlay);
  const [progress, setProgress] = useState(0); // 0..strokes.length
  const raf = useRef<number | null>(null);
  const total = strokes ? strokes.length : 1;

  useEffect(() => {
    setProgress(0);
    setPlaying(autoPlay);
  }, [char, autoPlay]);

  useEffect(() => {
    if (!playing) return;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = (now - prev) / 1000;
      prev = now;
      setProgress((p) => {
        const next = p + dt * speed * 0.9;
        if (next >= total) {
          setPlaying(false);
          return total;
        }
        return next;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [playing, speed, total]);

  const replay = () => {
    setProgress(0);
    setPlaying(true);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="rounded-3xl border-4 border-dashed border-sky-200 bg-white p-3"
        style={{ width: size, height: size }}
      >
        {strokes ? (
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <line x1="0" y1="12" x2="100" y2="12" stroke="#bfdbfe" strokeWidth="0.8" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="#bfdbfe" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="0" y1="90" x2="100" y2="90" stroke="#fca5a5" strokeWidth="1" />
            {strokes.map((d, i) => (
              <path key={`g${i}`} d={d} fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {strokes.map((d, i) => {
              const local = Math.max(0, Math.min(1, progress - i));
              return (
                <g key={i}>
                  <path
                    d={d}
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - local}
                  />
                  <StartMarker d={d} index={i} active={progress >= i} />
                </g>
              );
            })}
          </svg>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
            <span
              className="absolute select-none leading-none text-slate-200"
              style={{ fontFamily: font, fontSize: size * 0.62 }}
            >
              {char}
            </span>
            <span
              className="absolute select-none leading-none text-sky-600"
              style={{
                fontFamily: font,
                fontSize: size * 0.62,
                clipPath: `inset(0 ${Math.max(0, 100 - progress * 100)}% 0 0)`,
              }}
            >
              {char}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button className="kg-btn kg-btn-primary" onClick={() => setPlaying((p) => !p)}>
          {playing ? "⏸ Pause" : "▶ Play"}
        </button>
        <button className="kg-btn" onClick={replay}>↻ Watch Again</button>
        {[0.5, 1, 1.5].map((s) => (
          <button key={s} className={`kg-chip ${speed === s ? "kg-chip-on" : ""}`} onClick={() => setSpeed(s)}>
            {s}×
          </button>
        ))}
      </div>
      <p className="text-sm text-slate-500">
        {strokes
          ? `Stroke ${Math.min(total, Math.floor(progress) + 1)} of ${total} — follow the numbered starting points.`
          : "Watch the pen move slowly across the letter."}
      </p>
    </div>
  );
}

function StartMarker({ d, index, active }: { d: string; index: number; active: boolean }) {
  const m = /M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/.exec(d);
  if (!m) return null;
  const x = Number(m[1]);
  const y = Number(m[2]);
  return (
    <g opacity={active ? 1 : 0.35}>
      <circle cx={x} cy={y} r="6" fill="#fb923c" />
      <text x={x} y={y + 2.4} textAnchor="middle" fontSize="7" fill="#fff" fontWeight="700">
        {index + 1}
      </text>
    </g>
  );
}
