import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, Scale } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n, type Key } from "@/lib/i18n";

export const Route = createFileRoute("/assistant")({
  head: () => ({ meta: [
    { title: "Assistant juridique — IRAQ LAW 2027" },
    { name: "description", content: "Posez une question de droit irakien ou kurde et obtenez les articles cités." },
    { property: "og:title", content: "Assistant juridique — IRAQ LAW 2027" },
    { property: "og:description", content: "Explications juridiques avec citations." },
  ] }),
  component: Assistant,
});

// bot messages store translation keys so they re-translate when the language changes
type Msg = { role: "user"; text: string } | { role: "bot"; key: Key; refs?: Key[] };

function Assistant() {
  const { t } = useI18n();
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "bot", key: "asst_hello" }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput(""); setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { role: "bot", key: "demo_answer", refs: ["ref1", "ref2"] }]);
      box.current?.focus();
    }, 900);
  };

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col px-5 pt-6">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-full bg-navy text-accent"><Scale className="h-5 w-5" /></div>
        <div><h1 className="font-bold text-primary">{t("asst_title")}</h1><p className="text-xs text-muted-foreground">{t("asst_sub")}</p></div>
      </div>
      <div className="mt-5 flex-1 space-y-3">
        {msgs.map((m, i) => m.role === "user" ? (
          <div key={i} className="ms-auto max-w-[80%] rounded-3xl rounded-ee-md bg-primary px-4 py-3 text-primary-foreground"><p>{m.text}</p></div>
        ) : (
          <div key={i} className="max-w-[90%] text-sm">
            <p>{t(m.key)}</p>
            {m.refs && <div className="mt-2 flex flex-wrap gap-1.5">{m.refs.map((r) => <span key={r} className="rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold">{t(r)}</span>)}</div>}
          </div>
        ))}
        {typing && <p className="animate-pulse text-sm text-muted-foreground">{t("thinking")}</p>}
        {msgs.length === 1 && (
          <div className="space-y-2 pt-4">
            {(["sugg1", "sugg2", "sugg3"] as const).map((s) => <button key={s} onClick={() => send(t(s))} className="block w-full rounded-2xl bg-card p-4 text-start text-sm">{t(s)}</button>)}
          </div>
        )}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="sticky bottom-28 mt-4 flex items-end gap-2 rounded-3xl border bg-card p-2">
        <textarea ref={box} autoFocus rows={1} value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
          placeholder={t("ask_ph")} className="max-h-32 flex-1 resize-none bg-transparent px-3 py-2.5 outline-none" />
        <button aria-label={t("send")} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><ArrowUp className="h-5 w-5" /></button>
      </form>
    </div>
  );
}
