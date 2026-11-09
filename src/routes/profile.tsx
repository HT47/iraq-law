import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Briefcase, FileText, Bell, Settings, Globe, HelpCircle, Info, LogOut, ChevronRight, Crown, User } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [
    { title: "Mon profil — IRAQ LAW 2027" },
    { name: "description", content: "Rendez-vous, affaires, documents et réglages." },
    { property: "og:title", content: "Mon profil — IRAQ LAW 2027" },
    { property: "og:description", content: "Votre espace juridique personnel." },
  ] }),
  component: Profile,
});

const menu = [
  { icon: Calendar, label: "Mes rendez-vous" },
  { icon: Briefcase, label: "Mes affaires" },
  { icon: FileText, label: "Documents juridiques" },
  { icon: Bell, label: "Notifications", badge: 3 },
  { icon: Settings, label: "Réglages" },
  { icon: Globe, label: "Langue / اللغة", extra: "FR · AR · KU" },
  { icon: HelpCircle, label: "Aide et support" },
  { icon: Info, label: "À propos d'IRAQ LAW 2027" },
];

function Profile() {
  return (
    <div className="space-y-5 px-5 pt-6">
      <h1 className="text-center text-xl font-bold text-primary">Profil</h1>
      <div className="flex flex-col items-center">
        <div className="grid h-24 w-24 place-items-center rounded-full bg-navy text-accent ring-4 ring-accent/50"><User className="h-10 w-10" /></div>
        <p className="mt-3 text-lg font-bold">Invité</p>
        <p className="flex items-center gap-1 text-sm font-semibold text-accent">Membre gratuit <Crown className="h-4 w-4" /></p>
      </div>
      <div className="divide-y rounded-3xl bg-card shadow-sm">
        {menu.map((m) => (
          <button key={m.label} className="flex w-full items-center gap-3 px-5 py-3.5 text-left">
            <m.icon className="h-5 w-5 text-primary" />
            <span className="flex-1 text-sm font-medium">{m.label}</span>
            {m.badge && <span className="grid h-5 w-5 place-items-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">{m.badge}</span>}
            {m.extra && <span className="text-xs text-muted-foreground">{m.extra}</span>}
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
        ))}
      </div>
      <Link to="/" className="flex items-center justify-center gap-2 rounded-full bg-card py-3.5 text-sm font-bold text-destructive shadow-sm"><LogOut className="h-4 w-4" />Déconnexion</Link>
    </div>
  );
}
