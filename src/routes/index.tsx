import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, Search, Star, Scale, BookOpen, Gavel, Megaphone, MessageCircle, Users, FileText, ClipboardList } from "lucide-react";
import { lawyers } from "@/lib/data";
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

const tiles = [
  { icon: BookOpen, title: "Lois irakiennes", sub: "Tout le cadre juridique", to: "/library" },
  { icon: Gavel, title: "Jurisprudence", sub: "Décisions et précédents", to: "/library" },
  { icon: Megaphone, title: "Actualités", sub: "Restez informé", to: "/library" },
  { icon: MessageCircle, title: "Demander à l'IA", sub: "Réponse immédiate", to: "/assistant" },
] as const;

const services = [
  { icon: Users, title: "Consultation", sub: "Réserver une séance", to: "/lawyers" },
  { icon: FileText, title: "Revue de documents", sub: "Vérifier vos papiers", to: "/assistant" },
  { icon: ClipboardList, title: "Suivi d'affaire", sub: "Suivre votre dossier", to: "/profile" },
] as const;

function Home() {
  const [q, setQ] = useState("");
  const hour = new Date().getHours();
  return (
    <div className="space-y-6 px-5 pt-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-accent"><Scale className="h-6 w-6" /></div>
          <p className="text-lg font-extrabold leading-none text-primary">IRAQ LAW<br /><span className="text-accent">2027</span></p>
        </div>
        <Link to="/notifications" aria-label="Notifications" className="relative grid h-11 w-11 place-items-center rounded-full bg-card shadow">
          <Bell className="h-5 w-5 text-primary" /><span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-destructive" />
        </Link>
      </header>

      <section className="rounded-3xl bg-navy p-5 text-primary-foreground shadow-xl">
        <p className="text-2xl font-bold">{hour < 18 ? "Bonjour !" : "Bonsoir !"}</p>
        <p className="opacity-80">Comment puis-je vous aider ?</p>
        <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex items-center gap-3 rounded-full bg-card px-4 py-3 text-foreground">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Loi, article ou question…" className="w-full bg-transparent text-sm outline-none" />
          {q && <Link to="/library" search={{ q }} className="text-sm font-bold text-primary">OK</Link>}
        </form>
        <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5">
          <Link to="/library" search={{ q: undefined }} className="shrink-0 rounded-full border border-primary-foreground/30 px-4 py-1.5 text-xs font-semibold">Lois</Link>
          <Link to="/assistant" className="shrink-0 rounded-full border border-primary-foreground/30 px-4 py-1.5 text-xs font-semibold">Demander à l'IA</Link>
          <Link to="/library" search={{ q: "Pénal" }} className="shrink-0 rounded-full border border-primary-foreground/30 px-4 py-1.5 text-xs font-semibold">Affaires récentes</Link>
          <Link to="/lawyers" className="shrink-0 rounded-full border border-primary-foreground/30 px-4 py-1.5 text-xs font-semibold">Avocats</Link>
        </div>
      </section>

      <section className="grid grid-cols-4 gap-2">
        {tiles.map((t) => (
          <Link key={t.title} to={t.to} className="flex flex-col items-center rounded-2xl bg-card p-2.5 text-center shadow-sm">
            <t.icon className="h-6 w-6 text-primary" />
            <p className="mt-2 text-[11px] font-bold leading-tight text-primary">{t.title}</p>
            <p className="mt-0.5 text-[9px] leading-tight text-muted-foreground">{t.sub}</p>
          </Link>
        ))}
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-bold text-primary">Services populaires</h2></div>
        <div className="grid grid-cols-3 gap-2">
          {services.map((s) => (
            <Link key={s.title} to={s.to} className="flex flex-col items-center rounded-2xl bg-card p-3 text-center shadow-sm">
              <s.icon className="h-7 w-7 text-accent" />
              <p className="mt-2 text-xs font-bold">{s.title}</p>
              <p className="text-[10px] text-muted-foreground">{s.sub}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-bold text-primary">Avocats près de vous</h2><Link to="/lawyers" className="text-sm text-muted-foreground">Voir tout →</Link></div>
        <div className="grid grid-cols-2 gap-3">
          {lawyers.slice(0, 2).map((l) => (
            <Link key={l.id} to="/lawyers/$id" params={{ id: l.id }} className="rounded-3xl bg-card p-3 shadow-sm">
              <img src={l.img} alt={l.name} width={768} height={960} loading="lazy" className="h-32 w-full rounded-2xl object-cover object-top" />
              <div className="mt-2 flex items-center justify-between"><p className="truncate text-sm font-bold">{l.name}</p><span className="flex items-center gap-0.5 text-xs"><Star className="h-3 w-3 fill-accent text-accent" />{l.rating}</span></div>
              <p className="text-xs text-muted-foreground">{l.specialty}</p>
              <div className="mt-2 grid grid-cols-2 gap-1 text-[11px] font-semibold">
                <span className="rounded-full bg-muted py-1.5 text-center">Chat</span>
                <span className="rounded-full bg-primary py-1.5 text-center text-primary-foreground">Vidéo</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
