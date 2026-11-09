import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, Bookmark } from "lucide-react";
import { laws } from "@/lib/data";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/library/$id")({
  loader: ({ params }) => {
    const law = laws.find((l) => l.id === params.id);
    if (!law) throw notFound();
    return law;
  },
  head: ({ loaderData }) => ({ meta: [
    { title: loaderData ? `${loaderData.title} — IRAQ LAW 2027` : "Texte introuvable" },
    { name: "description", content: loaderData ? `${loaderData.title} (${loaderData.year}), ${loaderData.jurisdiction}.` : "" },
    { property: "og:title", content: loaderData?.title ?? "IRAQ LAW 2027" },
    { property: "og:description", content: "Texte juridique avec source officielle." },
  ] }),
  component: Law,
});

function Law() {
  const l = Route.useLoaderData();
  const [saved, setSaved] = useState(false);
  return (
    <div className="space-y-5 px-5 pt-6">
      <div className="flex items-center justify-between">
        <Link to="/library" search={{ q: undefined }} aria-label="Retour" className="grid h-11 w-11 place-items-center rounded-full bg-card"><ChevronLeft className="h-5 w-5" /></Link>
        <button onClick={() => { setSaved(!saved); toast.success(saved ? "Retiré des favoris" : "Texte enregistré"); }} aria-label="Enregistrer" className="grid h-11 w-11 place-items-center rounded-full bg-card"><Bookmark className={`h-5 w-5 ${saved ? "fill-accent text-accent" : ""}`} /></button>
      </div>
      <div className="rounded-3xl bg-hero p-6">
        <p className="text-xs font-semibold uppercase tracking-widest">{l.jurisdiction} · {l.category}</p>
        <h1 className="mt-2 text-2xl font-bold">{l.title}</h1>
        <p dir="rtl" className="font-arabic mt-2">{l.ar}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[["Année", l.year], ["Articles", l.articles], ["Statut", l.status]].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-card p-3"><p className="font-bold">{v}</p><p className="text-xs text-muted-foreground">{k}</p></div>
          ))}
        </div>
      </div>
      <div className="rounded-3xl bg-card p-5 text-sm">
        <p className="font-bold">Source officielle</p>
        <p className="mt-1 text-muted-foreground">{l.source}</p>
        <p className="mt-4 font-bold">Article 1</p>
        <p className="mt-1 text-muted-foreground">Le texte intégral sera importé depuis la source officielle. Chaque article affichera sa version en vigueur, ses modifications et sa date.</p>
      </div>
      <Link to="/assistant" className="block rounded-full bg-primary py-4 text-center font-bold text-primary-foreground">Expliquer ce texte avec l'assistant</Link>
    </div>
  );
}
