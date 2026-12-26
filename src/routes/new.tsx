import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CLASSES, PAPER_STYLES, SUBJECTS, loadSettings, newNote, paperBackground, upsertNote } from "@/lib/notebook";

export const Route = createFileRoute("/new")({
  head: () => ({
    meta: [
      { title: "New Note — JIS Smart Notes" },
      { name: "description", content: "Pick a class, subject and notebook style, then start writing." },
    ],
  }),
  component: NewNote,
});

function ArrowLeftIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>;
}
function CheckIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>;
}
function PlusIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-5" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>;
}
function SubjectIcon({ subject }: { subject: string }) {
  if (subject === "English") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V5H6.5A2.5 2.5 0 0 0 4 7.5z" /><path d="M4 7.5V20" /></svg>;
  if (subject === "Kannada" || subject === "Hindi") return <span className="text-sm font-bold" aria-hidden="true">Aa</span>;
  if (subject === "Mathematics") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 9v12M15 9v12M3 15h18" /></svg>;
  if (subject === "Science") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8" /></svg>;
  if (subject === "EVS") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><path d="M20 4C10 4 5 9 5 15c0 3 2 5 5 5 6 0 10-7 10-16z" /><path d="M5 20c3-6 7-9 12-12" /></svg>;
  if (subject === "Computer") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>;
  if (subject === "Social Science") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>;
  if (subject === "GK") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><path d="M9 18h6M10 22h4M8 14a7 7 0 1 1 8 0c-1 1-2 2-2 4h-4c0-2-1-3-2-4z" /></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-5" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /><circle cx="8" cy="7" r="1" fill="currentColor" /><circle cx="16" cy="12" r="1" fill="currentColor" /></svg>;
}

function NewNote() {
  const navigate = useNavigate();
  const settings = typeof window !== "undefined" ? loadSettings() : null;
  const [step, setStep] = useState(0);
  const [className, setClassName] = useState(settings?.defaultClass ?? "Grade 1");
  const [subject, setSubject] = useState(settings?.defaultSubject ?? "English");

  const finish = (styleId: string) => {
    const n = newNote({ className, subject, styleId, title: `${subject} — ${className}` });
    upsertNote(n);
    navigate({ to: "/editor/$id", params: { id: n.id } });
  };

  return (
    <div className="min-h-screen bg-[#F4F5F2]">
      <header className="sticky top-0 z-40 border-b border-black/8 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto max-w-5xl px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-3 text-sm font-medium text-[#1C1C1E] shadow-sm transition hover:bg-[#F4F5F2] active:scale-[0.98]">
              <ArrowLeftIcon /><span className="hidden sm:inline">Home</span>
            </Link>
            <img src="/logo.png" alt="Jains International School" className="h-11 w-11 rounded-xl object-contain" />
            <span className="min-w-32 text-right text-xs font-medium text-[#5C6066] sm:min-w-44 sm:text-sm">Step {step + 1} of 3 · {className} · {subject}</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5" aria-label={`Step ${step + 1} of 3`}>
            {[0, 1, 2].map((segment) => <span key={segment} className={`h-1 rounded-full ${segment <= step ? "bg-[#2B8AC4]" : "bg-black/8"}`} />)}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
        {step === 0 && (
          <Section title="Select Class">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {CLASSES.map((c) => (
                <Choice key={c} label={c} active={className === c} icon="check" onClick={() => { setClassName(c); setStep(1); }}>
                  <span className="tabular-nums">{c}</span>
                </Choice>
              ))}
              <Choice label="Custom Class" icon="plus" custom onClick={() => { const v = prompt("Class name?"); if (v) { setClassName(v); setStep(1); } }} />
            </div>
          </Section>
        )}

        {step === 1 && (
          <Section title="Select Subject">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {SUBJECTS.map((s) => (
                <Choice key={s} label={s} active={subject === s} icon="subject" onClick={() => { setSubject(s); setStep(2); }}>
                  <SubjectIcon subject={s} />
                  <span>{s}</span>
                </Choice>
              ))}
              <Choice label="Other" icon="plus" custom onClick={() => { const v = prompt("Subject name?"); if (v) { setSubject(v); setStep(2); } }} />
            </div>
          </Section>
        )}

        {step === 2 && (
          <Section title="Select Notebook Style">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {PAPER_STYLES.map((s) => (
                <button key={s.id} onClick={() => finish(s.id)}
                  className="overflow-hidden rounded-2xl border border-[rgba(28,28,30,0.10)] bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#2B8AC4]/40 active:scale-[0.98]">
                  <div className="h-28 border-b border-black/8 p-2">
                    <div className="h-full rounded-xl ring-1 ring-black/5" style={{ backgroundColor: "#fffdf7", ...paperBackground(s, 0.55) }} />
                  </div>
                  <div className="p-3">
                    <span className={`block font-semibold ${s.lang === "hi" ? "font-[family-name:Noto_Sans_Devanagari]" : s.lang === "kn" ? "font-[family-name:Noto_Sans_Kannada]" : ""}`}>{s.name}</span>
                    <span className="mt-1 block text-sm leading-5 text-[#5C6066]">{s.description}</span>
                  </div>
                </button>
              ))}
            </div>
          </Section>
        )}

        {step > 0 && (
          <div className="mt-6 flex items-center border-t border-black/8 pt-4">
            <button onClick={() => setStep(step - 1)} className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[rgba(28,28,30,0.12)] bg-white px-4 text-sm font-medium text-[#1C1C1E] shadow-sm transition hover:bg-[#F4F5F2] active:scale-[0.98]">
              <ArrowLeftIcon /> Back
            </button>
          </div>
        )}
        <footer className="mt-10 border-t border-black/8 pt-4 text-center text-xs text-[#5C6066] sm:text-left">Built by GMI Tech</footer>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-black/8 bg-white/60 p-3 shadow-sm sm:p-5">
      <h1 className="mb-4 text-lg font-bold text-[#1C1C1E]">{title}</h1>
      {children}
    </section>
  );
}

function Choice({ label, onClick, children, active, icon, custom }: { label: string; onClick: () => void; children?: React.ReactNode; active?: boolean; icon?: "check" | "plus" | "subject"; custom?: boolean }) {
  return (
    <button onClick={onClick}
      className={`flex h-16 items-center justify-center gap-2 rounded-2xl border px-3 text-sm font-semibold transition hover:-translate-y-0.5 active:scale-[0.98] ${
        active ? "border-[#2B8AC4] bg-[#EAF5FC] text-[#2176AA]"
          : custom ? "border-dashed border-[#F28C38]/45 bg-[#FFF4EB] text-[#B85F1A]"
          : "border-[rgba(28,28,30,0.10)] bg-white text-[#1C1C1E] shadow-sm"
      }`}>
      {icon === "check" ? <>{children ?? label}{active && <CheckIcon />}</> : null}
      {icon === "subject" ? <>{children}{active && <CheckIcon />}</> : null}
      {icon === "plus" ? <><PlusIcon /><span>{label}</span></> : null}
    </button>
  );
}
