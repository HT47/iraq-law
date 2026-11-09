import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, Search, Star, Sparkles as _x, ChevronRight, Scale } from "lucide-react";
import { categories, lawyers, laws } from "@/lib/data";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IRAQ LAW 2027 — Droit irakien et du Kurdistan" },
      { name: "description", content: "Lois fédérales et du Kurdistan, assistant juridique et avocats vérifiés dans une seule app." },
      { property: "og:title", content: "IRAQ LAW 2027" },
      { property: "og:description", content: "La plateforme juridique de l'Irak et du Kurdistan." },
    ],
  }),
  component: Home,
});
void _x;

function Home() {
  const [q, setQ] = useState("");
  return (
    <div className="space-y-6 px-5 pt-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><Scale className="h-5 w-5" /></div>
          <div>
            <p className="text-lg font-extrabold leading-none">IRAQ LAW <span className="text-accent">2027</span></p>
            <p className="font-arabic text-xs text-muted-foreground">منصة القانون العراقي</p>
          </div>
        </div>
        <button aria-label="Notifications" className="grid h-11 w-11 place-items-center rounded-full bg-card"><Bell className="h-5 w-5" /></button>
      </header>

      <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-3 rounded-full border bg-card px-5 py-3.5">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher une loi, un article…" className="w-full bg-transparent outline-none" />
        {q && <Link to="/library" search={{ q }} className="text-sm font-bold">OK</Link>}
      </form>

      <Link to="/assistant" className="block rounded-3xl bg-primary p-6 text-primary-foreground">
        <p className="text-xs uppercase tracking-widest text-accent">Assistant juridique IA</p>
        <p className="mt-2 text-2xl font-bold leading-tight">Posez votre question.<br />Recevez les articles cités.</p>
        <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-foreground">Commencer <ChevronRight className="h-4 w-4" /></span>
      </Link>

      <section>
        <h2 className="mb-3 text-xl font-bold">Domaines du droit</h2>
        <div className="no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5">
          {categories.map((c) => (
            <Link key={c.key} to="/library" search={{ q: c.key }} className="flex shrink-0 flex-col items-center gap-2">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-card text-2xl">{c.icon}</span>
              <span className="text-sm font-medium">{c.key}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between"><h2 className="text-xl font-bold">Avocats vérifiés</h2><Link to="/lawyers" className="text-sm text-muted-foreground">Voir tout</Link></div>
        <div className="grid grid-cols-2 gap-3">
          {lawyers.slice(0, 2).map((l) => (
            <Link key={l.id} to="/lawyers/$id" params={{ id: l.id }} className="rounded-3xl bg-card p-3">
              <img src={l.img} alt={l.name} width={768} height={960} loading="lazy" className="h-36 w-full rounded-2xl object-cover object-top" />
              <div className="mt-2 flex items-center justify-between"><p className="text-sm font-bold">{l.name}</p><span className="flex items-center gap-0.5 text-xs"><Star className="h-3 w-3 fill-gold text-gold" />{l.rating}</span></div>
              <p className="text-xs text-muted-foreground">{l.specialty}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Textes récents</h2>
        <div className="space-y-2">
          {laws.slice(1, 4).map((l) => (
            <Link key={l.id} to="/library/$id" params={{ id: l.id }} className="flex items-center justify-between rounded-2xl bg-card p-4">
              <div><p className="text-sm font-semibold">{l.title}</p><p className="text-xs text-muted-foreground">{l.jurisdiction} · {l.year}</p></div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
