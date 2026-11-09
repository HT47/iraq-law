import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, Bell } from "lucide-react";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [
    { title: "Notifications — IRAQ LAW 2027" },
    { name: "description", content: "Nouvelles lois, rendez-vous et alertes juridiques." },
    { property: "og:title", content: "Notifications — IRAQ LAW 2027" },
    { property: "og:description", content: "Vos alertes juridiques." },
  ] }),
  component: Notifications,
});

const items = [
  { t: "Nouvelle publication au Journal officiel", d: "Al-Waqai Al-Iraqiya n° 4881", to: "/library" },
  { t: "Amendement au Kurdistan", d: "Statut personnel — loi n° 15 mise à jour", to: "/library" },
  { t: "Rappel de rendez-vous", d: "Consultation avec Shilan Barzani demain", to: "/lawyers" },
] as const;

function Notifications() {
  return (
    <div className="space-y-5 px-5 pt-6">
      <div className="flex items-center gap-3">
        <Link to="/" aria-label="Retour" className="grid h-11 w-11 place-items-center rounded-full bg-card"><ChevronLeft className="h-5 w-5" /></Link>
        <h1 className="text-xl font-bold text-primary">Notifications</h1>
      </div>
      {items.map((n) => (
        <Link key={n.t} to={n.to} className="flex gap-3 rounded-2xl bg-card p-4 shadow-sm">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent/20 text-primary"><Bell className="h-5 w-5" /></span>
          <span><p className="text-sm font-bold">{n.t}</p><p className="text-xs text-muted-foreground">{n.d}</p></span>
        </Link>
      ))}
    </div>
  );
}
