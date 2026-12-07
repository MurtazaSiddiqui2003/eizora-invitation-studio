"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowRight, Check, ChevronDown, Flower2, Heart, Menu, Plus, Search, Sparkles, X } from "lucide-react";

type Design = { id:string; title:string; family:string; occasion:string; description:string; image:string; tone:string; };
type InvitationProject = { id:string; name:string; occasion:string; createdAt:string; designId:string; };

const designs: Design[] = [
  {id:"noor",title:"Noor-e-Nikah",family:"Heritage",occasion:"Nikah",description:"A graceful tribute to tradition, ornament and light.",image:"https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1100&q=85",tone:"Ivory · antique gold"},
  {id:"the-vow",title:"The Vow",family:"Minimal",occasion:"Wedding",description:"Quietly confident typography with room to breathe.",image:"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85",tone:"Warm white · charcoal"},
  {id:"afterglow",title:"Afterglow",family:"Cinematic",occasion:"Reception",description:"A dramatic first impression for an unforgettable evening.",image:"https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1100&q=85",tone:"Oxblood · champagne"},
  {id:"wildflower",title:"Wildflower",family:"Artistic",occasion:"Engagement",description:"Loose botanical details and a little unexpected romance.",image:"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1100&q=85",tone:"Sage · soft cream"},
  {id:"mehr",title:"Mehr",family:"Heritage",occasion:"Mehndi",description:"Festive motifs, rich color and a celebratory spirit.",image:"https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1100&q=85",tone:"Marigold · rose"},
  {id:"still-life",title:"A Little Moment",family:"Minimal",occasion:"Birthday",description:"A personal note, made into something worth keeping.",image:"https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1100&q=85",tone:"Parchment · ink"},
];
const filters = ["All designs","Heritage","Minimal","Cinematic","Artistic"];

export default function Home() {
  const [filter,setFilter] = useState("All designs");
  const [query,setQuery] = useState("");
  const [showCreate,setShowCreate] = useState(false);
  const [occasion,setOccasion] = useState("Engagement");
  const [projectName,setProjectName] = useState("");
  const [created,setCreated] = useState<InvitationProject[]>([]);
  const [mobileMenu,setMobileMenu] = useState(false);
  const [saved,setSaved] = useState<string[]>([]);
  useEffect(()=>{
    try {
      const stored = window.localStorage.getItem("eizora-invitation-projects");
      if(stored) setCreated(JSON.parse(stored) as InvitationProject[]);
      const savedDesigns = window.localStorage.getItem("eizora-invitation-saved");
      if(savedDesigns) setSaved(JSON.parse(savedDesigns) as string[]);
    } catch { /* Ignore malformed local browser data. */ }
  },[]);
  const visible = useMemo(()=>designs.filter(d=>(filter==="All designs"||d.family===filter)&&[d.title,d.family,d.occasion,d.description].join(" ").toLowerCase().includes(query.toLowerCase())),[filter,query]);
  function createDraft(){
    if(!projectName.trim())return;
    const project: InvitationProject = {id:window.crypto.randomUUID(),name:projectName.trim(),occasion,createdAt:new Date().toISOString(),designId:designs.find(d=>d.occasion===occasion)?.id??"blank"};
    const next=[project,...created];
    window.localStorage.setItem("eizora-invitation-projects",JSON.stringify(next));
    setCreated(next);
    setShowCreate(false);
    setProjectName("");
    window.location.assign(`/editor/${project.id}`);
  }
  function toggleSaved(id:string){
    setSaved(v=>{
      const next=v.includes(id)?v.filter(x=>x!==id):[...v,id];
      window.localStorage.setItem("eizora-invitation-saved",JSON.stringify(next));
      return next;
    });
  }

  return <main className="min-h-screen overflow-hidden">
    <header className="relative z-20 border-b border-[#ded3c4] bg-[#f5f0e7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        <a href="#" className="flex items-center gap-3 no-underline text-[#29231f]">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b18a54] text-[#702f3b]"><Flower2 size={19} strokeWidth={1.35}/></span>
          <span><span className="serif block text-[19px] leading-none tracking-tight">eizora</span><span className="mt-1 block text-[8px] font-semibold uppercase tracking-[.28em] text-[#82766b]">Invitation Studio</span></span>
        </a>
        <nav className="desktop-nav flex items-center gap-9 text-[12px] text-[#6d6259]">
          <a className="transition hover:text-[#702f3b]" href="#collection">Explore designs</a><a className="transition hover:text-[#702f3b]" href="#how-it-works">How it works</a><a className="transition hover:text-[#702f3b]" href="#about">Our approach</a>
        </nav>
        <div className="flex items-center gap-3"><button onClick={()=>setShowCreate(true)} className="focus-ring hidden rounded-full bg-[#702f3b] px-5 py-3 text-[11px] font-semibold tracking-wide text-[#fffaf2] shadow-sm transition hover:bg-[#54232d] sm:inline-flex">Create an invitation <ArrowRight className="ml-2" size={14}/></button><button aria-label="Open menu" onClick={()=>setMobileMenu(v=>!v)} className="focus-ring rounded-full p-2 text-[#4c4038] md:hidden"><Menu size={21}/></button></div>
      </div>
      {mobileMenu&&<div className="border-t border-[#ded3c4] px-6 py-4 text-sm md:hidden"><a className="block py-2" href="#collection" onClick={()=>setMobileMenu(false)}>Explore designs</a><a className="block py-2" href="#how-it-works" onClick={()=>setMobileMenu(false)}>How it works</a><button onClick={()=>{setShowCreate(true);setMobileMenu(false)}} className="mt-2 w-full rounded-full bg-[#702f3b] px-4 py-3 text-white">Create an invitation</button></div>}
    </header>

    <section className="paper-grain relative border-b border-[#ded3c4]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-16 md:grid-cols-[1.03fr_.97fr] md:px-10 md:py-24 lg:gap-20 lg:py-28">
        <div className="relative z-10 max-w-[650px]">
          <div className="eyebrow mb-7 flex items-center gap-3"><span className="ornament">✳</span> Made for moments that matter</div>
          <h1 className="serif hero-title max-w-[700px] text-[76px] leading-[.98] tracking-[-.055em] text-[#302722] md:text-[92px]">An invitation<br/><em className="font-normal text-[#702f3b]">to remember.</em></h1>
          <p className="mt-8 max-w-[440px] text-[14px] leading-7 text-[#786d63] md:text-[15px]">Create a little piece of meaning. Thoughtfully designed digital invitations for the celebrations that become part of your story.</p>
          <div className="mt-9 flex flex-wrap items-center gap-5"><button onClick={()=>setShowCreate(true)} className="focus-ring inline-flex items-center rounded-full bg-[#702f3b] px-7 py-4 text-[12px] font-semibold tracking-wide text-[#fffaf2] transition hover:-translate-y-0.5 hover:bg-[#54232d]">Begin creating <ArrowRight className="ml-3" size={15}/></button><a href="#collection" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.14em] text-[#6f6258] hover:text-[#702f3b]">Explore the collection <ArrowDown size={14}/></a></div>
          <div className="mt-14 flex items-center gap-4 text-[10px] uppercase tracking-[.17em] text-[#9a8c7e]"><span className="h-px w-10 bg-[#b18a54]"/><span>Designed with feeling · Made to be shared</span></div>
        </div>
        <div className="relative mx-auto w-full max-w-[590px]">
          <div className="absolute -right-7 -top-8 h-36 w-36 rounded-full border border-[#cbb99f]/70 md:-right-10 md:-top-10 md:h-48 md:w-48"/><div className="absolute -bottom-7 -left-7 h-32 w-32 rounded-full border border-[#cbb99f]/70 md:-bottom-9 md:-left-9 md:h-44 md:w-44"/>
          <div className="relative aspect-[4/4.5] overflow-hidden bg-[#ded0bc] shadow-[0_30px_80px_rgba(55,36,25,.18)]"><img src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1400&q=90" alt="Elegant wedding stationery and flowers" className="h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#251a18]/55 via-transparent to-[#251a18]/5"/><div className="absolute bottom-7 left-7 right-7 border border-white/55 p-6 text-center text-white md:bottom-9 md:left-9 md:right-9 md:p-8"><span className="text-[9px] uppercase tracking-[.35em]">Together with their families</span><p className="serif mt-4 text-4xl italic md:text-5xl">A &amp; R</p><span className="mt-3 block text-[9px] uppercase tracking-[.3em]">Invite you to celebrate</span></div></div>
          <div className="absolute -bottom-5 right-5 flex items-center gap-2 bg-[#f5f0e7] px-4 py-3 text-[9px] uppercase tracking-[.16em] text-[#702f3b] shadow-lg"><Sparkles size={13}/> Every detail, considered</div>
        </div>
      </div>
      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-[9px] uppercase tracking-[.25em] text-[#a29484] lg:block">Scroll to discover</div>
    </section>


    {created.length>0&&<section id="my-invitations" className="border-y border-[#ded3c4] bg-[#eee6d9] px-5 py-16 md:px-10"><div className="mx-auto max-w-[1280px]"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><div className="eyebrow mb-3">Your private workspace</div><h2 className="serif text-4xl tracking-[-.04em] md:text-5xl">My invitations.</h2><p className="mt-3 text-[12px] text-[#82766b]">Your drafts are saved in this browser, ready whenever inspiration returns.</p></div><button onClick={()=>{setProjectName("");setOccasion("Engagement");setShowCreate(true)}} className="inline-flex items-center gap-2 self-start rounded-full bg-[#702f3b] px-5 py-3 text-[10px] font-semibold text-white sm:self-auto"><Plus size={14}/> New invitation</button></div><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{created.map(project=><article key={project.id} className="border border-[#d8ccbd] bg-[#f8f4ec] p-5"><div className="flex items-start justify-between gap-3"><div><div className="serif text-2xl">{project.name}</div><p className="mt-2 text-[10px] uppercase tracking-[.14em] text-[#9a8c7e]">{project.occasion}</p></div><span className="rounded-full border border-[#d8ccbd] px-2.5 py-1 text-[9px] text-[#82766b]">Draft</span></div><div className="mt-6 flex items-center justify-between border-t border-[#e2d8ca] pt-4"><span className="text-[9px] text-[#9a8c7e]">{new Date(project.createdAt).toLocaleDateString()}</span><a href={`/editor/${project.id}`} className="inline-flex items-center gap-2 text-[10px] font-semibold text-[#702f3b]">Open editor <ArrowRight size={13}/></a></div></article>)}</div></div></section>}
\n    <section id="collection" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><div className="eyebrow mb-4">The design collection</div><h2 className="serif text-5xl leading-tight tracking-[-.04em] md:text-6xl">Find your feeling.</h2><p className="mt-4 max-w-[460px] text-[13px] leading-6 text-[#82766b]">Different stories call for different expressions. Find a starting point that feels like yours.</p></div><div className="flex items-center gap-2 text-[10px] uppercase tracking-[.17em] text-[#9a8c7e]"><span className="ornament">✳</span> A growing collection</div></div>
      <div className="mt-12 flex flex-col justify-between gap-5 border-b border-[#ded3c4] pb-5 sm:flex-row sm:items-center"><div className="flex flex-wrap gap-2">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={`focus-ring rounded-full border px-4 py-2.5 text-[10px] tracking-wide transition ${filter===f?"border-[#702f3b] bg-[#702f3b] text-[#fffaf2]":"border-[#d8ccbd] text-[#75695f] hover:border-[#a7836c] hover:text-[#702f3b]"}`}>{f}</button>)}</div><label className="flex w-full items-center gap-2 border-b border-[#cbbdac] pb-2 text-[#8a7c70] sm:w-52"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a design..." className="w-full bg-transparent text-[11px] text-[#302722] outline-none placeholder:text-[#a99c8e]"/></label></div>
      <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{visible.map((d,i)=><article key={d.id} className="template-card group"><div className="relative overflow-hidden bg-[#e5dbce]"><div className="aspect-[4/4.7] overflow-hidden"><img src={d.image} alt={d.title+" invitation inspiration"} className="template-image h-full w-full object-cover"/></div><div className="absolute left-4 top-4 bg-[#f5f0e7]/90 px-3 py-2 text-[9px] uppercase tracking-[.17em] text-[#702f3b] backdrop-blur-sm">{d.family}</div><button aria-label={saved.includes(d.id)?"Remove saved design":"Save design"} onClick={()=>toggleSaved(d.id)} className="focus-ring absolute right-4 top-4 rounded-full bg-[#f5f0e7]/90 p-2.5 text-[#702f3b] backdrop-blur-sm transition hover:bg-white">{saved.includes(d.id)?<Heart size={15} fill="currentColor"/>:<Heart size={15}/>}</button><button onClick={()=>{setOccasion(d.occasion);setProjectName(d.title);setShowCreate(true)}} className="absolute bottom-4 left-4 right-4 flex translate-y-3 items-center justify-between bg-[#f5f0e7] px-5 py-4 text-left text-[11px] font-semibold text-[#702f3b] opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100">Make it yours <ArrowRight size={15}/></button></div><div className="flex items-start justify-between gap-3 pt-5"><div><div className="serif text-[25px] tracking-[-.02em]">{d.title}</div><p className="mt-2 max-w-[280px] text-[11px] leading-5 text-[#82766b]">{d.description}</p></div><span className="mt-2 whitespace-nowrap text-[9px] uppercase tracking-[.12em] text-[#a18c75]">{d.occasion}</span></div><div className="mt-4 text-[9px] uppercase tracking-[.15em] text-[#9a8c7e]">{d.tone}</div></article>)}</div>
      {visible.length===0&&<div className="py-20 text-center"><p className="serif text-3xl">No designs found.</p><p className="mt-2 text-sm text-[#82766b]">Try another search or explore a different family.</p><button onClick={()=>{setFilter("All designs");setQuery("")}} className="mt-5 text-xs font-semibold text-[#702f3b] underline underline-offset-4">Clear filters</button></div>}
      <div className="mt-16 flex flex-col items-center border-y border-[#ded3c4] py-12 text-center"><span className="ornament text-xl">✳</span><p className="serif mt-4 text-3xl">Your story doesn't have a template.</p><p className="mt-3 max-w-[390px] text-[12px] leading-6 text-[#82766b]">Start with a blank page and make something that feels entirely, unmistakably yours.</p><button onClick={()=>{setProjectName("");setShowCreate(true)}} className="mt-6 inline-flex items-center gap-2 border-b border-[#702f3b] pb-2 text-[10px] font-semibold uppercase tracking-[.15em] text-[#702f3b]">Create from scratch <ArrowRight size={14}/></button></div>
    </section>

    <section id="how-it-works" className="bg-[#eae1d5] px-5 py-20 md:px-10 md:py-24"><div className="mx-auto max-w-[1280px]"><div className="eyebrow mb-4">A thoughtful process</div><h2 className="serif max-w-[600px] text-5xl leading-[1.08] tracking-[-.04em] md:text-6xl">From a feeling to an invitation.</h2><div className="mt-14 grid gap-10 md:grid-cols-3"><div className="border-t border-[#cbbdac] pt-5"><span className="serif text-3xl italic text-[#b18a54]">01</span><h3 className="serif mt-5 text-2xl">Find your expression</h3><p className="mt-3 max-w-[300px] text-[12px] leading-6 text-[#786d63]">Explore distinct creative directions, or begin with a blank canvas.</p></div><div className="border-t border-[#cbbdac] pt-5"><span className="serif text-3xl italic text-[#b18a54]">02</span><h3 className="serif mt-5 text-2xl">Make it yours</h3><p className="mt-3 max-w-[300px] text-[12px] leading-6 text-[#786d63]">Shape the words, colors, details and motion until every part feels right.</p></div><div className="border-t border-[#cbbdac] pt-5"><span className="serif text-3xl italic text-[#b18a54]">03</span><h3 className="serif mt-5 text-2xl">Share the moment</h3><p className="mt-3 max-w-[300px] text-[12px] leading-6 text-[#786d63]">Publish a personal invitation and send it to the people who matter.</p></div></div></div></section>

    <section id="about" className="mx-auto max-w-[1440px] px-5 py-20 text-center md:px-10 md:py-28"><span className="ornament text-xl">✳</span><p className="serif mx-auto mt-6 max-w-[780px] text-4xl leading-[1.2] tracking-[-.035em] md:text-6xl">Some moments deserve more than a message. <em className="font-normal text-[#702f3b]">They deserve a feeling.</em></p><p className="mx-auto mt-6 max-w-[420px] text-[12px] leading-6 text-[#82766b]">Eizora Invitation Studio is a creative space for the moments you'll want to remember.</p><button onClick={()=>setShowCreate(true)} className="mt-9 inline-flex items-center rounded-full bg-[#702f3b] px-7 py-4 text-[11px] font-semibold text-[#fffaf2] transition hover:bg-[#54232d]">Create your first invitation <ArrowRight className="ml-3" size={14}/></button></section>

    <footer className="border-t border-[#ded3c4] bg-[#eee6d9] px-5 py-8 md:px-10"><div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"><div className="serif text-lg">eizora <span className="text-[#a18c75]">/</span> <span className="text-sm italic text-[#82766b]">Invitation Studio</span></div><p className="text-[9px] uppercase tracking-[.16em] text-[#9a8c7e]">A little more meaning in every moment.</p><p className="text-[9px] text-[#9a8c7e]">© 2026 Eizora Labs</p></div></footer>

    {showCreate&&<div className="fixed inset-0 z-50 flex items-center justify-center bg-[#201916]/55 p-4 backdrop-blur-sm" onMouseDown={e=>{if(e.target===e.currentTarget)setShowCreate(false)}}><div role="dialog" aria-modal="true" aria-labelledby="create-title" className="paper-grain relative w-full max-w-[480px] border border-[#d5c5b2] bg-[#f5f0e7] p-7 shadow-2xl md:p-10"><button aria-label="Close" onClick={()=>setShowCreate(false)} className="absolute right-5 top-5 rounded-full p-2 text-[#82766b] hover:bg-[#e9dfd2]"><X size={18}/></button><span className="eyebrow">A new beginning</span><h2 id="create-title" className="serif mt-4 text-4xl tracking-[-.04em]">What are we celebrating?</h2><p className="mt-3 text-[12px] leading-6 text-[#82766b]">Give your invitation a name. You can shape every detail as you go.</p><label className="mt-8 block text-[10px] font-semibold uppercase tracking-[.15em] text-[#786d63]">Project name<input autoFocus value={projectName} onChange={e=>setProjectName(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")createDraft()}} placeholder="e.g. Ayesha & Omar — Nikah" className="mt-3 w-full border-b border-[#cbbdac] bg-transparent py-3 text-[14px] text-[#302722] outline-none placeholder:text-[#b3a696] focus:border-[#702f3b]"/></label><label className="mt-7 block text-[10px] font-semibold uppercase tracking-[.15em] text-[#786d63]">Occasion<select value={occasion} onChange={e=>setOccasion(e.target.value)} className="mt-3 w-full appearance-none border-b border-[#cbbdac] bg-transparent py-3 text-[13px] text-[#302722] outline-none"><option>Engagement</option><option>Nikah</option><option>Wedding</option><option>Baraat</option><option>Walima / Reception</option><option>Mehndi</option><option>Birthday</option><option>Anniversary</option><option>Other celebration</option></select></label><button disabled={!projectName.trim()} onClick={createDraft} className="mt-9 flex w-full items-center justify-center rounded-full bg-[#702f3b] px-6 py-4 text-[11px] font-semibold tracking-wide text-white transition hover:bg-[#54232d] disabled:cursor-not-allowed disabled:opacity-40">Create project <ArrowRight className="ml-2" size={14}/></button><p className="mt-4 text-center text-[9px] leading-5 text-[#9a8c7e]">Saved privately in this browser. You can return to this draft anytime on this device.</p></div></div>}
  </main>;
}
