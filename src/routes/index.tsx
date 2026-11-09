import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, Search, Star, Scale, BookOpen, Gavel, Megaphone, MessageCircle, Users, FileText, ClipboardList } from "lucide-react";
import { lawyers } from "@/lib/data";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { LangButton } from "@/components/LangButton";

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

function Home() {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const hour = new Date().getHours();
  const chip = "shrink-0 rounded-full border border-primary-foreground/30 px-4 py-1.5 text-xs font-semibold";
  const tiles = [
    { icon: BookOpen, title: t("tile1_t"), sub: t("tile1_s"), to: "/library" },
    { icon: Gavel, title: t("tile2_t"), sub: t("tile2_s"), to: "/library" },
    { icon: Megaphone, title: t("tile3_t"), sub: t("tile3_s"), to: "/notifications" },
    { icon: MessageCircle, title: t("tile4_t"), sub: t("tile4_s"), to: "/assistant" },
  ] as const;
  const services = [
    { icon: Users, title: t("svc1_t"), sub: t("svc1_s"), to: "/lawyers" },
    { icon: FileText, title: t("svc2_t"), sub: t("svc2_s"), to: "/assistant" },
    { icon: ClipboardList, title: t("svc3_t"), sub: t("svc3_s"), to: "/profile" },
  ] as const;
  return (
    <div className="space-y-6 px-5 pt-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-accent"><Scale className="h-6 w-6" /></div>
          <p dir="ltr" className="text-lg font-extrabold leading-none text-primary">IRAQ LAW<br /><span className="text-accent">2027</span></p>
        </div>
        <div className="flex gap-2">
          <LangButton />
          <Link to="/notifications" aria-label={t("notifications")} className="relative grid h-11 w-11 place-items-center rounded-full bg-card shadow">
            <Bell className="h-5 w-5 text-primary" /><span className="absolute end-2.5 top-2.5 h-2 w-2 rounded-full bg-destructive" />
          </Link>
        </div>
      </header>

      <section className="rounded-3xl bg-navy p-5 text-primary-foreground shadow-xl">
        <p className="text-2xl font-bold">{hour < 18 ? t("greet_morning") : t("greet_evening")}</p>
        <p className="opacity-80">{t("how_help")}</p>
        <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex items-center gap-3 rounded-full bg-card px-4 py-3 text-foreground">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search_ph")} className="w-full bg-transparent text-sm outline-none" />
          {q && <Link to="/library" search={{ q }} className="text-sm font-bold text-primary">{t("ok")}</Link>}
        </form>
        <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5">
          <Link to="/library" search={{ q: undefined }} className={chip}>{t("chip_laws")}</Link>
          <Link to="/assistant" className={chip}>{t("chip_ask")}</Link>
          <Link to="/library" search={{ q: undefined }} className={chip}>{t("chip_cases")}</Link>
          <Link to="/lawyers" className={chip}>{t("chip_lawyers")}</Link>
        </div>
      </section>

      <section className="grid grid-cols-4 gap-2">
        {tiles.map((x) => (
          <Link key={x.title} to={x.to} search={x.to === "/library" ? { q: undefined } : (undefined as never)} className="flex flex-col items-center rounded-2xl bg-card p-2.5 text-center shadow-sm">
            <x.icon className="h-6 w-6 text-primary" />
            <p className="mt-2 text-[11px] font-bold leading-tight text-primary">{x.title}</p>
            <p className="mt-0.5 text-[9px] leading-tight text-muted-foreground">{x.sub}</p>
          </Link>
        ))}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold text-primary">{t("services")}</h2>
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
        <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-bold text-primary">{t("near_you")}</h2><Link to="/lawyers" className="text-sm text-muted-foreground">{t("see_all")}</Link></div>
        <div className="grid grid-cols-2 gap-3">
          {lawyers.slice(0, 2).map((l) => (
            <Link key={l.id} to="/lawyers/$id" params={{ id: l.id }} className="rounded-3xl bg-card p-3 shadow-sm">
              <img src={l.img} alt={l.name} width={768} height={960} loading="lazy" className="h-32 w-full rounded-2xl object-cover object-top" />
              <div className="mt-2 flex items-center justify-between"><p className="truncate text-sm font-bold">{l.name}</p><span className="flex items-center gap-0.5 text-xs"><Star className="h-3 w-3 fill-accent text-accent" />{l.rating}</span></div>
              <p className="text-xs text-muted-foreground">{t(l.specialty)}</p>
              <div className="mt-2 grid grid-cols-2 gap-1 text-[11px] font-semibold">
                <span className="rounded-full bg-muted py-1.5 text-center">{t("chat")}</span>
                <span className="rounded-full bg-primary py-1.5 text-center text-primary-foreground">{t("video")}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
