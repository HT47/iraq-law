import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, Bookmark } from "lucide-react";
import { laws } from "@/lib/data";
import { useState } from "react";
import { toast } from "sonner";
import { useI18n, dict } from "@/lib/i18n";

export const Route = createFileRoute("/library/$id")({
  loader: ({ params }) => {
    const law = laws.find((l) => l.id === params.id);
    if (!law) throw notFound();
    return law;
  },
  head: ({ loaderData }) => ({ meta: [
    { title: loaderData ? `${dict.fr[loaderData.title]} — IRAQ LAW 2027` : "Texte introuvable" },
    { name: "description", content: loaderData ? `${dict.fr[loaderData.title]} (${loaderData.year}).` : "" },
    { property: "og:title", content: loaderData ? dict.fr[loaderData.title] : "IRAQ LAW 2027" },
    { property: "og:description", content: "Texte juridique avec source officielle." },
  ] }),
  component: Law,
});

function Law() {
  const { t } = useI18n();
  const l = Route.useLoaderData();
  const [saved, setSaved] = useState(false);
  return (
    <div className="space-y-5 px-5 pt-6">
      <div className="flex items-center justify-between">
        <Link to="/library" search={{ q: undefined }} aria-label={t("back")} className="grid h-11 w-11 place-items-center rounded-full bg-card"><ChevronLeft className="h-5 w-5 rtl:rotate-180" /></Link>
        <button onClick={() => { setSaved(!saved); toast.success(saved ? t("unsaved") : t("saved")); }} aria-label={t("favorite")} className="grid h-11 w-11 place-items-center rounded-full bg-card"><Bookmark className={`h-5 w-5 ${saved ? "fill-accent text-accent" : ""}`} /></button>
      </div>
      <div className="rounded-3xl bg-hero p-6">
        <p className="text-xs font-semibold uppercase tracking-widest">{t(l.jurisdiction)} · {t(l.category)}</p>
        <h1 className="mt-2 text-2xl font-bold">{t(l.title)}</h1>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {([[t("year"), l.year], [t("articles"), l.articles], [t("status"), t(l.status)]] as const).map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-card p-3"><p className="font-bold">{v}</p><p className="text-xs text-muted-foreground">{k}</p></div>
          ))}
        </div>
      </div>
      <div className="rounded-3xl bg-card p-5 text-sm">
        <p className="font-bold">{t("official_source")}</p>
        <p className="mt-1 text-muted-foreground">{t(l.source)}</p>
        <p className="mt-4 font-bold">{t("article_1")}</p>
        <p className="mt-1 text-muted-foreground">{t("article_1_body")}</p>
      </div>
      <Link to="/assistant" className="block rounded-full bg-primary py-4 text-center font-bold text-primary-foreground">{t("explain")}</Link>
    </div>
  );
}
