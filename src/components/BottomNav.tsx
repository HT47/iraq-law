import { Link, useRouterState } from "@tanstack/react-router";
import { Home, BookOpen, Scale, Users, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n, type Key } from "@/lib/i18n";

const items = [
  { to: "/", icon: Home, label: "nav_home" as Key },
  { to: "/library", icon: BookOpen, label: "nav_laws" as Key },
  { to: "/assistant", icon: Scale, label: "nav_assistant" as Key, center: true },
  { to: "/lawyers", icon: Users, label: "nav_lawyers" as Key },
  { to: "/profile", icon: User, label: "nav_profile" as Key },
] as const;

export function BottomNav() {
  const { t } = useI18n();
  const [photo, setPhoto] = useState<string | null>(null);
  useEffect(() => {
    const load = () => setPhoto(localStorage.getItem("profile_photo"));
    load();
    window.addEventListener("profile-photo", load);
    return () => window.removeEventListener("profile-photo", load);
  }, []);
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-md items-end justify-around rounded-t-3xl border-t bg-card px-2 pb-3 pt-2 shadow-2xl">
      {items.map(({ to, icon: Icon, label, ...rest }) => {
        const active = to === "/" ? path === "/" : path.startsWith(to);
        if ("center" in rest)
          return (
            <Link key={to} to={to} aria-label={t(label)} className="-mt-8 grid h-16 w-16 place-items-center rounded-full bg-navy text-accent ring-4 ring-accent/60 shadow-xl">
              <Icon className="h-7 w-7" />
            </Link>
          );
        return (
          <Link key={to} to={to} className={`flex w-16 flex-col items-center gap-1 text-center text-[11px] font-semibold ${active ? "text-accent" : "text-muted-foreground"}`}>
            {to === "/profile" && photo
              ? <img src={photo} alt="" className={`h-6 w-6 rounded-full object-cover ${active ? "ring-2 ring-accent" : ""}`} />
              : <Icon className={`h-6 w-6 ${active ? "fill-accent/30" : ""}`} />}
            <span className="truncate">{t(label)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
