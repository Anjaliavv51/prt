/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { CertificateItem } from "@/lib/portfolio-data";

export default function CertificateHighlights({certificates}:{certificates:CertificateItem[]}) {
  const items = certificates.filter(c=>c.category!=="Research Conference");
  if (!items.length) return null;
  return <section id="achievements" className="py-16 w-full">
    <h2 className="heading">Certificates & <span className="text-purple">Achievements</span></h2>
    <p className="text-white-200 text-sm text-center mt-3">Professional credentials, open-source contributions and creative achievements.</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-9">
      {items.map(c=><Link key={c.id} href="/certificates" className="rounded-2xl border border-white/10 bg-black-200 overflow-hidden hover:border-purple/50 transition-colors">
        <div className="h-40 p-3 bg-black-100 flex items-center justify-center"><img src={c.image} alt={c.title} className="max-w-full max-h-full object-contain rounded-lg" /></div>
        <div className="p-4"><p className="text-xs text-purple font-semibold">{c.category} · {c.issueDate}</p><h3 className="font-bold mt-2">{c.title}</h3><p className="text-xs text-white-200 mt-1">{c.issuer}{c.subtitle ? ` · ${c.subtitle}` : ""}</p></div>
      </Link>)}
    </div>
    <div className="mt-7 text-center"><Link href="/certificates" className="text-purple text-sm font-semibold hover:underline">View all certificates →</Link></div>
  </section>;
}
