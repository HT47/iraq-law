import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, Scale } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/assistant")({
  head: () => ({ meta: [
    { title: "Assistant juridique — IRAQ LAW 2027" },
    { name: "description", content: "Posez une question de droit irakien ou kurde et obtenez les articles cités." },
    { property: "og:title", content: "Assistant juridique — IRAQ LAW 2027" },
    { property: "og:description", content: "Explications juridiques avec citations." },
  ] }),
  component: Assistant,
});

type Msg = { role: "user" | "bot"; text: string; refs?: string[] };
const suggestions = ["Âge légal du mariage au Kurdistan ?", "Durée du préavis de licenciement ?", "Comment créer une société à Erbil ?"];

function Assistant() {
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "bot", text: "Bonjour ! Je vous explique le droit fédéral irakien et le droit du Kurdistan, en citant les articles. Ceci n'est pas un avis juridique." }]);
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
      setMsgs((m) => [...m, { role: "bot", text: "Réponse de démonstration : la réponse comparera les dispositions fédérales et celles du Kurdistan, sans les présenter comme interchangeables.", refs: ["Loi n° 188/1959 — art. 7", "Loi KRG n° 15/2008 — art. 3"] }]);
      box.current?.focus();
    }, 900);
  };

  return (
    <div className="flex min-h-[calc(100vh-7rem)] flex-col px-5 pt-6">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground"><Scale className="h-5 w-5" /></div>
        <div><h1 className="font-bold">Assistant juridique</h1><p className="text-xs text-muted-foreground">Fédéral · Kurdistan</p></div>
      </div>
      <div className="mt-5 flex-1 space-y-3">
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "ml-auto max-w-[80%] rounded-3xl rounded-br-md bg-primary px-4 py-3 text-primary-foreground" : "max-w-[90%] text-sm"}>
            <p>{m.text}</p>
            {m.refs && <div className="mt-2 flex flex-wrap gap-1.5">{m.refs.map((r) => <span key={r} className="rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold">{r}</span>)}</div>}
          </div>
        ))}
        {typing && <p className="animate-pulse text-sm text-muted-foreground">Recherche dans les textes…</p>}
        {msgs.length === 1 && (
          <div className="space-y-2 pt-4">
            {suggestions.map((s) => <button key={s} onClick={() => send(s)} className="block w-full rounded-2xl bg-card p-4 text-left text-sm">{s}</button>)}
          </div>
        )}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="sticky bottom-24 mt-4 flex items-end gap-2 rounded-3xl border bg-card p-2">
        <textarea ref={box} autoFocus rows={1} value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
          placeholder="Posez votre question…" className="max-h-32 flex-1 resize-none bg-transparent px-3 py-2.5 outline-none" />
        <button aria-label="Envoyer" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><ArrowUp className="h-5 w-5" /></button>
      </form>
    </div>
  );
}
