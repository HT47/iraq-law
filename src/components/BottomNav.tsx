import { Link, useRouterState } from "@tanstack/react-router";
import { Home, BookOpen, Scale, Users, User } from "lucide-react";

const items = [
  { to: "/", icon: Home, label: "Accueil" },
  { to: "/library", icon: BookOpen, label: "Lois" },
  { to: "/assistant", icon: Scale, label: "Assistant", center: true },
  { to: "/lawyers", icon: Users, label: "Avocats" },
  { to: "/profile", icon: User, label: "Profil" },
] as const;

export function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-md items-end justify-around rounded-t-3xl border-t bg-card px-2 pb-3 pt-2 shadow-2xl">
      {items.map(({ to, icon: Icon, label, ...rest }) => {
        const active = to === "/" ? path === "/" : path.startsWith(to);
        if ("center" in rest)
          return (
            <Link key={to} to={to} aria-label={label} className="-mt-8 grid h-16 w-16 place-items-center rounded-full bg-navy text-accent ring-4 ring-accent/60 shadow-xl">
              <Icon className="h-7 w-7" />
            </Link>
          );
        return (
          <Link key={to} to={to} className={`flex w-14 flex-col items-center gap-1 text-[11px] font-semibold ${active ? "text-accent" : "text-muted-foreground"}`}>
            <Icon className={`h-6 w-6 ${active ? "fill-accent/30" : ""}`} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
