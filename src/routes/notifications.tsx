import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, Bell } from "lucide-react";
import { useI18n } from "@/lib/i18n";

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
  { t: "n1_t", d: "n1_d", to: "/library" },
  { t: "n2_t", d: "n2_d", to: "/library" },
  { t: "n3_t", d: "n3_d", to: "/lawyers" },
] as const;

function Notifications() {
  const { t } = useI18n();
  return (
    <div className="space-y-5 px-5 pt-6">
      <div className="flex items-center gap-3">
        <Link to="/" aria-label={t("back")} className="grid h-11 w-11 place-items-center rounded-full bg-card"><ChevronLeft className="h-5 w-5 rtl:rotate-180" /></Link>
        <h1 className="text-xl font-bold text-primary">{t("notifications")}</h1>
      </div>
      {items.map((n) => (
        <Link key={n.t} to={n.to} search={n.to === "/library" ? { q: undefined } : (undefined as never)} className="flex gap-3 rounded-2xl bg-card p-4 shadow-sm">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent/20 text-primary"><Bell className="h-5 w-5" /></span>
          <span><p className="text-sm font-bold">{t(n.t)}</p><p className="text-xs text-muted-foreground">{t(n.d)}</p></span>
        </Link>
      ))}
    </div>
  );
}
