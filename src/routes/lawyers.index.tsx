import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Star, MapPin, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { lawyers, formatIQD, nextDays, type Jurisdiction } from "@/lib/data";
import { useI18n, dict, type Key } from "@/lib/i18n";
import { cities, governorates, cityName, govName, cityAllNames, cityById } from "@/lib/cities";
import { sl } from "@/lib/search-labels";

export const Route = createFileRoute("/lawyers/")({
  head: () => ({ meta: [
    { title: "Trouver un avocat — IRAQ LAW 2027" },
    { name: "description", content: "Recherche avancée d'avocats dans toutes les villes d'Irak et du Kurdistan." },
    { property: "og:title", content: "Trouver un avocat — IRAQ LAW 2027" },
    { property: "og:description", content: "Avocats vérifiés filtrés par ville, spécialité, langue et prix." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Lawyers,
});

const specs: Key[] = ["spec_family", "spec_business", "spec_criminal"];
const langs: Key[] = ["l_ar", "l_ckb", "l_bad", "l_en", "l_fr"];
const MAX = 100000;

function Lawyers() {
  const { t, lang } = useI18n();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<"all" | Jurisdiction>("all");
  const [gov, setGov] = useState("");
  const [city, setCity] = useState("");
  const [spec, setSpec] = useState<Key | "">("");
  const [lng, setLng] = useState<Key | "">("");
  const [minR, setMinR] = useState(0);
  const [maxP, setMaxP] = useState(MAX);
  const [sort, setSort] = useState<"rating" | "price" | "exp">("rating");
  const days = nextDays(t("days"));

  const govs = governorates.filter((g) => region === "all" || g.region === region);
  const cityOpts = cities.filter((c) => (region === "all" || c.region === region) && (!gov || c.gov === gov));
  const active = [region !== "all", gov, city, spec, lng, minR > 0, maxP < MAX].filter(Boolean).length;
  const reset = () => { setRegion("all"); setGov(""); setCity(""); setSpec(""); setLng(""); setMinR(0); setMaxP(MAX); };

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return lawyers.filter((l) => {
      const c = cityById(l.city);
      if (region !== "all" && l.jurisdiction !== region) return false;
      if (gov && c?.gov !== gov) return false;
      if (city && l.city !== city) return false;
      if (spec && l.specialty !== spec) return false;
      if (lng && !l.languages.includes(lng)) return false;
      if (l.rating < minR || l.price > maxP) return false;
      if (!s) return true;
      return Object.values(dict).some((d) => `${l.name} ${d[l.specialty]} ${d[l.jurisdiction]}`.toLowerCase().includes(s)) || cityAllNames(l.city).toLowerCase().includes(s);
    }).sort((a, b) => sort === "price" ? a.price - b.price : sort === "exp" ? b.years - a.years : b.rating - a.rating);
  }, [q, region, gov, city, spec, lng, minR, maxP, sort]);

  const chip = (on: boolean) => `shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold ${on ? "border-primary bg-primary text-primary-foreground" : "bg-card"}`;
  const sel = "w-full rounded-2xl border bg-card px-3 py-2.5 text-sm";

  return (
    <div className="space-y-4 px-5 pt-6">
      <h1 className="text-2xl font-bold text-primary">{t("find_lawyer")}</h1>
      <div className="flex gap-2">
        <div className="flex flex-1 items-center gap-3 rounded-full border bg-card px-4 py-3">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("lawyer_search_ph")} className="w-full bg-transparent text-sm outline-none" />
          {q && <button aria-label={sl("reset", lang)} onClick={() => setQ("")}><X className="h-4 w-4 text-muted-foreground" /></button>}
        </div>
        <button onClick={() => setOpen(!open)} aria-label={sl("filters", lang)} className="relative grid h-12 w-12 place-items-center rounded-full bg-navy text-accent">
          <SlidersHorizontal className="h-5 w-5" />
          {active > 0 && <span className="absolute -end-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-accent text-[10px] font-bold text-primary">{active}</span>}
        </button>
      </div>

      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
        {(["all", "federal", "kurdistan"] as const).map((r) => (
          <button key={r} onClick={() => { setRegion(r); setGov(""); setCity(""); }} className={chip(region === r)}>{t(r)}</button>
        ))}
        {(["rating", "price", "exp"] as const).map((s) => (
          <button key={s} onClick={() => setSort(s)} className={chip(sort === s)}>{sl(s === "rating" ? "s_rating" : s === "price" ? "s_price" : "s_exp", lang)}</button>
        ))}
      </div>

      {open && (
        <div className="space-y-4 rounded-3xl bg-card p-4 shadow-sm">
          <div className="grid grid-cols-2 gap-2">
            <label className="text-xs font-semibold text-muted-foreground">{sl("gov", lang)}
              <select value={gov} onChange={(e) => { setGov(e.target.value); setCity(""); }} className={`${sel} mt-1 text-foreground`}>
                <option value="">{sl("all", lang)}</option>
                {govs.map((g) => <option key={g.id} value={g.id}>{govName(g.id, lang)}</option>)}
              </select>
            </label>
            <label className="text-xs font-semibold text-muted-foreground">{sl("city", lang)}
              <select value={city} onChange={(e) => setCity(e.target.value)} className={`${sel} mt-1 text-foreground`}>
                <option value="">{sl("all", lang)}</option>
                {cityOpts.map((c) => <option key={c.id} value={c.id}>{cityName(c.id, lang)}</option>)}
              </select>
            </label>
          </div>
          <div><p className="mb-2 text-xs font-semibold text-muted-foreground">{sl("spec", lang)}</p>
            <div className="flex flex-wrap gap-2"><button onClick={() => setSpec("")} className={chip(!spec)}>{sl("all", lang)}</button>
              {specs.map((s) => <button key={s} onClick={() => setSpec(s)} className={chip(spec === s)}>{t(s)}</button>)}</div></div>
          <div><p className="mb-2 text-xs font-semibold text-muted-foreground">{sl("lang", lang)}</p>
            <div className="flex flex-wrap gap-2"><button onClick={() => setLng("")} className={chip(!lng)}>{sl("all", lang)}</button>
              {langs.map((s) => <button key={s} onClick={() => setLng(s)} className={chip(lng === s)}>{t(s)}</button>)}</div></div>
          <div><p className="mb-2 text-xs font-semibold text-muted-foreground">{sl("rating", lang)}</p>
            <div className="flex gap-2">{[0, 4, 4.5, 4.8].map((r) => <button key={r} onClick={() => setMinR(r)} className={chip(minR === r)}>{r === 0 ? sl("all", lang) : `${r}+ ★`}</button>)}</div></div>
          <div><p className="mb-2 flex justify-between text-xs font-semibold text-muted-foreground"><span>{sl("price", lang)}</span><span dir="ltr">{formatIQD(maxP)}</span></p>
            <input type="range" min={20000} max={MAX} step={5000} value={maxP} onChange={(e) => setMaxP(Number(e.target.value))} className="w-full accent-[var(--accent)]" /></div>
          <button onClick={reset} className="w-full rounded-full border py-2.5 text-sm font-semibold">{sl("reset", lang)}</button>
        </div>
      )}

      <p className="text-lg font-semibold">{t("lawyers_found", { n: list.length })}</p>
      {list.length === 0 && <p className="rounded-3xl bg-card p-6 text-center text-sm text-muted-foreground">{sl("none", lang)}</p>}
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
              <p className="mt-1 flex items-center gap-1 text-xs opacity-70"><MapPin className="h-3 w-3" />{cityName(l.city, lang)} · {t(l.jurisdiction)}</p>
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
