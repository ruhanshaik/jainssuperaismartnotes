import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { deleteNote, loadNotes, saveNotes, uid, type Note } from "@/lib/notebook";

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "My Notes — JIS Smart Notes" },
      { name: "description", content: "All saved notebook notes by class, subject and date." },
    ],
  }),
  component: Notes,
});

function ArrowLeftIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>;
}
function PlusIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-4" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>;
}
function SearchIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-5" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></svg>;
}
function CloseIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-4" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg>;
}
function SortIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><path d="M3 7h12M3 12h9M3 17h6M19 6v12m0 0-3-3m3 3 3-3" /></svg>;
}
function MoreIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true"><circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" /></svg>;
}
function SubjectIcon({ subject }: { subject: string }) {
  if (subject === "Computer") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>;
  if (subject === "Hindi" || subject === "Kannada") return <span className="text-sm font-bold" aria-hidden="true">Aa</span>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V5H6.5A2.5 2.5 0 0 0 4 7.5z" /><path d="M4 7.5V20" /></svg>;
}
function PageIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-4" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2" /><path d="M9 7h6M9 11h6M9 15h4" /></svg>;
}
function CalendarIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>;
}
function OpenIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><path d="M14 3h7v7M10 14 21 3M21 14v7H3V3h7" /></svg>;
}
function RenameIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><path d="m4 20 4-1 11-11-3-3L5 16zM14 7l3 3" /></svg>;
}
function DuplicateIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>;
}
function DeleteIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5" /></svg>;
}

function Notes() {
  const navigate = useNavigate();
  const [notes, setNotes] = useState<Note[]>([]);
  const [q, setQ] = useState("");
  const [cls, setCls] = useState("");
  const [sub, setSub] = useState("");
  const [sort, setSort] = useState("recent");

  useEffect(() => setNotes(loadNotes()), []);
  const refresh = () => setNotes(loadNotes());

  const filtered = useMemo(() => {
    const result = notes.filter((n) =>
      (!q || n.title.toLowerCase().includes(q.toLowerCase())) &&
      (!cls || n.className === cls) &&
      (!sub || n.subject === sub),
    );
    if (sort === "az") return [...result].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "subject") return [...result].sort((a, b) => a.subject.localeCompare(b.subject));
    return [...result].sort((a, b) => b.updatedAt - a.updatedAt);
  }, [notes, q, cls, sub, sort]);

  const classes = [...new Set(notes.map((n) => n.className))];
  const subjects = [...new Set(notes.map((n) => n.subject))];

  return (
    <div className="min-h-screen bg-[#F4F5F2]">
      <header className="sticky top-0 z-40 border-b border-black/8 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <Link to="/" className="inline-flex h-10 items-center gap-1 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm font-medium text-[#1C1C1E] shadow-sm transition hover:bg-[#F4F5F2] active:scale-[0.98]">
            <ArrowLeftIcon /><span className="hidden sm:inline">Home</span>
          </Link>
          <h1 className="text-base font-bold text-[#1C1C1E] sm:text-lg">My Notes</h1>
          <div className="flex items-center gap-2">
            <label className="relative hidden sm:block">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"><SortIcon /></span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort notes"
                className="h-10 appearance-none rounded-full border border-black/8 bg-white pl-9 pr-8 text-sm font-medium text-[#1C1C1E] outline-none">
                <option value="recent">Recent</option><option value="az">A-Z</option><option value="subject">Subject</option>
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="pointer-events-none absolute right-2.5 top-3 size-4 text-[#5C6066]"><path d="m7 10 5 5 5-5" /></svg>
            </label>
            <Link to="/new" className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#F28C38] px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E07A26] active:scale-[0.98] sm:px-4">
              <PlusIcon /><span>New Note</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="rounded-2xl border border-black/8 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2">
            <SearchIcon />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notes..." className="h-10 min-w-0 flex-1 bg-transparent text-sm text-[#1C1C1E] outline-none placeholder:text-[#7A7F84]" />
            {q && <button onClick={() => setQ("")} className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F4F5F2] text-[#5C6066]" aria-label="Clear search"><CloseIcon /></button>}
          </div>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {["", ...classes].map((c) => (
            <button key={c || "all"} onClick={() => setCls(c)} className={`h-9 shrink-0 rounded-full px-3 text-sm font-medium ${cls === c ? "bg-[#EAF5FC] text-[#2176AA]" : "border border-black/8 bg-white text-[#5C6066]"}`}>{c || "All classes"}</button>
          ))}
          {["", ...subjects].map((s) => (
            <button key={s || "all-subject"} onClick={() => setSub(s)} className={`h-9 shrink-0 rounded-full px-3 text-sm font-medium ${sub === s ? "bg-[#FFF4EB] text-[#B85F1A]" : "border border-black/8 bg-white text-[#5C6066]"}`}>{s || "All subjects"}</button>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-[#5C6066]">{filtered.length} {filtered.length === 1 ? "note" : "notes"}</p>
          <label className="sm:hidden">
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 rounded-full border border-black/8 bg-white px-3 text-sm text-[#1C1C1E]">
              <option value="recent">Recent</option><option value="az">A-Z</option><option value="subject">Subject</option>
            </select>
          </label>
        </div>

        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((n) => (
            <article key={n.id} className="relative rounded-2xl border border-black/8 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#EAF5FC] text-[#2176AA]"><SubjectIcon subject={n.subject} /></div>
                  <div className="min-w-0">
                    <h2 className="truncate font-semibold text-[#1C1C1E]">{n.title}</h2>
                    <p className="mt-1 text-xs text-[#5C6066]">{n.language === "hi" ? "हिन्दी" : n.language === "kn" ? "ಕನ್ನಡ" : "English"}</p>
                  </div>
                </div>
                <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-[rgba(28,28,30,0.12)] bg-white text-[#5C6066]" aria-hidden="true"><MoreIcon /></div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#EAF5FC] px-2.5 py-1 text-xs font-medium text-[#2176AA]">{n.className}</span>
                <span className="rounded-full bg-[#FFF4EB] px-2.5 py-1 text-xs font-medium text-[#B85F1A]">{n.subject}</span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#5C6066]">
                <span className="inline-flex items-center gap-1.5"><PageIcon />{n.pages.length} {n.pages.length === 1 ? "page" : "pages"}</span>
                <span className="inline-flex items-center gap-1.5"><CalendarIcon />{new Date(n.updatedAt).toLocaleDateString()}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-black/8 pt-3">
                <button onClick={() => navigate({ to: "/editor/$id", params: { id: n.id } })} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#F28C38] bg-[#F28C38] px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E07A26] active:scale-[0.98]"><OpenIcon />Open</button>
                <button onClick={() => { const t = prompt("New title", n.title); if (t) { saveNotes(loadNotes().map((x) => x.id === n.id ? { ...x, title: t } : x)); refresh(); } }} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm font-medium text-[#1C1C1E] transition hover:bg-[#F4F5F2] active:scale-[0.98]"><RenameIcon />Rename</button>
                <button onClick={() => { saveNotes([{ ...n, id: uid(), title: `${n.title} (copy)`, updatedAt: Date.now() }, ...loadNotes()]); refresh(); }} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm font-medium text-[#1C1C1E] transition hover:bg-[#F4F5F2] active:scale-[0.98]"><DuplicateIcon />Duplicate</button>
                <button onClick={() => { if (confirm(`Delete "${n.title}"?`)) { deleteNote(n.id); refresh(); } }} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E5484D]/35 bg-[#FFF0F0] px-3 text-sm font-medium text-[#E5484D] transition hover:bg-[#FFE5E5] active:scale-[0.98]"><DeleteIcon />Delete</button>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <div className="col-span-full rounded-2xl border border-dashed border-black/10 bg-white py-12 text-center text-sm text-[#5C6066]">No notes found.</div>}
          {filtered.length > 0 && filtered.length % 3 === 2 && (
            <Link to="/new" className="hidden min-h-56 items-center justify-center rounded-2xl border border-dashed border-[#F28C38]/35 bg-[#FFF4EB] text-sm font-semibold text-[#B85F1A] lg:flex">+ New Note</Link>
          )}
        </div>
        <footer className="mt-10 border-t border-black/8 pt-4 text-center text-xs text-[#5C6066] sm:text-left">Built by GMI Tech</footer>
      </main>
    </div>
  );
}
