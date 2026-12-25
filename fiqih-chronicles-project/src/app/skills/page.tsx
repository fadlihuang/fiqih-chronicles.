import { SectionHeading } from "@/components/section-heading";
const groups = [
  ["Automation & IT", "Automation Engineering", "IT Support", "Troubleshooting", "System thinking"],
  ["Programming", "C++", "Python", "Visual Basic", "JavaScript", "AI-assisted / Vibe Coding"],
  ["Creative", "Graphic Design", "Visual communication", "Digital creativity"],
  ["Discipline", "Taekwondo training", "Consistency", "Focus & resilience"]
];
export default function Skills() { return <main className="container-wide section-space"><SectionHeading kicker="My equipment" title="Skills are tools. Practice gives them meaning." description="A growing toolkit across technical problem-solving, programming, creative work, and personal discipline."/><div className="grid gap-4 sm:grid-cols-2">{groups.map(([title,...items],i)=><div className="panel p-7" key={title}><p className="eyebrow">0{i+1} / {title}</p><div className="mt-7 flex flex-wrap gap-2">{items.map(x=><span key={x} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75">{x}</span>)}</div></div>)}</div><p className="muted mt-7 text-xs">Skill levels and certifications can be added when verified details are available.</p></main>; }