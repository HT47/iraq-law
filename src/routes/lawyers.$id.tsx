import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, Heart, Phone, MessageCircle, Star, ChevronsRight, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { lawyers, formatIQD, nextDays } from "@/lib/data";
import { useI18n, dict } from "@/lib/i18n";
import { cityName } from "@/lib/cities";

export const Route = createFileRoute("/lawyers/$id")({
  loader: ({ params }) => {
    const l = lawyers.find((x) => x.id === params.id);
    if (!l) throw notFound();
    return l;
  },
  head: ({ loaderData }) => ({ meta: [
    { title: loaderData ? `${loaderData.name} — Avocat · IRAQ LAW 2027` : "Avocat introuvable" },
    { name: "description", content: loaderData ? `${dict.fr[loaderData.specialty]} — ${cityName(loaderData.city, "fr")}.` : "" },
    { property: "og:title", content: loaderData?.name ?? "IRAQ LAW 2027" },
    { property: "og:description", content: loaderData ? dict.fr[loaderData.specialty] : "" },
  ] }),
  component: Lawyer,
});

const slots = ["09:00", "11:00", "14:00", "16:30"];

function Lawyer() {
  const { t } = useI18n();
  const l = Route.useLoaderData();
  const days = nextDays(t("days"));
  const [day, setDay] = useState(days[1]?.key ?? "");
  const [slot, setSlot] = useState(slots[0] ?? "");
  const [fav, setFav] = useState(false);
  const [booked, setBooked] = useState(false);

  return (
    <div className="space-y-5 px-5 pt-6">
      <div className="flex items-center justify-between">
        <Link to="/lawyers" aria-label={t("back")} className="grid h-11 w-11 place-items-center rounded-full bg-card"><ChevronLeft className="h-5 w-5 rtl:rotate-180" /></Link>
        <p className="font-semibold">{t("lawyer_details")}</p>
        <button onClick={() => setFav(!fav)} aria-label={t("favorite")} className="grid h-11 w-11 place-items-center rounded-full bg-card"><Heart className={`h-5 w-5 ${fav ? "fill-destructive text-destructive" : ""}`} /></button>
      </div>

      <div className="relative h-72 overflow-hidden rounded-3xl bg-hero p-5">
        <img src={l.img} alt={l.name} width={768} height={960} className="absolute -end-6 bottom-0 h-full w-56 object-cover object-top" />
        <div className="relative">
          <p className="flex items-center gap-1 text-xs"><Star className="h-3.5 w-3.5 fill-accent text-accent" />{l.rating} ({t("reviews", { n: l.reviews })})</p>
          <h1 className="mt-2 max-w-[9rem] text-3xl font-bold leading-tight">{l.name}</h1>
          <p className="text-sm text-muted-foreground">{t(l.specialty)}</p>
          <div className="mt-4 flex gap-2">
            <a href="tel:+9640000000" aria-label={t("call")} className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground"><Phone className="h-5 w-5" /></a>
            <Link to="/assistant" aria-label={t("message")} className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground"><MessageCircle className="h-5 w-5" /></Link>
          </div>
          <p dir="ltr" className="mt-4 text-start text-2xl font-bold">{formatIQD(l.price)}</p><p className="text-xs">{t("hour")}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {[[`${l.cases}+`, t("cases")], [t("years", { n: l.years }), t("experience")], [l.languages.length, t("langs_count")]].map(([v, k]) => (
          <div key={k} className="rounded-2xl bg-card p-3"><p className="font-bold">{v}</p><p className="text-xs text-muted-foreground">{k}</p></div>
        ))}
      </div>

      <section className="rounded-3xl bg-card p-5">
        <h2 className="text-lg font-bold">{t("about")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t(l.about)}</p>
        <p className="mt-3 text-xs text-muted-foreground">{t("spoken", { list: l.languages.map((x) => t(x)).join("، ") })}</p>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">{t("choose_slot")}</h2>
        <div className="flex justify-between gap-1.5">
          {days.map((d) => (
            <button key={d.key} onClick={() => setDay(d.key)} className={`flex min-w-0 flex-1 flex-col items-center rounded-full py-3 ${day === d.key ? "bg-accent" : "bg-card"}`}>
              <span className="max-w-full truncate px-0.5 text-[9px] text-muted-foreground">{d.day}</span><span className="text-lg font-bold">{d.num}</span>
            </button>
          ))}
        </div>
        <div dir="ltr" className="mt-3 grid grid-cols-4 gap-2">
          {slots.map((s) => (
            <button key={s} onClick={() => setSlot(s)} className={`rounded-full border py-2 text-sm font-semibold ${slot === s ? "border-primary bg-primary text-primary-foreground" : "bg-card"}`}>{s}</button>
          ))}
        </div>
      </section>

      <button
        onClick={() => { setBooked(true); toast.success(t("booked", { name: l.name, slot })); }}
        className="flex w-full items-center rounded-full bg-primary p-2 text-primary-foreground">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground">{booked ? <Check className="h-5 w-5" /> : <ChevronsRight className="h-5 w-5 rtl:rotate-180" />}</span>
        <span className="flex-1 text-center font-semibold">{booked ? t("sent") : t("book")}</span>
        <ChevronsRight className="me-3 h-5 w-5 opacity-60 rtl:rotate-180" />
      </button>
    </div>
  );
}
