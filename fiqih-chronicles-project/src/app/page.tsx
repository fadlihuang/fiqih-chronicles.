import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Compass, Feather, Terminal, BookOpen, Mountain } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const worlds = [
  { icon: Terminal, n: "01", title: "Technology", text: "Building useful things through automation, code, and practical problem-solving.", href: "/skills" },
  { icon: Mountain, n: "02", title: "Discipline", text: "Learning consistency, focus, and resilience through the practice of Taekwondo.", href: "/about" },
  { icon: BookOpen, n: "03", title: "Curiosity", text: "Collecting ideas, stories, and knowledge — then sharing what might help others.", href: "/library" }
];

export default function Home() {
  return <main>
    <section className="soft-grid relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 top-8 h-[420px] w-[420px] rounded-full bg-[#819477]/10 blur-[100px]"/>
      <div className="container-wide relative grid min-h-[690px] items-center gap-12 py-24 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <p className="eyebrow mb-7 flex items-center gap-3"><span className="h-px w-9 bg-[#D5B77A]"/> A PERSONAL FIELD JOURNAL</p>
          <h1 className="display-title max-w-4xl text-6xl sm:text-7xl lg:text-[94px]">Hello,<br/><span className="text-[#D5B77A]">I’m Fiqih.</span></h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-white/65 sm:text-lg">An automation engineer, IT support enthusiast, creative thinker, and lifelong learner. Welcome to my little world of technology, discipline, and curiosity.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link href="/about" className="gold-button">Explore my world <ArrowUpRight size={16}/></Link><Link href="/community" className="outline-button">Leave a story</Link></div>
          <p className="mt-16 text-[10px] tracking-[.2em] text-white/35">SCROLL TO EXPLORE <ArrowDownRight className="ml-2 inline" size={14}/></p>
        </div>
        <div className="relative mx-auto w-full max-w-[440px]">
          <div className="absolute -inset-5 rounded-[48%] border border-[#D5B77A]/20"/>
          <div className="panel relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#405845] via-[#263C30] to-[#101A15] p-7 shadow-glow">
            <div className="absolute inset-0 opacity-30" style={{backgroundImage:"radial-gradient(#D5B77A 0.7px, transparent .7px)",backgroundSize:"18px 18px"}}/>
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex justify-between text-[10px] tracking-[.2em] text-[#D5B77A]"><span>FIELD NOTE / 001</span><Compass size={17}/></div>
              <div className="text-center">
                <div className="mx-auto mb-5 grid h-40 w-40 place-items-center rounded-full border border-[#D5B77A]/40 bg-[#14251D]/50 shadow-glow"><span className="font-serif text-8xl text-[#D5B77A]">F</span></div>
                <p className="font-serif text-3xl">The curious explorer</p><p className="mt-2 text-xs tracking-[.2em] text-white/45">TECH · ART · DISCIPLINE</p>
              </div>
              <div className="flex items-end justify-between border-t border-white/15 pt-4"><span className="text-xs text-white/45">Tubagus Nurfiqih Fadli</span><span className="text-2xl text-[#D5B77A]">✳</span></div>
            </div>
          </div>
          <span className="absolute -bottom-8 -left-8 rounded-full border border-white/15 bg-[#14251D] px-5 py-3 text-xs text-white/65">Curiosity is the compass.</span>
        </div>
      </div>
    </section>

    <section className="section-space container-wide">
      <SectionHeading kicker="A note from the explorer" title="Not just a portfolio. A place to explore." description="I believe a personal website can be more than a list of skills. It can be a living space for ideas, experiments, lessons, and conversations."/>
      <div className="grid gap-4 md:grid-cols-3">{worlds.map(({icon:Icon,n,title,text,href})=><Link href={href} key={n} className="panel group p-7 transition hover:-translate-y-1 hover:border-[#D5B77A]/40"><div className="mb-12 flex justify-between"><Icon className="text-[#D5B77A]" size={24}/><span className="text-xs text-white/30">{n}</span></div><h3 className="font-serif text-2xl">{title}</h3><p className="muted mt-3 text-sm leading-6">{text}</p><span className="mt-7 inline-flex items-center gap-2 text-xs text-[#D5B77A]">Discover <ArrowUpRight size={14}/></span></Link>)}</div>
    </section>

    <section className="section-space border-y border-white/10 bg-[#101B15]">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div><p className="eyebrow mb-4">The campfire</p><h2 className="display-title text-5xl">Every visitor<br/>has a story.</h2></div>
        <div><p className="muted max-w-xl leading-8">This space is not only mine. Share an idea, a discovery, a book recommendation, or a small story from your day. Good conversations make the world feel a little closer.</p><Link href="/community" className="gold-button mt-7">Join the conversation <ArrowUpRight size={16}/></Link></div>
      </div>
    </section>
    <section className="container-wide py-20 text-center"><Feather className="mx-auto mb-5 text-[#D5B77A]" size={24}/><p className="eyebrow">Keep wandering</p><p className="display-title mt-4 text-4xl">Stay curious. Keep creating.</p></section>
  </main>;
}