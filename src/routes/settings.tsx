import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  CLASSES,
  DEFAULT_SETTINGS,
  PAPER_STYLES,
  SUBJECTS,
  getStyle,
  loadSettings,
  saveSettings,
  type Settings,
} from "@/lib/notebook";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Teacher Settings — JIS Smart Notes" },
      {
        name: "description",
        content: "Set school name, teacher name, department and notebook defaults.",
      },
    ],
  }),
  component: SettingsPage,
});

function ArrowLeftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}
function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#5C6066]"
      aria-hidden="true"
    >
      <path d="m7 10 5 5 5-5" />
    </svg>
  );
}
function SectionIcon({
  type,
}: {
  type: "school" | "user" | "department" | "class" | "book" | "lines";
}) {
  const paths = {
    school: (
      <>
        <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6M8 10h2M14 10h2M8 13h2M14 13h2" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
      </>
    ),
    department: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    class: (
      <>
        <path d="m3 10 9-5 9 5-9 5z" />
        <path d="M7 12v5c3 2 7 2 10 0v-5M21 10v6" />
      </>
    ),
    book: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V5H6.5A2.5 2.5 0 0 0 4 7.5z" />
        <path d="M4 7.5V20" />
      </>
    ),
    lines: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
  };
  return (
    <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EAF5FC] text-[#2176AA]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
        aria-hidden="true"
      >
        {paths[type]}
      </svg>
    </div>
  );
}

function SettingsPage() {
  const [s, setS] = useState<Settings>(DEFAULT_SETTINGS);
  const [done, setDone] = useState(false);
  useEffect(() => setS(loadSettings()), []);

  const set = (patch: Partial<Settings>) => {
    setS((p) => ({ ...p, ...patch }));
    setDone(false);
  };
  const save = () => {
    saveSettings(s);
    setDone(true);
  };
  const selectedStyle = getStyle(s.defaultStyle);

  return (
    <div className="min-h-screen bg-[#F4F5F2]">
      <header className="sticky top-0 z-40 border-b border-black/8 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-3">
          <Link
            to="/"
            className="inline-flex h-10 items-center gap-1 rounded-full px-2 text-sm font-medium text-[#2176AA] transition hover:bg-[#EAF5FC]"
          >
            <ArrowLeftIcon />
            <span className="hidden sm:inline">Home</span>
          </Link>
          <h1 className="text-base font-bold text-[#1C1C1E] sm:text-lg">Teacher Settings</h1>
          <button
            onClick={save}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#F28C38] px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E07A26] active:scale-[0.98] sm:px-4"
          >
            {done ? <CheckIcon /> : null}
            {done ? "Saved" : "Save"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-7 px-4 py-6 sm:py-8">
        <section>
          <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C6066]">
            School & Profile
          </h2>
          <div className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-sm">
            <TextRow
              icon="school"
              label="School Name"
              value={s.school}
              onChange={(v) => set({ school: v })}
            />
            <TextRow
              icon="user"
              label="Teacher Name"
              value={s.teacher}
              onChange={(v) => set({ teacher: v })}
            />
            <TextRow
              icon="department"
              label="Department"
              value={s.department}
              onChange={(v) => set({ department: v })}
            />
          </div>
        </section>

        <section>
          <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C6066]">
            Teaching Defaults
          </h2>
          <div className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-sm">
            <SelectRow
              icon="class"
              label="Default Class"
              value={s.defaultClass}
              options={CLASSES}
              onChange={(v) => set({ defaultClass: v })}
            />
            <SelectRow
              icon="book"
              label="Default Subject"
              value={s.defaultSubject}
              options={SUBJECTS}
              onChange={(v) => set({ defaultSubject: v })}
            />
            <SelectRow
              icon="lines"
              label="Default Notebook"
              value={s.defaultStyle}
              options={PAPER_STYLES.map((p) => p.id)}
              labels={PAPER_STYLES.map((p) => p.name)}
              onChange={(v) => set({ defaultStyle: v })}
            />
          </div>
          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#8EC94E]/25 bg-[#F3FAEB] px-4 py-3">
            <svg
              viewBox="0 0 80 44"
              fill="none"
              className="h-11 w-16 shrink-0 rounded-lg bg-white ring-1 ring-black/5"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="72" height="36" rx="3" fill="#FFFDF7" />
              {selectedStyle.id === "grid" ? (
                <g stroke="#DCE7F0">
                  <path d="M10 12h60M10 20h60M10 28h60M10 36h60" />
                  <path d="M20 4v36M32 4v36M44 4v36M56 4v36M68 4v36" />
                </g>
              ) : (
                <g stroke="#BFD1E4">
                  <path d="M8 14h64M8 22h64M8 30h64M8 38h64" />
                </g>
              )}
            </svg>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#557D2E]">
                Selected ruling
              </p>
              <p className="truncate text-sm font-medium text-[#1C1C1E]">{selectedStyle.name}</p>
            </div>
          </div>
        </section>

        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
          {done && (
            <span className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#F3FAEB] px-4 text-sm font-medium text-[#557D2E]">
              <CheckIcon /> Saved
            </span>
          )}
          <button
            onClick={save}
            className="h-12 w-full rounded-full bg-[#F28C38] px-6 text-base font-semibold text-white shadow-sm transition hover:bg-[#E07A26] active:scale-[0.98] sm:w-auto"
          >
            Save Settings
          </button>
        </div>
        <footer className="border-t border-black/8 pt-4 text-center text-xs text-[#5C6066] sm:text-left">
          Built by GMI Tech
        </footer>
      </main>
    </div>
  );
}

function TextRow({
  icon,
  label,
  value,
  onChange,
}: {
  icon: "school" | "user" | "department";
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex min-h-20 items-center gap-3 px-4 py-3 border-b border-black/8 last:border-b-0">
      <SectionIcon type={icon} />
      <span className="min-w-0 flex-1">
        <span className="mb-1 block text-xs font-medium text-[#5C6066]">{label}</span>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 w-full bg-transparent text-base font-medium text-[#1C1C1E] outline-none"
        />
      </span>
    </label>
  );
}

function SelectRow({
  icon,
  label,
  value,
  options,
  labels,
  onChange,
}: {
  icon: "class" | "book" | "lines";
  label: string;
  value: string;
  options: string[];
  labels?: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="relative flex min-h-20 items-center gap-3 px-4 py-3 border-b border-black/8 last:border-b-0">
      <SectionIcon type={icon} />
      <span className="min-w-0 flex-1">
        <span className="mb-1 block text-xs font-medium text-[#5C6066]">{label}</span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 w-full appearance-none bg-transparent pr-8 text-base font-medium text-[#1C1C1E] outline-none"
        >
          {options.map((o, i) => (
            <option key={o} value={o}>
              {labels?.[i] ?? o}
            </option>
          ))}
        </select>
      </span>
      <ChevronIcon />
    </label>
  );
}
