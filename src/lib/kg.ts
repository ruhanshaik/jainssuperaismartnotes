// Kindergarten Smart Learning — content model, stroke data and local storage.

export type KgSubjectId =
  | "english"
  | "hindi"
  | "kannada"
  | "maths"
  | "handwriting"
  | "alphabet"
  | "numbers"
  | "drawing"
  | "rhymes"
  | "activities";

export type NotebookFormat = "english4" | "cursive4" | "hindi4" | "kannada2" | "grid";

export type KgSubject = {
  id: KgSubjectId;
  name: string;
  icon: string;
  description: string;
  tint: string; // css color token value
  notebook: NotebookFormat;
  lang: "en" | "hi" | "kn" | "math";
};

export const KG_SUBJECTS: KgSubject[] = [
  { id: "english", name: "English", icon: "🅰️", description: "Letters, words and sentences", tint: "var(--kg-blue)", notebook: "english4", lang: "en" },
  { id: "hindi", name: "हिन्दी Hindi", icon: "📖", description: "Swar, vyanjan and words", tint: "var(--kg-orange)", notebook: "hindi4", lang: "hi" },
  { id: "kannada", name: "ಕನ್ನಡ Kannada", icon: "🪔", description: "Alphabet and word practice", tint: "var(--kg-green)", notebook: "kannada2", lang: "kn" },
  { id: "maths", name: "Mathematics", icon: "🔢", description: "Counting, shapes and numbers", tint: "var(--kg-pink)", notebook: "grid", lang: "math" },
  { id: "handwriting", name: "Handwriting Practice", icon: "✍️", description: "Watch, trace, practice, write", tint: "var(--kg-yellow)", notebook: "english4", lang: "en" },
  { id: "alphabet", name: "Alphabet Practice", icon: "🔤", description: "A → Apple picture learning", tint: "var(--kg-blue)", notebook: "english4", lang: "en" },
  { id: "numbers", name: "Number Practice", icon: "1️⃣", description: "Trace and write 0–9", tint: "var(--kg-green)", notebook: "grid", lang: "math" },
  { id: "drawing", name: "Drawing & Colouring", icon: "🎨", description: "Free drawing and colours", tint: "var(--kg-pink)", notebook: "grid", lang: "en" },
  { id: "rhymes", name: "Rhymes & Poems", icon: "🎵", description: "Sing along with pictures", tint: "var(--kg-orange)", notebook: "english4", lang: "en" },
  { id: "activities", name: "Learning Activities", icon: "🧩", description: "Match, count and find", tint: "var(--kg-yellow)", notebook: "grid", lang: "en" },
];

export const getSubject = (id: string) => KG_SUBJECTS.find((s) => s.id === id);

export type Lesson = {
  id: string;
  subject: KgSubjectId;
  char: string; // letter / number / word / sentence
  label?: string; // example word
  emoji?: string;
  kind: "letter" | "number" | "word" | "sentence";
  notebook: NotebookFormat;
  videoUrl?: string;
  instruction?: string;
};

/* ---------------- stroke library (100x100 box, baseline 90) ---------------- */

export const STROKES: Record<string, string[]> = {
  A: ["M20 90 L50 12", "M50 12 L80 90", "M32 62 L68 62"],
  B: ["M28 12 L28 90", "M28 12 C70 12 70 50 28 50", "M28 50 C76 50 76 90 28 90"],
  C: ["M75 28 C50 5 20 20 20 50 C20 80 50 95 75 72"],
  D: ["M28 12 L28 90", "M28 12 C82 15 82 87 28 90"],
  E: ["M78 14 L28 14", "M28 14 L28 90", "M28 50 L66 50", "M28 90 L78 90"],
  F: ["M78 14 L28 14", "M28 14 L28 90", "M28 50 L66 50"],
  G: ["M75 28 C50 5 20 20 20 50 C20 80 52 95 75 72", "M75 72 L75 55 L55 55"],
  H: ["M26 12 L26 90", "M74 12 L74 90", "M26 50 L74 50"],
  I: ["M32 14 L68 14", "M50 14 L50 90", "M32 90 L68 90"],
  J: ["M65 14 L65 72 C65 92 35 92 32 72"],
  K: ["M28 12 L28 90", "M74 14 L32 52", "M40 46 L76 90"],
  L: ["M30 12 L30 90", "M30 90 L76 90"],
  M: ["M24 90 L24 12", "M24 12 L50 60 L76 12", "M76 12 L76 90"],
  N: ["M26 90 L26 12", "M26 12 L74 90", "M74 90 L74 12"],
  O: ["M50 12 C22 12 20 50 20 50 C20 50 22 90 50 90 C78 90 80 50 80 50 C80 50 78 12 50 12"],
  P: ["M28 90 L28 12", "M28 12 C76 12 76 54 28 54"],
  Q: ["M50 12 C22 12 20 50 20 50 C20 50 22 90 50 90 C78 90 80 50 80 50 C80 50 78 12 50 12", "M58 70 L82 94"],
  R: ["M28 90 L28 12", "M28 12 C76 12 76 52 28 52", "M45 52 L76 90"],
  S: ["M76 26 C60 8 24 12 24 32 C24 52 76 46 76 70 C76 92 38 94 24 76"],
  T: ["M20 14 L80 14", "M50 14 L50 90"],
  U: ["M26 12 L26 66 C26 92 74 92 74 66 L74 12"],
  V: ["M22 12 L50 90", "M50 90 L78 12"],
  W: ["M18 12 L34 90", "M34 90 L50 34", "M50 34 L66 90", "M66 90 L82 12"],
  X: ["M24 12 L76 90", "M76 12 L24 90"],
  Y: ["M24 12 L50 50", "M76 12 L50 50", "M50 50 L50 90"],
  Z: ["M24 14 L76 14", "M76 14 L24 90", "M24 90 L76 90"],
  "0": ["M50 12 C26 12 24 50 24 50 C24 50 26 90 50 90 C74 90 76 50 76 50 C76 50 74 12 50 12"],
  "1": ["M32 28 L50 14", "M50 14 L50 90"],
  "2": ["M24 30 C26 10 74 8 74 32 C74 54 30 66 24 90", "M24 90 L78 90"],
  "3": ["M26 22 C40 6 74 12 70 34 C68 50 48 52 48 52", "M48 52 C74 50 74 70 74 70 C74 94 34 94 24 78"],
  "4": ["M64 90 L64 14 L20 66", "M20 66 L78 66"],
  "5": ["M72 14 L34 14 L30 46", "M30 46 C56 36 76 48 76 66 C76 90 40 96 26 80"],
  "6": ["M70 18 C46 8 26 34 26 62 C26 84 44 92 54 92 C72 92 78 76 74 64 C68 48 38 46 28 66"],
  "7": ["M22 14 L78 14", "M78 14 L44 90"],
  "8": ["M50 50 C24 50 22 12 50 12 C78 12 76 50 50 50", "M50 50 C20 50 20 90 50 90 C80 90 80 50 50 50"],
  "9": ["M74 44 C64 62 32 60 28 40 C24 20 46 8 62 16 C78 24 76 60 66 76 C58 90 40 92 32 86"],
};

/* ---------------- seed content (demo only — teacher editable) ------------- */

const A_Z = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const DEMO_WORDS: Record<string, [string, string]> = {
  A: ["Apple", "🍎"], B: ["Ball", "⚽"], C: ["Cat", "🐱"], D: ["Dog", "🐶"], E: ["Egg", "🥚"],
  F: ["Fish", "🐟"], G: ["Grapes", "🍇"], H: ["Hat", "🎩"], I: ["Ice", "🧊"], J: ["Jug", "🫗"],
  K: ["Kite", "🪁"], L: ["Lion", "🦁"], M: ["Moon", "🌙"], N: ["Nest", "🪹"], O: ["Orange", "🍊"],
  P: ["Pen", "🖊️"], Q: ["Queen", "👑"], R: ["Rain", "🌧️"], S: ["Sun", "☀️"], T: ["Tree", "🌳"],
  U: ["Umbrella", "☂️"], V: ["Van", "🚐"], W: ["Watch", "⌚"], X: ["Xylophone", "🎹"],
  Y: ["Yak", "🐃"], Z: ["Zebra", "🦓"],
};

const lesson = (l: Omit<Lesson, "id">): Lesson => ({ ...l, id: `${l.subject}-${l.kind}-${l.char}` });

export function seedLessons(): Lesson[] {
  const out: Lesson[] = [];
  for (const c of A_Z) {
    const [w, e] = DEMO_WORDS[c] ?? ["", ""];
    out.push(lesson({ subject: "english", char: c, label: w, emoji: e, kind: "letter", notebook: "english4" }));
    out.push(lesson({ subject: "alphabet", char: c, label: w, emoji: e, kind: "letter", notebook: "english4" }));
  }
  for (const c of A_Z) {
    out.push(lesson({ subject: "handwriting", char: c.toLowerCase(), label: DEMO_WORDS[c]?.[0] ?? "", emoji: DEMO_WORDS[c]?.[1] ?? "", kind: "letter", notebook: "cursive4" }));
  }
  for (let i = 0; i <= 9; i++) {
    out.push(lesson({ subject: "numbers", char: String(i), kind: "number", notebook: "grid", label: "🍎".repeat(Math.min(i, 5)) }));
    out.push(lesson({ subject: "maths", char: String(i), kind: "number", notebook: "grid", label: "🍎".repeat(Math.min(i, 5)) }));
  }
  for (const w of ["apple", "ball", "cat", "dog", "sun", "moon", "school"]) {
    out.push(lesson({ subject: "english", char: w, kind: "word", notebook: "english4" }));
  }
  for (const s of ["I am a student.", "I like apples.", "This is my school."]) {
    out.push(lesson({ subject: "english", char: s, kind: "sentence", notebook: "english4" }));
  }
  // Demo-only Indic samples — teacher/admin adds the official syllabus.
  for (const c of ["अ", "आ", "इ", "ई", "उ", "ऊ", "क", "ख", "ग"]) {
    out.push(lesson({ subject: "hindi", char: c, kind: "letter", notebook: "hindi4" }));
  }
  for (const c of ["ಅ", "ಆ", "ಇ", "ಈ", "ಉ", "ಊ", "ಕ", "ಖ", "ಗ"]) {
    out.push(lesson({ subject: "kannada", char: c, kind: "letter", notebook: "kannada2" }));
  }
  return out;
}

/* ---------------- storage ---------------- */

const LESSON_KEY = "jis.kg.lessons.v1";
const PROG_KEY = "jis.kg.progress.v1";
const PROFILE_KEY = "jis.kg.profile.v1";

export type StepKey = "watch" | "trace" | "write";
export type LessonProgress = { watch?: boolean; trace?: boolean; write?: boolean; stars?: number };
export type Progress = {
  lessons: Record<string, LessonProgress>;
  stars: number;
  feedback: Record<string, { grade: string; comment: string }>;
  homework: { id: string; subject: KgSubjectId; title: string; due: string; done?: boolean }[];
  daily: Partial<Record<KgSubjectId, string>>;
};

export type Profile = { studentName: string; className: string; section: string; writingStyle: string };

const read = <T,>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? ({ ...fallback, ...JSON.parse(raw) } as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, val: unknown) => {
  if (typeof window !== "undefined") localStorage.setItem(key, JSON.stringify(val));
};

export function loadLessons(): Lesson[] {
  if (typeof window === "undefined") return seedLessons();
  try {
    const raw = localStorage.getItem(LESSON_KEY);
    if (!raw) {
      const seeded = seedLessons();
      write(LESSON_KEY, seeded);
      return seeded;
    }
    return JSON.parse(raw) as Lesson[];
  } catch {
    return seedLessons();
  }
}
export const saveLessons = (l: Lesson[]) => write(LESSON_KEY, l);

export const emptyProgress: Progress = { lessons: {}, stars: 0, feedback: {}, homework: [], daily: {} };
export const loadProgress = (): Progress => read(PROG_KEY, emptyProgress);
export const saveProgress = (p: Progress) => write(PROG_KEY, p);

export const defaultProfile: Profile = {
  studentName: "Aarav",
  className: "Kindergarten",
  section: "A",
  writingStyle: "school",
};
export const loadProfile = (): Profile => read(PROFILE_KEY, defaultProfile);
export const saveProfile = (p: Profile) => write(PROFILE_KEY, p);

export function markStep(lessonId: string, step: StepKey): Progress {
  const p = loadProgress();
  const cur = p.lessons[lessonId] ?? {};
  if (!cur[step]) {
    cur[step] = true;
    p.stars += 1;
  }
  p.lessons[lessonId] = cur;
  saveProgress(p);
  return p;
}

export function subjectProgress(subject: KgSubjectId, lessons: Lesson[], p: Progress) {
  const list = lessons.filter((l) => l.subject === subject);
  if (!list.length) return 0;
  const done = list.filter((l) => {
    const s = p.lessons[l.id];
    return s?.watch && s?.trace && s?.write;
  }).length;
  return Math.round((done / list.length) * 100);
}

/* ---------------- writing styles ---------------- */

export const WRITING_STYLES = [
  { id: "simple", name: "Simple", font: "'Nunito', sans-serif", dotted: false, outline: false },
  { id: "cursive", name: "Cursive", font: "'Caveat', cursive", dotted: false, outline: false },
  { id: "school", name: "School Handwriting", font: "'Patrick Hand', cursive", dotted: false, outline: false },
  { id: "dotted", name: "Dotted Tracing", font: "'Patrick Hand', cursive", dotted: true, outline: false },
  { id: "outline", name: "Outline", font: "'Patrick Hand', cursive", dotted: false, outline: true },
  { id: "guided", name: "Guided Writing", font: "'Schoolbell', cursive", dotted: true, outline: true },
];

export const getWritingStyle = (id: string) => WRITING_STYLES.find((s) => s.id === id) ?? WRITING_STYLES[2]!;

export const langFont = (lang: string) =>
  lang === "hi" ? "'Noto Sans Devanagari', sans-serif" : lang === "kn" ? "'Noto Sans Kannada', sans-serif" : "";

export const PRAISE = ["Great Job! 🌟", "Excellent Writing! 🎉", "You Did It! 👏", "Super Learner! ⭐", "Keep Practicing! 💪"];
