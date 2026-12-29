import { useI18n } from "@/i18n/i18n";
import { useLocation } from "react-router-dom";

const LABELS: Record<string, [string, string]> = {
  zh: ["🏠 首页", "↑ 顶部"],
  en: ["🏠 Home", "↑ Top"],
  ja: ["🏠 ホーム", "↑ トップ"],
  fr: ["🏠 Accueil", "↑ Haut"],
};

export const BackToTop = () => {
  const { lang } = useI18n() as { lang: string };
  const { pathname } = useLocation();
  if (["/", "/zh", "/en", "/ja", "/fr", "/wendyjapanese"].includes(pathname)) return null;
  const [home, top] = LABELS[lang] ?? LABELS.en;
  const base =
    "rounded-full border-[3px] border-ink px-4 py-2 text-sm font-extrabold shadow-pop-sm transition-transform hover:-translate-y-0.5";
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      <a href="/" className={`${base} bg-pop-yellow text-ink`}>
        {home}
      </a>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`${base} bg-ink text-pop-yellow`}
      >
        {top}
      </button>
    </div>
  );
};
