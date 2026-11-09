import { useState } from "react";
import { X } from "lucide-react";
import { useI18n, LanguagePicker, currentFlag } from "@/lib/i18n";

export function LangButton() {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} aria-label={t("choose_language")} className="grid h-11 w-11 place-items-center rounded-full bg-card shadow">
        <img src={currentFlag(lang)} alt="" width={28} height={28} className="h-7 w-7" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40" onClick={() => setOpen(false)}>
          <div className="w-full max-w-md rounded-t-3xl bg-background p-5 pb-8" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-lg font-bold text-primary">{t("choose_language")}</p>
              <button onClick={() => setOpen(false)} aria-label="close"><X className="h-5 w-5" /></button>
            </div>
            <LanguagePicker onPick={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
