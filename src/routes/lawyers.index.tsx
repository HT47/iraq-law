import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Star, MapPin } from "lucide-react";
import { useState } from "react";
import { lawyers, formatIQD, nextDays } from "@/lib/data";
import { useI18n, dict } from "@/lib/i18n";

export const Route = createFileRoute("/lawyers/")({
  head: () => ({ meta: [
    { title: "Trouver un avocat — IRAQ LAW 2027" },
    { name: "description", content: "Avocats vérifiés à Bagdad, Erbil, Duhok et Souleimaniye." },
    { property: "og:title", content: "Trouver un avocat — IRAQ LAW 2027" },
    { property: "og:description", content: "Consultations avec des avocats vérifiés." },
  ] }),
  component: Lawyers,
});

function Lawyers() {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const days = nextDays(t("days"));
  const list = lawyers.filter((l) => Object.values(dict).some((d) =>
    `${l.name} ${d[l.specialty]} ${d[l.city]}`.toLowerCase().includes(q.toLowerCase())));
  return (
    <div className="space-y-5 px-5 pt-6">
      <h1 className="text-2xl font-bold text-primary">{t("find_lawyer")}</h1>
      <div className="flex items-center gap-3 rounded-full border bg-card px-5 py-3.5">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("lawyer_search_ph")} className="w-full bg-transparent outline-none" />
      </div>
      <p className="text-lg font-semibold">{t("lawyers_found", { n: list.length })}</p>
      {list.map((l, i) => {
        const dark = i % 2 === 1;
        return (
          <Link key={l.id} to="/lawyers/$id" params={{ id: l.id }}
            className={`relative block overflow-hidden rounded-3xl p-5 ${dark ? "bg-navy text-primary-foreground" : "bg-card"}`}>
            <img src={l.img} alt={l.name} width={768} height={960} loading="lazy" className="absolute end-0 top-0 h-full w-36 object-cover object-top" />
            <div className="relative">
              <div className="flex gap-2 text-xs font-semibold">
                <span className="flex items-center gap-1 rounded-full bg-card px-3 py-1 text-foreground"><Star className="h-3 w-3 fill-accent text-accent" />{l.rating}</span>
                <span className="rounded-full bg-card px-3 py-1 text-foreground">{formatIQD(l.price)}{t("per_hour")}</span>
              </div>
              <p className="mt-4 text-xl font-bold">{l.name}</p>
              <p className="text-sm opacity-70">{t(l.specialty)}</p>
              <p className="mt-1 flex items-center gap-1 text-xs opacity-70"><MapPin className="h-3 w-3" />{t(l.city)} · {t(l.jurisdiction)}</p>
              <div className="mt-4 flex gap-1.5">
                {days.slice(0, 4).map((d) => (
                  <span key={d.key} className="flex w-12 flex-col items-center rounded-full bg-card py-2 text-foreground"><span className="max-w-full truncate px-1 text-[9px] text-muted-foreground">{d.day}</span><span className="text-sm font-bold">{d.num}</span></span>
                ))}
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
