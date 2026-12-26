// Configuration-driven notebook engine: paper styles, fonts, storage.

export type LangCode = "en" | "kn" | "hi" | "math";

export type RuleLine = {
  /** 0..1 position inside one line-group */
  at: number;
  color: string;
  thickness: number;
  dashed?: boolean;
};

export type PaperStyle = {
  id: string;
  name: string;
  description: string;
  lang: LangCode;
  /** height of one writing group in px at 100% zoom */
  group: number;
  /** where the writing baseline sits inside the group (0..1) */
  baseline: number;
  /** font-size = group * fontScale */
  fontScale: number;
  lines: RuleLine[];
  grid?: boolean;
  gridType?: "square" | "dot" | "coordinate";
  gridSize?: number;
  paper?: string;
  font: string;
};

export const INK = {
  blue: "#1c3fa8",
  red: "#c0392b",
  pink: "#e2607a",
  grey: "#94a3b8",
};

const blue4 = (dash = false): RuleLine[] => [
  { at: 0, color: INK.red, thickness: 1 },
  { at: 1 / 3, color: INK.blue, thickness: 1, dashed: dash },
  { at: 2 / 3, color: INK.blue, thickness: 1 },
  { at: 1, color: INK.red, thickness: 1 },
];

export const PAPER_STYLES: PaperStyle[] = [
  {
    id: "english4",
    name: "English — 4 Line",
    description: "Red–Blue–Blue–Red primary handwriting guides.",
    lang: "en",
    group: 60,
    baseline: 2 / 3,
    fontScale: 1,
    lines: blue4(),
    font: "Patrick Hand",
  },
  {
    id: "cursive4",
    name: "English Cursive — 4 Line",
    description: "Four lines with a dashed mid-line for cursive practice.",
    lang: "en",
    group: 64,
    baseline: 2 / 3,
    fontScale: 0.66,
    lines: blue4(true),
    font: "Caveat",
  },
  {
    id: "kannada2",
    name: "ಕನ್ನಡ — 2 Line",
    description: "Two-line Kannada writing page.",
    lang: "kn",
    group: 56,
    baseline: 0.8,
    fontScale: 0.72,
    lines: [
      { at: 0, color: INK.blue, thickness: 1 },
      { at: 1, color: INK.blue, thickness: 1.3 },
    ],
    font: "Noto Sans Kannada",
  },
  {
    id: "kannada-single",
    name: "ಕನ್ನಡ — Single Ruled",
    description: "Single ruled Kannada writing page.",
    lang: "kn",
    group: 54,
    baseline: 1,
    fontScale: 0.68,
    lines: [{ at: 1, color: INK.blue, thickness: 1.2 }],
    font: "Noto Sans Kannada",
  },
  {
    id: "hindi4",
    name: "हिन्दी — 4 Line",
    description: "Devanagari handwriting page with shirorekha guide.",
    lang: "hi",
    group: 62,
    baseline: 0.7,
    fontScale: 0.6,
    lines: blue4(),
    font: "Noto Sans Devanagari",
  },
  {
    id: "hindi-single",
    name: "हिन्दी — Single Ruled",
    description: "Single ruled Devanagari writing page.",
    lang: "hi",
    group: 54,
    baseline: 0.7,
    fontScale: 0.68,
    lines: [{ at: 0, color: INK.blue, thickness: 1.2 }],
    font: "Noto Sans Devanagari",
  },
  {
    id: "single",
    name: "Single Ruled",
    description: "Normal ruled notebook page.",
    lang: "en",
    group: 40,
    baseline: 1,
    fontScale: 0.55,
    lines: [{ at: 1, color: INK.blue, thickness: 1 }],
    font: "Kalam",
  },
  {
    id: "double",
    name: "Double Ruled",
    description: "Two close ruled lines for neat writing.",
    lang: "en",
    group: 48,
    baseline: 1,
    fontScale: 0.48,
    lines: [
      { at: 0.82, color: INK.grey, thickness: 1 },
      { at: 1, color: INK.blue, thickness: 1.2 },
    ],
    font: "Kalam",
  },
  {
    id: "grid",
    name: "Maths — Graph Grid",
    description: "Square grid page for maths, graphs and figures.",
    lang: "math",
    group: 40,
    baseline: 1,
    fontScale: 0.5,
    lines: [{ at: 1, color: "#9fb6d9", thickness: 0.8 }],
    grid: true,
    gridType: "square",
    gridSize: 40,
    font: "Kalam",
  },
  {
    id: "math-single",
    name: "Maths — Single Ruled",
    description: "Ruled page for calculations and working out answers.",
    lang: "math",
    group: 42,
    baseline: 1,
    fontScale: 0.55,
    lines: [{ at: 1, color: INK.blue, thickness: 1 }],
    font: "Arial",
  },
  {
    id: "math-5mm",
    name: "Maths — Fine Grid",
    description: "Fine square grid for arithmetic and geometry.",
    lang: "math",
    group: 20,
    baseline: 1,
    fontScale: 0.8,
    lines: [],
    grid: true,
    gridType: "square",
    gridSize: 20,
    font: "Arial",
  },
  {
    id: "math-dots",
    name: "Maths — Dot Grid",
    description: "Dot grid for diagrams, shapes and free working.",
    lang: "math",
    group: 28,
    baseline: 1,
    fontScale: 0.65,
    lines: [],
    grid: true,
    gridType: "dot",
    gridSize: 28,
    font: "Arial",
  },
  {
    id: "math-coordinate",
    name: "Maths — Coordinate Grid",
    description: "Square grid with marked axes for plotting coordinates.",
    lang: "math",
    group: 32,
    baseline: 1,
    fontScale: 0.6,
    lines: [],
    grid: true,
    gridType: "coordinate",
    gridSize: 32,
    font: "Arial",
  },
  {
    id: "blank",
    name: "Blank",
    description: "Plain white digital page.",
    lang: "en",
    group: 44,
    baseline: 1,
    fontScale: 0.5,
    lines: [],
    font: "Patrick Hand",
  },
];

export const getStyle = (id: string) =>
  PAPER_STYLES.find((s) => s.id === id) ?? PAPER_STYLES[0] as PaperStyle;

export type FontOption = { name: string; label: string; category: string; lang: LangCode[] };

export const FONTS: FontOption[] = [
  { name: "Caveat", label: "Neat Cursive", category: "Cursive", lang: ["en"] },
  { name: "Dancing Script", label: "Elegant Cursive", category: "Cursive", lang: ["en"] },
  { name: "Sacramento", label: "Connected Cursive", category: "Cursive", lang: ["en"] },
  { name: "Homemade Apple", label: "Teacher Hand", category: "Cursive", lang: ["en"] },
  { name: "Patrick Hand", label: "School Handwriting", category: "Handwriting", lang: ["en"] },
  { name: "Kalam", label: "Primary Hand", category: "Handwriting", lang: ["en", "hi"] },
  { name: "Indie Flower", label: "Kids Handwriting", category: "Handwriting", lang: ["en"] },
  { name: "Shadows Into Light", label: "Soft Hand", category: "Handwriting", lang: ["en"] },
  { name: "Architects Daughter", label: "Print Hand", category: "Handwriting", lang: ["en"] },
  { name: "Gloria Hallelujah", label: "Friendly Hand", category: "Handwriting", lang: ["en"] },
  { name: "Schoolbell", label: "Notebook Hand", category: "Handwriting", lang: ["en"] },
  { name: "Coming Soon", label: "Simple Hand", category: "Handwriting", lang: ["en"] },
  { name: "Just Another Hand", label: "Practice Hand", category: "Handwriting", lang: ["en"] },
  { name: "Reenie Beanie", label: "Rounded Hand", category: "Handwriting", lang: ["en"] },
  { name: "Nanum Pen Script", label: "Quick Hand", category: "Handwriting", lang: ["en"] },
  { name: "Noto Sans Kannada", label: "ಕನ್ನಡ Sans", category: "Kannada", lang: ["kn"] },
  { name: "Noto Serif Kannada", label: "ಕನ್ನಡ Serif", category: "Kannada", lang: ["kn"] },
  { name: "Noto Sans Devanagari", label: "हिन्दी Sans", category: "Hindi", lang: ["hi"] },
  { name: "Noto Serif Devanagari", label: "हिन्दी Serif", category: "Hindi", lang: ["hi"] },
  { name: "Georgia", label: "Normal Serif", category: "Normal", lang: ["en", "math"] },
  { name: "Arial", label: "Normal Sans", category: "Normal", lang: ["en", "math"] },
];

export const CLASSES = Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`);
export const SUBJECTS = [
  "English",
  "Kannada",
  "Hindi",
  "Mathematics",
  "Science",
  "EVS",
  "Computer",
  "Social Science",
  "GK",
];

export type NotePage = { html: string; ink?: string; drawing?: string };

export type Note = {
  id: string;
  title: string;
  className: string;
  subject: string;
  language: LangCode;
  styleId: string;
  font: string;
  fontScale: number;
  header: { chapter: string; date: string };
  pages: NotePage[];
  createdAt: number;
  updatedAt: number;
};

export type Settings = {
  school: string;
  teacher: string;
  department: string;
  defaultClass: string;
  defaultSubject: string;
  defaultStyle: string;
  paperColor: string;
};

export const DEFAULT_SETTINGS: Settings = {
  school: "Jains International School",
  teacher: "JIS Teacher",
  department: "Computer Department",
  defaultClass: "Grade 1",
  defaultSubject: "English",
  defaultStyle: "english4",
  paperColor: "#fffdf7",
};

const NOTES_KEY = "jis.notes.v1";
const SETTINGS_KEY = "jis.settings.v1";

const isBrowser = () => typeof window !== "undefined";

export function loadSettings(): Settings {
  if (!isBrowser()) return DEFAULT_SETTINGS;
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(s: Settings) {
  if (isBrowser()) localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

export function loadNotes(): Note[] {
  if (!isBrowser()) return [];
  try {
    const raw = JSON.parse(localStorage.getItem(NOTES_KEY) || "null");
    if (Array.isArray(raw)) return raw as Note[];
    const demo = demoNotes();
    localStorage.setItem(NOTES_KEY, JSON.stringify(demo));
    return demo;
  } catch {
    return [];
  }
}

export function saveNotes(notes: Note[]) {
  if (isBrowser()) localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

export function getNote(id: string) {
  return loadNotes().find((n) => n.id === id);
}

export function upsertNote(note: Note) {
  const notes = loadNotes();
  const i = notes.findIndex((n) => n.id === note.id);
  if (i >= 0) notes[i] = note;
  else notes.unshift(note);
  saveNotes(notes);
}

export function deleteNote(id: string) {
  saveNotes(loadNotes().filter((n) => n.id !== id));
}

export const uid = () => Math.random().toString(36).slice(2, 10);

export function newNote(partial: Partial<Note> = {}): Note {
  const style = getStyle(partial.styleId || "english4");
  return {
    id: uid(),
    title: "Untitled Note",
    className: "Grade 1",
    subject: "English",
    language: style.lang,
    styleId: style.id,
    font: style.font,
    fontScale: 1,
    header: { chapter: "", date: new Date().toISOString().slice(0, 10) },
    pages: [{ html: "" }],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    ...partial,
  };
}

function demoNotes(): Note[] {
  const mk = (p: Partial<Note>, html: string) => {
    const n = newNote(p);
    n.pages = [{ html }];
    return n;
  };
  return [
    mk(
      { title: "Capital Letters Practice", className: "Grade 1", subject: "English", styleId: "english4" },
      `<div><span style="color:#c0392b">Q. What is your name?</span></div><div><span style="color:#1c3fa8">My name is ________.</span></div><div>A A A A A</div><div>a a a a a</div>`,
    ),
    mk(
      { title: "ಕನ್ನಡ ಸ್ವರಗಳು", className: "Grade 1", subject: "Kannada", styleId: "kannada2", language: "kn", font: "Noto Sans Kannada" },
      `<div>ಅ ಆ ಇ ಈ</div><div>ಕ ಖ ಗ ಘ</div>`,
    ),
    mk(
      { title: "हिन्दी स्वर", className: "Grade 1", subject: "Hindi", styleId: "hindi4", language: "hi", font: "Noto Sans Devanagari" },
      `<div>अ आ इ ई</div><div>क ख ग घ</div>`,
    ),
    mk(
      { title: "What is a Computer?", className: "Grade 1", subject: "Computer", styleId: "single" },
      `<div><span style="color:#c0392b">Q. What is a computer?</span></div><div><span style="color:#1c3fa8">A computer is an electronic machine.</span></div>`,
    ),
  ];
}

/** Build the CSS background for a paper style. */
export function paperBackground(style: PaperStyle, zoom = 1) {
  const g = style.group * zoom;
  const styleObj: import("react").CSSProperties = {};
  if (style.grid) {
    const size = (style.gridSize ?? style.group) * zoom;
    if (style.gridType === "dot") {
      styleObj.backgroundImage = "radial-gradient(circle, #9fb6d9 1px, transparent 1.2px)";
      styleObj.backgroundSize = `${size}px ${size}px`;
    } else if (style.gridType === "coordinate") {
      styleObj.backgroundImage = [
        "linear-gradient(to right, transparent calc(50% - 1px), #6b8fc2 50%, transparent calc(50% + 1px))",
        "linear-gradient(to bottom, transparent calc(50% - 1px), #6b8fc2 50%, transparent calc(50% + 1px))",
        "repeating-linear-gradient(to right, transparent 0, transparent calc(var(--jis-grid-size) - 1px), #cfe0f5 calc(var(--jis-grid-size) - 1px), #cfe0f5 var(--jis-grid-size))",
        "repeating-linear-gradient(to bottom, transparent 0, transparent calc(var(--jis-grid-size) - 1px), #cfe0f5 calc(var(--jis-grid-size) - 1px), #cfe0f5 var(--jis-grid-size))",
      ].join(", ");
      styleObj.backgroundImage = styleObj.backgroundImage.replaceAll("var(--jis-grid-size)", `${size}px`);
      styleObj.backgroundSize = `100% 100%, 100% 100%, ${size}px 100%, 100% ${size}px`;
    } else {
      styleObj.backgroundImage = "linear-gradient(to right, #cfe0f5 1px, transparent 1px), linear-gradient(to bottom, #cfe0f5 1px, transparent 1px)";
      styleObj.backgroundSize = `${size}px ${size}px, ${size}px ${size}px`;
    }
    return styleObj;
  }
  if (!style.lines.length) return styleObj;
  const images = style.lines.map((l) => {
    const t = Math.max(1, l.thickness * (zoom > 0.8 ? 1 : 1));
    const top = Math.min(Math.max(l.at * g, 0), g - t);
    const color = l.dashed ? `${l.color}66` : l.color;
    return `repeating-linear-gradient(to bottom, transparent 0 ${top}px, ${color} ${top}px ${top + t}px, transparent ${top + t}px ${g}px)`;
  });
  styleObj.backgroundImage = images.join(", ");
  styleObj.backgroundSize = images.map(() => `100% ${g}px`).join(", ");
  styleObj.backgroundRepeat = "repeat";
  return styleObj;
}

/** Padding needed so the first text baseline lands on the ruled baseline. */
export function baselinePadding(style: PaperStyle, zoom = 1, fontScale = 1) {
  const g = style.group * zoom;
  const f = g * style.fontScale * fontScale;
  const naturalBaseline = (g - f * 1.15) / 2 + f * 0.9;
  return Math.round((style.baseline * g - naturalBaseline) * 100) / 100;
}
