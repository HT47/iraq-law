import { Link, useRouterState } from "@tanstack/react-router";
import { Home, BookOpen, MessageCircle, Users } from "lucide-react";

const items = [
  { to: "/", icon: Home, label: "Accueil" },
  { to: "/library", icon: BookOpen, label: "Lois" },
  { to: "/assistant", icon: MessageCircle, label: "Assistant" },
  { to: "/lawyers", icon: Users, label: "Avocats" },
] as const;

export function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-full bg-primary/90 p-1.5 shadow-2xl backdrop-blur">
      {items.map(({ to, icon: Icon, label }) => {
        const active = to === "/" ? path === "/" : path.startsWith(to);
        return (
          <Link key={to} to={to} aria-label={label}
            className={`flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-all ${active ? "bg-card text-foreground" : "text-primary-foreground/70"}`}>
            <Icon className="h-5 w-5" />
            {active && <span>{label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
