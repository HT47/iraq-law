import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useEffect, useRef, useState } from "react";
import { Calendar, Briefcase, FileText, Bell, Settings, Globe, HelpCircle, Info, LogOut, ChevronRight, Crown, User, Camera } from "lucide-react";
import { useI18n, LanguagePicker, languages, type Key } from "@/lib/i18n";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [
    { title: "Mon profil — IRAQ LAW 2027" },
    { name: "description", content: "Rendez-vous, affaires, documents et réglages." },
    { property: "og:title", content: "Mon profil — IRAQ LAW 2027" },
    { property: "og:description", content: "Votre espace juridique personnel." },
  ] }),
  component: Profile,
});

type Item = { icon: typeof User; label: Key; to?: "/lawyers" | "/library" | "/notifications" | "/assistant"; msg?: Key; badge?: number; lang?: true };
const menu: Item[] = [
  { icon: Calendar, label: "m_appointments", to: "/lawyers" },
  { icon: Briefcase, label: "m_cases", to: "/library" },
  { icon: FileText, label: "m_documents", to: "/library" },
  { icon: Bell, label: "notifications", badge: 3, to: "/notifications" },
  { icon: Settings, label: "m_settings", msg: "settings_soon" },
  { icon: Globe, label: "m_language", lang: true },
  { icon: HelpCircle, label: "m_help", to: "/assistant" },
  { icon: Info, label: "m_about", msg: "about_msg" },
];

function Profile() {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [showLang, setShowLang] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => { setPhoto(localStorage.getItem("profile_photo")); }, []);
  const onFile = (f?: File) => {
    if (!f) return;
    const img = new Image();
    img.onload = () => {
      // shrink to 256px so it fits in browser storage
      const c = document.createElement("canvas"); const size = 256;
      const sc = Math.max(size / img.width, size / img.height);
      c.width = c.height = size;
      c.getContext("2d")!.drawImage(img, (size - img.width * sc) / 2, (size - img.height * sc) / 2, img.width * sc, img.height * sc);
      const url = c.toDataURL("image/jpeg", 0.85);
      localStorage.setItem("profile_photo", url); setPhoto(url); window.dispatchEvent(new Event("profile-photo")); toast.success(t("photo_saved"));
    };
    img.src = URL.createObjectURL(f);
  };
  const cur = languages.find((l) => l.code === lang)!;
  return (
    <div className="space-y-5 px-5 pt-6">
      <h1 className="text-center text-xl font-bold text-primary">{t("profile")}</h1>
      <div className="flex flex-col items-center">
        <button onClick={() => fileRef.current?.click()} aria-label={t("change_photo")} className="relative">
          <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-navy text-accent ring-4 ring-accent/50">
            {photo ? <img src={photo} alt={t("guest")} className="h-full w-full object-cover" /> : <User className="h-10 w-10" />}
          </div>
          <span className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-foreground shadow"><Camera className="h-4 w-4" /></span>
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        <p className="mt-3 text-lg font-bold">{t("guest")}</p>
        <p className="flex items-center gap-1 text-sm font-semibold text-accent">{t("free_member")} <Crown className="h-4 w-4" /></p>
      </div>
      <div className="divide-y rounded-3xl bg-card shadow-sm">
        {menu.map((m) => (
          <div key={m.label}>
            <button
              onClick={() => {
                if (m.lang) return setShowLang(!showLang);
                if (m.to) return m.to === "/library" ? navigate({ to: "/library", search: { q: undefined } }) : navigate({ to: m.to });
                if (m.msg) toast(t(m.msg));
              }}
              className="flex w-full items-center gap-3 px-5 py-3.5 text-start">
              <m.icon className="h-5 w-5 text-primary" />
              <span className="flex-1 text-sm font-medium">{t(m.label)}</span>
              {m.badge && <span className="grid h-5 w-5 place-items-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">{m.badge}</span>}
              {m.lang && <img src={cur.flag} alt={cur.name} width={24} height={24} className="h-6 w-6" />}
              <ChevronRight className="h-4 w-4 text-muted-foreground rtl:rotate-180" />
            </button>
            {m.lang && showLang && <div className="px-4 pb-4"><LanguagePicker onPick={() => setShowLang(false)} /></div>}
          </div>
        ))}
      </div>
      <Link to="/" onClick={() => toast(t("logged_out"))} className="flex items-center justify-center gap-2 rounded-full bg-card py-3.5 text-sm font-bold text-destructive shadow-sm"><LogOut className="h-4 w-4 rtl:rotate-180" />{t("logout")}</Link>
    </div>
  );
}
