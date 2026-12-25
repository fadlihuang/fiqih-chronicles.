"use client";
import { useState } from "react";
import { Send } from "lucide-react";

export function GuestbookForm() {
  const [name,setName] = useState("");
  const [message,setMessage] = useState("");
  const [email,setEmail] = useState("");
  const [status,setStatus] = useState("");
  const [busy,setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setStatus("");
    try {
      const res = await fetch("/api/guestbook", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({name,message,email}) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setStatus("Your note has been submitted for review. Thank you.");
      setName(""); setEmail(""); setMessage("");
    } catch (err) { setStatus(err instanceof Error ? err.message : "Could not submit your note."); }
    finally { setBusy(false); }
  }

  return <form onSubmit={submit} className="panel p-7">
    <p className="eyebrow">Leave a note</p><h3 className="mt-4 font-serif text-2xl">What’s on your mind?</h3>
    <label className="mt-6 block text-xs text-white/60">Your name<input required maxLength={60} value={name} onChange={e=>setName(e.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-black/15 px-4 py-3 text-sm outline-none focus:border-[#D5B77A]" placeholder="How should we call you?"/></label>
    <label className="mt-4 block text-xs text-white/60">Email (optional)<input type="email" maxLength={120} value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-black/15 px-4 py-3 text-sm outline-none focus:border-[#D5B77A]" placeholder="Not displayed publicly"/></label>
    <label className="mt-4 block text-xs text-white/60">Your message<textarea required minLength={5} maxLength={1200} rows={5} value={message} onChange={e=>setMessage(e.target.value)} className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-black/15 px-4 py-3 text-sm outline-none focus:border-[#D5B77A]" placeholder="Share a thought, story, or discovery..."/></label>
    <button disabled={busy} className="gold-button mt-5 w-full disabled:opacity-50">{busy ? "Sending..." : "Submit for review"} <Send size={15}/></button>
    {status && <p role="status" className="mt-4 text-sm text-[#D5B77A]">{status}</p>}
    <p className="mt-4 text-[11px] leading-5 text-white/35">By submitting, you agree that your message may be reviewed before publication. Do not include sensitive personal information.</p>
  </form>;
}