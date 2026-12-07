"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, Eye, Heart, MapPin, Save, Sparkles } from "lucide-react";

type Project = {
  id: string;
  name: string;
  occasion: string;
  createdAt: string;
  designId: string;
  hosts?: string;
  headline?: string;
  date?: string;
  time?: string;
  venue?: string;
  address?: string;
  message?: string;
  accent?: string;
  style?: string;
};

const STORAGE_KEY = "eizora-invitation-projects";
const accents = [
  { name: "Burgundy", value: "#702f3b" },
  { name: "Forest", value: "#405b4b" },
  { name: "Midnight", value: "#293b54" },
  { name: "Terracotta", value: "#a65f45" },
  { name: "Plum", value: "#68465f" },
  { name: "Gold", value: "#9a773e" },
];

export default function InvitationEditor({ params }: { params: Promise<{ id: string }> }) {
  const [projectId, setProjectId] = useState("");
  const [project, setProject] = useState<Project | null>(null);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(true);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    let active = true;
    params.then(({ id }) => {
      if (!active) return;
      setProjectId(id);
      try {
        const projects = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]") as Project[];
        const found = projects.find((item) => item.id === id);
        if (found) {
          setProject({
            ...found,
            hosts: found.hosts ?? "Together with their families",
            headline: found.headline ?? found.name,
            date: found.date ?? "",
            time: found.time ?? "",
            venue: found.venue ?? "",
            address: found.address ?? "",
            message: found.message ?? "We would be delighted to have you with us as we celebrate this special day.",
            accent: found.accent ?? "#702f3b",
            style: found.style ?? "heritage",
          });
        }
      } catch {
        setProject(null);
      }
      setReady(true);
    });
    return () => { active = false; };
  }, [params]);

  const update = (field: keyof Project, value: string) => {
    setProject((current) => current ? { ...current, [field]: value } : current);
    setSaved(false);
  };

  const save = () => {
    if (!project) return;
    try {
      const projects = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]") as Project[];
      const next = projects.map((item) => item.id === projectId ? project : item);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  };

  const formattedDate = useMemo(() => {
    if (!project?.date) return "Date to be announced";
    return new Date(project.date + "T12:00:00").toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }, [project?.date]);

  if (!ready) return <main className="grid min-h-screen place-items-center bg-[#f5f0e7] text-sm text-[#82766b]">Preparing your invitation…</main>;
  if (!project) return <main className="grid min-h-screen place-items-center bg-[#f5f0e7] p-6 text-center"><div><p className="serif text-4xl text-[#302722]">This draft isn't here.</p><p className="mt-3 text-sm text-[#82766b]">It may have been created in another browser or cleared from this device.</p><a href="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#702f3b]"><ArrowLeft size={15}/> Back to the studio</a></div></main>;

  return (
    <main className="min-h-screen bg-[#eee6d9] text-[#302722]">
      <header className="sticky top-0 z-30 border-b border-[#ded3c4] bg-[#f5f0e7]/95 backdrop-blur">
        <div className="mx-auto flex h-[70px] max-w-[1600px] items-center justify-between px-4 md:px-8">
          <a href="/" className="flex items-center gap-3 text-[#302722] no-underline"><span className="serif text-xl">eizora</span><span className="h-5 w-px bg-[#cbbdac]"/><span className="text-[9px] uppercase tracking-[.2em] text-[#82766b]">Invitation Studio</span></a>
          <div className="hidden items-center gap-2 text-[10px] text-[#82766b] sm:flex">{saved ? <><Check size={13}/> All changes saved locally</> : "Unsaved changes"}</div>
          <div className="flex items-center gap-2"><button onClick={() => setPreviewMode((v) => !v)} className="inline-flex items-center gap-2 rounded-full border border-[#d8ccbd] px-3 py-2 text-[10px] font-semibold text-[#6d6259]"><Eye size={14}/>{previewMode ? "Edit details" : "Preview"}</button><button onClick={save} className="inline-flex items-center gap-2 rounded-full bg-[#702f3b] px-4 py-2.5 text-[10px] font-semibold text-white hover:bg-[#54232d]"><Save size={14}/> Save draft</button></div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-6 px-4 py-6 md:px-8 lg:grid-cols-[minmax(320px,430px)_1fr] lg:gap-10 lg:py-10">
        {!previewMode && <aside className="space-y-6">
          <div><a href="/" className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.15em] text-[#8a7c70] hover:text-[#702f3b]"><ArrowLeft size={13}/> All invitations</a><div className="eyebrow mt-7">The invitation editor</div><h1 className="serif mt-3 text-4xl leading-tight tracking-[-.04em]">Make it yours.</h1><p className="mt-2 text-[12px] leading-6 text-[#82766b]">Start with the details. Watch your invitation take shape as you edit.</p></div>

          <section className="border border-[#d8ccbd] bg-[#f5f0e7] p-5 md:p-6">
            <div className="mb-5 flex items-center justify-between"><h2 className="serif text-2xl">Words & details</h2><span className="text-[9px] uppercase tracking-[.15em] text-[#a18c75]">01 / Content</span></div>
            <label className="editor-label">Invitation heading<input className="editor-input" value={project.headline ?? ""} onChange={(e) => update("headline", e.target.value)}/></label>
            <label className="editor-label">Opening line<input className="editor-input" value={project.hosts ?? ""} onChange={(e) => update("hosts", e.target.value)}/></label>
            <label className="editor-label">Date<input type="date" className="editor-input" value={project.date ?? ""} onChange={(e) => update("date", e.target.value)}/></label>
            <label className="editor-label">Time<input type="time" className="editor-input" value={project.time ?? ""} onChange={(e) => update("time", e.target.value)}/></label>
            <label className="editor-label">Venue<input className="editor-input" placeholder="e.g. The Garden Marquee" value={project.venue ?? ""} onChange={(e) => update("venue", e.target.value)}/></label>
            <label className="editor-label">Address<input className="editor-input" placeholder="Full venue address" value={project.address ?? ""} onChange={(e) => update("address", e.target.value)}/></label>
            <label className="editor-label">A personal note<textarea rows={3} className="editor-input resize-y" value={project.message ?? ""} onChange={(e) => update("message", e.target.value)}/></label>
          </section>

          <section className="border border-[#d8ccbd] bg-[#f5f0e7] p-5 md:p-6">
            <div className="mb-5 flex items-center justify-between"><h2 className="serif text-2xl">The atmosphere</h2><span className="text-[9px] uppercase tracking-[.15em] text-[#a18c75]">02 / Style</span></div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.14em] text-[#786d63]">Accent color</p>
            <div className="flex flex-wrap gap-3">{accents.map((accent) => <button key={accent.value} title={accent.name} aria-label={accent.name} onClick={() => update("accent", accent.value)} className="h-9 w-9 rounded-full border-2 ring-offset-2" style={{ backgroundColor: accent.value, borderColor: project.accent === accent.value ? "#302722" : "#f5f0e7", outline: project.accent === accent.value ? "1px solid #302722" : "none" }}/>)}</div>
            <p className="mb-3 mt-6 text-[10px] font-semibold uppercase tracking-[.14em] text-[#786d63]">Invitation character</p>
            <div className="grid grid-cols-2 gap-2">{[{id:"heritage",label:"Heritage"},{id:"minimal",label:"Minimal"},{id:"cinematic",label:"Cinematic"},{id:"botanical",label:"Botanical"}].map((style) => <button key={style.id} onClick={() => update("style", style.id)} className={`border px-3 py-3 text-left text-[10px] transition ${project.style === style.id ? "border-[#702f3b] bg-[#f0e4dc] text-[#702f3b]" : "border-[#ded3c4] text-[#82766b] hover:border-[#b18a54]"}`}>{style.label}</button>)}</div>
          </section>
          <button onClick={save} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#702f3b] px-5 py-4 text-[11px] font-semibold text-white hover:bg-[#54232d]"><Save size={15}/> Save your changes</button>
          <p className="text-center text-[10px] leading-5 text-[#9a8c7e]">Drafts are stored in this browser on this device. Cloud sync and publishing will come in a later milestone.</p>
        </aside>}

        <section className="min-w-0">
          <div className="mb-4 flex items-center justify-between"><div><div className="eyebrow">Live invitation preview</div><p className="mt-1 text-[11px] text-[#82766b]">A first look at your celebration.</p></div><span className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[.14em] text-[#9a8c7e]"><Sparkles size={12}/> {project.style}</span></div>
          <div className="mx-auto max-w-[720px] border border-[#d8ccbd] bg-[#dcd1c2] p-3 shadow-[0_25px_70px_rgba(55,36,25,.12)] sm:p-6">
            <div className="relative min-h-[760px] overflow-hidden border border-[#c7b69f] bg-[#faf6ee] px-7 py-16 text-center sm:px-14 sm:py-20" style={{ color: "#302722" }}>
              <div className="pointer-events-none absolute inset-4 border" style={{ borderColor: project.accent + "55" }}/>
              <div className="relative mx-auto flex max-w-[480px] flex-col items-center">
                <div className="mb-8 text-2xl" style={{ color: project.accent }}>✳</div>
                <p className="text-[9px] uppercase tracking-[.28em]" style={{ color: project.accent }}>{project.hosts}</p>
                <p className="serif mt-12 text-5xl leading-[1.1] tracking-[-.04em] sm:text-6xl">{project.headline}</p>
                <div className="my-8 h-px w-16" style={{ backgroundColor: project.accent }}/>
                <p className="max-w-[340px] text-[12px] leading-7 text-[#786d63]">{project.message}</p>
                <p className="serif mt-12 text-2xl italic" style={{ color: project.accent }}>Request the pleasure of your company</p>
                <p className="mt-10 text-[10px] uppercase tracking-[.18em]">{formattedDate}</p>
                {project.time && <p className="mt-2 text-[10px] uppercase tracking-[.18em]">{project.time}</p>}
                {(project.venue || project.address) && <div className="mt-10 border-t border-[#ded3c4] pt-6"><p className="serif text-2xl">{project.venue}</p>{project.address && <p className="mt-2 flex items-center justify-center gap-1.5 text-[10px] leading-5 text-[#82766b]"><MapPin size={12}/>{project.address}</p>}</div>}
                <div className="mt-16 text-[9px] uppercase tracking-[.25em]" style={{ color: project.accent }}>With love · {project.occasion}</div>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-5 flex max-w-[720px] items-center justify-between text-[9px] uppercase tracking-[.13em] text-[#9a8c7e]"><span>Portrait invitation · Preview</span><span className="inline-flex items-center gap-1"><Heart size={11}/> Made with feeling</span></div>
        </section>
      </div>
    </main>
  );
}
