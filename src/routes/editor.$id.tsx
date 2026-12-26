import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { PaperPage, type DrawTool } from "@/components/notebook/PaperPage";
import { Toolbar } from "@/components/notebook/Toolbar";
import { DEFAULT_SETTINGS, getNote, loadSettings, upsertNote, type Note } from "@/lib/notebook";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/editor/$id")({
  head: () => ({
    meta: [
      { title: "Notebook Editor — JIS Smart Notes" },
      { name: "description", content: "Write on real ruled notebook pages and export them as PDF." },
      { property: "og:title", content: "Notebook Editor — JIS Smart Notes" },
      { property: "og:description", content: "Type, draw, highlight and export school notebook pages." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Editor,
});

function Editor() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  const [note, setNote] = useState<Note | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(0.9);
  const [tool, setTool] = useState<DrawTool>("text");
  const [penColor, setPenColor] = useState("#c0392b");
  const [penSize, setPenSize] = useState(3);
  const [saved, setSaved] = useState(true);
  const [teach, setTeach] = useState(false);
  const [phonetic, setPhonetic] = useState(true);
  const editorRef = useRef<HTMLDivElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef<Note | null>(null);

  useEffect(() => {
    const n = getNote(id);
    setSettings(loadSettings());
    if (!n) navigate({ to: "/notes" });
    else { latest.current = n; setNote(n); }
  }, [id, navigate]);

  const persist = useCallback((next: Note) => {
    latest.current = next;
    setSaved(false);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      upsertNote({ ...next, updatedAt: Date.now() });
      setSaved(true);
    }, 600);
  }, []);

  useEffect(() => {
    const flush = () => { if (timer.current) clearTimeout(timer.current); if (latest.current) upsertNote({ ...latest.current, updatedAt: Date.now() }); };
    window.addEventListener("pagehide", flush);
    window.addEventListener("beforeprint", flush);
    return () => { flush(); window.removeEventListener("pagehide", flush); window.removeEventListener("beforeprint", flush); };
  }, []);

  const exportNotes = async () => {
    if (latest.current) upsertNote({ ...latest.current, updatedAt: Date.now() });
    await document.fonts.ready;
    const images = Array.from(document.querySelectorAll<HTMLImageElement>(".jis-print-only img"));
    await Promise.all(images.map((img) => img.decode().catch(() => undefined)));
    setSaved(true);
    window.print();
  };

  const update = useCallback(
    (patch: Partial<Note>) => {
      setNote((prev) => {
        if (!prev) return prev;
        const next = { ...prev, ...patch };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const updatePage = useCallback(
    (patch: Partial<Note["pages"][number]>) => {
      setNote((prev) => {
        if (!prev) return prev;
        const pages = prev.pages.map((p, i) => (i === pageIndex ? { ...p, ...patch } : p));
        const next = { ...prev, pages };
        persist(next);
        return next;
      });
    },
    [pageIndex, persist],
  );

  // Ctrl+S saves immediately
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (note) {
          upsertNote({ ...note, updatedAt: Date.now() });
          setSaved(true);
        }
      }
      if (e.key === "Escape") setTeach(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [note]);

  if (!note) return <div className="p-8 text-muted-foreground">Loading notebook…</div>;

  const page = note.pages[pageIndex] ?? note.pages[0];
  if (!page) return <div className="p-8">This notebook has no pages.</div>;

  const addPage = () => {
    const pages = [...note.pages, { html: "" }];
    update({ pages });
    setPageIndex(pages.length - 1);
  };
  const duplicatePage = () => {
    const pages = [...note.pages];
    pages.splice(pageIndex + 1, 0, { ...page });
    update({ pages });
    setPageIndex(pageIndex + 1);
  };
  const deletePage = () => {
    if (note.pages.length === 1) return;
    const pages = note.pages.filter((_, i) => i !== pageIndex);
    update({ pages });
    setPageIndex(Math.max(0, pageIndex - 1));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5F2]">
      {!teach && (
        <>
          <div className="jis-toolbar sticky top-0 z-40 flex flex-wrap items-center gap-2 border-b border-black/8 bg-white/85 px-3 py-2 backdrop-blur-xl sm:px-4">
            <Link to="/" className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm font-medium text-[#1C1C1E] shadow-sm transition hover:bg-[#F4F5F2] active:scale-[0.98]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="m15 18-6-6 6-6" /></svg>
              Home
            </Link>
            {note.subject === "Mathematics" && <Link to="/mathematics" className="inline-flex h-10 items-center rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm text-[#1C1C1E] shadow-sm transition hover:bg-[#F4F5F2] active:scale-[0.98]">Mathematics</Link>}
            <input
              value={note.title}
              onChange={(e) => update({ title: e.target.value })}
              className="h-10 min-w-40 flex-1 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-base font-medium text-[#1C1C1E] outline-none"
              aria-label="Note title"
            />
            <span className="rounded-full bg-[#EAF5FC] px-3 py-1.5 text-sm font-medium text-[#2176AA]">
              {note.className} · {note.subject}
            </span>
          </div>
          <Toolbar
            note={note}
            tool={tool}
            penColor={penColor}
            penSize={penSize}
            zoom={zoom}
            saved={saved}
            onNote={update}
            onTool={setTool}
            onPenColor={setPenColor}
            onPenSize={setPenSize}
            onZoom={setZoom}
            phonetic={phonetic}
            onPhonetic={setPhonetic}
            onTeach={() => setTeach(true)}
            onExport={() => void exportNotes()}
            focusEditor={() => editorRef.current?.focus()}
          />
        </>
      )}

      <div className="jis-print-area flex-1 overflow-auto py-6">
        <PaperPage
          note={note}
          page={page}
          pageNumber={pageIndex + 1}
          totalPages={note.pages.length}
          school={settings?.school ?? "Jains International School"}
          teacher={settings?.teacher ?? "JIS Teacher"}
          zoom={teach ? Math.min(zoom * 1.15, 1.6) : zoom}
          tool={tool}
          penColor={penColor}
          penSize={penSize}
          editorRef={editorRef}
          phonetic={phonetic}
          onChangeHtml={(html) => updatePage({ html })}
          onChangeDrawing={(drawing) => updatePage({ drawing })}
          onHeaderChange={(patch) => update({ header: { ...note.header, ...patch } })}
        />
        {note.pages.map((p, i) => <PaperPage key={`${note.id}-print-${i}`} note={note} page={p} pageNumber={i + 1} totalPages={note.pages.length} school={settings.school} teacher={settings.teacher} zoom={1} tool="text" penColor={penColor} penSize={penSize} editable={false} printOnly onChangeHtml={() => undefined} onChangeDrawing={() => undefined} />)}
      </div>

      <div className="jis-toolbar sticky bottom-2 z-30 mx-2 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-black/8 bg-white/85 px-3 py-2 shadow-lg backdrop-blur-xl sm:mx-4">
        <Button variant="outline" className="h-10 rounded-xl border-[rgba(28,28,30,0.12)] bg-white px-3 text-[#1C1C1E] active:scale-[0.98]" disabled={pageIndex === 0} onClick={() => setPageIndex(Math.max(0, pageIndex - 1))}>
          ← Previous
        </Button>
        <span className="px-2 text-sm font-medium tabular-nums text-[#5C6066]">
          Page {pageIndex + 1} / {note.pages.length}
        </span>
        <Button variant="outline" disabled={pageIndex >= note.pages.length - 1}
          className="h-10 rounded-xl border-[rgba(28,28,30,0.12)] bg-white px-3 text-[#1C1C1E] active:scale-[0.98]"
          onClick={() => setPageIndex(Math.min(note.pages.length - 1, pageIndex + 1))}
        >
          Next →
        </Button>
        {!teach ? (
          <>
            <button className="h-10 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm font-medium text-[#1C1C1E] shadow-sm transition hover:bg-[#F4F5F2] active:scale-[0.98]" onClick={addPage}>+ Add Page</button>
            <button className="h-10 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm font-medium text-[#1C1C1E] shadow-sm transition hover:bg-[#F4F5F2] active:scale-[0.98]" onClick={duplicatePage}>Duplicate</button>
            <button className="h-10 rounded-xl border border-[#E5484D]/35 bg-[#FFF0F0] px-3 text-sm font-medium text-[#E5484D] shadow-sm transition hover:bg-[#FFE5E5] active:scale-[0.98]" onClick={deletePage}>Delete Page</button>
            <button
              className="h-10 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm font-medium text-[#1C1C1E] shadow-sm transition hover:bg-[#F4F5F2] active:scale-[0.98]"
              onClick={() => document.documentElement.requestFullscreen?.()}
            >
              Fullscreen
            </button>
            <Button className="h-10 rounded-xl border border-[#F28C38] bg-[#F28C38] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E07A26] active:scale-[0.98]" onClick={() => void exportNotes()}>Export PDF / Print</Button>
          </>
        ) : (
          <button className="h-10 rounded-xl border border-[#2B8AC4] bg-[#EAF5FC] px-4 text-sm font-semibold text-[#2176AA] shadow-sm transition hover:bg-[#DDEFFB] active:scale-[0.98]" onClick={() => setTeach(false)}>Exit Teach Mode</button>
        )}
      </div>
    </div>
  );
}
