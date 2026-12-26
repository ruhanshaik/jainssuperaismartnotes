import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { DEFAULT_SETTINGS, loadNotes, loadSettings, newNote, upsertNote, type Note } from "@/lib/notebook";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JIS Smart Notes — Digital Notebook for Teachers" },
      { name: "description", content: "Smart digital notebook and teaching board for Jains International School." },
      { property: "og:title", content: "JIS Smart Notes — Digital Notebook for Teachers" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const QUICK = [
  { label: "English 4-Line", styleId: "english4", subject: "English" },
  { label: "Kannada 2-Line", styleId: "kannada2", subject: "Kannada" },
  { label: "Hindi 4-Line", styleId: "hindi4", subject: "Hindi" },
  { label: "Kannada Single Ruled", styleId: "kannada-single", subject: "Kannada" },
  { label: "Hindi Single Ruled", styleId: "hindi-single", subject: "Hindi" },
  { label: "Maths Grid", styleId: "grid", subject: "Mathematics" },
  { label: "Blank Page", styleId: "blank", subject: "Computer" },
];

function PlusIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-5" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>;
}

function RulingPreview({ styleId }: { styleId: string }) {
  return (
    <svg viewBox="0 0 96 72" fill="none" className="h-16 w-20 shrink-0 rounded-xl bg-white ring-1 ring-black/5" aria-hidden="true">
      {styleId === "grid" ? (
        <g stroke="#DCE7F0" strokeWidth="1">
          {Array.from({ length: 9 }).map((_, i) => <path key={`v${i}`} d={`M${i * 12 + 6} 6v60`} />)}
          {Array.from({ length: 7 }).map((_, i) => <path key={`h${i}`} d={`M6 ${i * 10 + 6}h84`} />)}
        </g>
      ) : styleId === "blank" ? (
        <rect x="6" y="6" width="84" height="60" rx="4" fill="#FFFDF7" />
      ) : (
        <g stroke="#BFD1E4" strokeWidth="1.25">
          {styleId === "english4" || styleId === "hindi4" ? (
            <><path d="M8 18h80" stroke="#E5484D" /><path d="M8 36h80" /><path d="M8 46h80" /><path d="M8 58h80" stroke="#E5484D" /></>
          ) : styleId.includes("kannada2") ? (
            <><path d="M8 22h80" /><path d="M8 50h80" /></>
          ) : <path d="M8 58h80" />}
        </g>
      )}
    </svg>
  );
}

function Home() {
  const navigate = useNavigate();
  const [notes, setNotes] = useState<Note[]>([]);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [greet, setGreet] = useState("Welcome");

  useEffect(() => {
    setNotes(loadNotes().slice(0, 4));
    setSettings(loadSettings());
    const hour = new Date().getHours();
    setGreet(hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening");
  }, []);

  const quickStart = (styleId: string, subject: string) => {
    const n = newNote({ styleId, subject, title: `${subject} Notes` });
    upsertNote(n);
    navigate({ to: "/editor/$id", params: { id: n.id } });
  };

  const grammar = (lang: "hi" | "kn") => {
    const n = newNote({
      title: lang === "hi" ? "हिन्दी — मूल व्याकरण" : "ಕನ್ನಡ — ಮೂಲ ವ್ಯಾಕರಣ",
      subject: lang === "hi" ? "Hindi" : "Kannada",
      styleId: lang === "hi" ? "hindi-single" : "kannada-single",
    });
    n.pages = [{ html: lang === "hi"
      ? "<div>संज्ञा: किसी व्यक्ति, स्थान या वस्तु का नाम।</div><div>उदाहरण: राम, विद्यालय, पुस्तक।</div><div>सर्वनाम: संज्ञा के स्थान पर प्रयुक्त शब्द।</div><div>उदाहरण: मैं, तुम, वह।</div><div>क्रिया: काम या अवस्था बताने वाला शब्द।</div><div>उदाहरण: पढ़ना, लिखना, होना।</div>"
      : "<div>ನಾಮಪದ: ವ್ಯಕ್ತಿ, ಸ್ಥಳ ಅಥವಾ ವಸ್ತುವಿನ ಹೆಸರು.</div><div>ಉದಾಹರಣೆ: ರಾಮ, ಶಾಲೆ, ಪುಸ್ತಕ.</div><div>ಸರ್ವನಾಮ: ನಾಮಪದದ ಬದಲಿಗೆ ಬಳಸುವ ಪದ.</div><div>ಉದಾಹರಣೆ: ನಾನು, ನೀನು, ಅವನು.</div><div>ಕ್ರಿಯಾಪದ: ಕೆಲಸವನ್ನು ಸೂಚಿಸುವ ಪದ.</div>" }];
    upsertNote(n);
    navigate({ to: "/editor/$id", params: { id: n.id } });
  };

  return (
    <div className="min-h-screen bg-[#F4F5F2]">
      <header className="sticky top-0 z-40 border-b border-black/8 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <img src="/logo.png" alt="Jains International School" className="h-12 w-12 shrink-0 rounded-xl object-contain sm:h-14 sm:w-14" />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C6066] sm:text-xs">{settings?.school ?? "Jains International School"}</p>
              <h1 className="text-lg font-bold text-[#1C1C1E] sm:text-xl">JIS Smart Notes</h1>
            </div>
          </div>
          <nav className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto">
            <Link to="/mathematics" className="inline-flex h-10 items-center justify-center rounded-full px-3 text-sm font-medium text-[#2176AA] transition hover:bg-[#EAF5FC] sm:px-4">Mathematics</Link>
            <Link to="/notes" className="inline-flex h-10 items-center justify-center rounded-full px-3 text-sm font-medium text-[#2176AA] transition hover:bg-[#EAF5FC] sm:px-4">My Notes</Link>
            <Link to="/settings" className="inline-flex h-10 items-center justify-center rounded-full px-3 text-sm font-medium text-[#2176AA] transition hover:bg-[#EAF5FC] sm:px-4">Settings</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#5C6066]">{greet}, Teacher</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#1C1C1E]">What will you teach today?</h2>
          </div>
          <Link to="/new" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F28C38] px-5 text-base font-semibold text-white shadow-sm transition hover:bg-[#E07A26] active:scale-[0.98] sm:w-auto">
            <PlusIcon /> Start Writing
          </Link>
        </div>

        <section className="mt-10">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C6066]">Quick start</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {QUICK.map((q, index) => (
              <button key={q.label} onClick={() => quickStart(q.styleId, q.subject)}
                className={`group min-h-32 rounded-2xl border border-black/8 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#F28C38]/35 ${index === QUICK.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}>
                <div className="flex h-full items-center justify-between gap-4">
                  <div className="min-w-0">
                    <span className="block text-base font-semibold text-[#1C1C1E]">{q.label}</span>
                    <span className="mt-2 inline-flex rounded-full bg-[#FFF4EB] px-2.5 py-1 text-xs font-medium text-[#B85F1A]">{q.subject}</span>
                  </div>
                  <RulingPreview styleId={q.styleId} />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C6066]">Language grammar</h3>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" className="h-11 rounded-full border-[#8EC94E]/30 bg-[#F3FAEB] px-4 text-[#557D2E]" onClick={() => grammar("hi")}>हिन्दी व्याकरण</Button>
            <Button variant="outline" className="h-11 rounded-full border-[#8EC94E]/30 bg-[#F3FAEB] px-4 text-[#557D2E]" onClick={() => grammar("kn")}>ಕನ್ನಡ व्याकरण</Button>
          </div>
        </section>

        <section className="mt-10">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C6066]">Recent notes</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {notes.map((n) => (
              <Link key={n.id} to="/editor/$id" params={{ id: n.id }} className="rounded-2xl border border-black/8 bg-white p-4 shadow-sm transition hover:border-[#2B8AC4]/30">
                <span className="block font-semibold text-[#1C1C1E]">{n.title}</span>
                <span className="mt-2 flex flex-wrap gap-2 text-xs text-[#5C6066]">
                  <span className="rounded-full bg-[#EAF5FC] px-2.5 py-1">{n.className}</span>
                  <span className="rounded-full bg-[#FFF4EB] px-2.5 py-1">{n.subject}</span>
                  <span className="rounded-full bg-[#F3FAEB] px-2.5 py-1">{n.pages.length} {n.pages.length === 1 ? "page" : "pages"}</span>
                </span>
              </Link>
            ))}
            {notes.length === 0 && <p className="text-sm text-[#5C6066]">No notes yet. Start writing above.</p>}
          </div>
        </section>

        <footer className="mt-14 border-t border-black/8 pt-4 text-center text-xs text-[#5C6066] sm:text-left">Built by GMI Tech</footer>
      </main>
    </div>
  );
}
