import Link from "next/link";
export function Footer() {
  return <footer className="border-t border-white/10 py-9">
    <div className="container-wide flex flex-col justify-between gap-4 text-xs text-white/45 sm:flex-row">
      <p>© {new Date().getFullYear()} Tubagus Nurfiqih Fadli. Built with curiosity.</p>
      <div className="flex gap-5"><Link href="/community">Leave a note</Link><Link href="/contact">Get in touch</Link></div>
    </div>
  </footer>;
}