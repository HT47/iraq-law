import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { laws } from "@/lib/data";
import { useI18n, dict } from "@/lib/i18n";

export const Route = createFileRoute("/library/")({
  validateSearch: (s: Record<string, unknown>): { q?: string | undefined } => ({ q: typeof s["q"] === "string" ? s["q"] : undefined }),
  head: () => ({ meta: [
    { title: "Bibliothèque juridique — IRAQ LAW 2027" },
    { name: "description", content: "Constitution, lois fédérales et lois du Kurdistan, avec source et statut." },
    { property: "og:title", content: "Bibliothèque juridique — IRAQ LAW 2027" },
    { property: "og:description", content: "Toutes les lois d'Irak et du Kurdistan." },
  ] }),
  component: Library,
});

const filters = ["all", "federal", "kurdistan"] as const;

function Library() {
  const { t } = useI18n();
  const { q: initial } = Route.useSearch();
  const [q, setQ] = useState(initial ?? "");
  const [f, setF] = useState<(typeof filters)[number]>("all");
  // search matches the title in every language
  const list = laws.filter((l) => (f === "all" || l.jurisdiction === f) &&
    Object.values(dict).some((d) => `${d[l.title]} ${d[l.category]}`.toLowerCase().includes(q.toLowerCase())));
  return (
    <div className="space-y-5 px-5 pt-6">
      <h1 className="text-2xl font-bold text-primary">{t("library")}</h1>
      <div className="flex items-center gap-3 rounded-full border bg-card px-5 py-3.5">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("lib_search_ph")} className="w-full bg-transparent outline-none" />
      </div>
      <div className="flex gap-2">
        {filters.map((x) => (
          <button key={x} onClick={() => setF(x)} className={`rounded-full border px-4 py-2 text-sm font-medium ${f === x ? "border-primary bg-primary text-primary-foreground" : "bg-card"}`}>{t(x)}</button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{t("texts_found", { n: list.length })}</p>
      <div className="space-y-3">
        {list.map((l) => (
          <Link key={l.id} to="/library/$id" params={{ id: l.id }} className="block rounded-3xl bg-card p-5">
            <div className="flex gap-2 text-xs font-semibold">
              <span className={`rounded-full px-3 py-1 ${l.jurisdiction === "kurdistan" ? "bg-kurdistan/15 text-kurdistan" : "bg-accent/25"}`}>{t(l.jurisdiction)}</span>
              <span className="rounded-full bg-muted px-3 py-1">{t(l.status)}</span>
            </div>
            <p className="mt-3 font-bold">{t(l.title)}</p>
            <p className="mt-2 text-xs text-muted-foreground">{l.year} · {l.articles} {t("articles")} · {t(l.source)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
