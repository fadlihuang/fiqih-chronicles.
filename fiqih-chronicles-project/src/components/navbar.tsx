"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Languages } from "lucide-react";

const links = [
  ["About", "/about"], ["Skills", "/skills"], ["Projects", "/projects"],
  ["Library", "/library"], ["Community", "/community"], ["Contact", "/contact"]
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [english, setEnglish] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#14251D]/90 backdrop-blur-xl">
    <nav className="container-wide flex h-[76px] items-center justify-between">
      <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-[#D5B77A]/50 text-[#D5B77A] font-serif text-xl">F</span>
        <span><strong className="block text-sm tracking-[.16em]">FIQIH</strong><small className="text-[10px] tracking-[.18em] text-white/50">THE CHRONICLES</small></span>
      </Link>
      <div className="hidden items-center gap-6 lg:flex">
        {links.map(([label, href]) => <Link key={href} href={href} className="text-xs text-white/65 transition hover:text-[#D5B77A]">{label}</Link>)}
        <button aria-label="Toggle language" onClick={() => setEnglish(!english)} className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs"><Languages size={14}/>{english ? "EN" : "ID"}</button>
      </div>
      <button className="lg:hidden" aria-label="Open navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </nav>
    {open && <div className="container-wide grid gap-1 border-t border-white/10 py-4 lg:hidden">
      {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm text-white/75 hover:bg-white/5">{label}</Link>)}
      <button onClick={() => setEnglish(!english)} className="flex items-center gap-2 px-3 py-3 text-sm"><Languages size={15}/>{english ? "Switch to Indonesian" : "Switch to English"}</button>
    </div>}
  </header>;
}