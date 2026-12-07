import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/i18n";

type HubCard = {
  href: string;
  title: string;
  desc: string;
  cta: string;
  ctaClass: string;
  titleClass?: string;
};

/**
 * First-screen learning-tools hub: category tabs, and inside each tab
 * ALL of its tools are shown at once as slim full-width horizontal
 * bars (user's choice 2026-12-08: no paging — everything visible at a
 * glance). Every bar in every tab shares one fixed height per
 * language, sized to the tallest bar's natural content height, so the
 * bars line up uniformly no matter how the text wraps. Heights are
 * per language and per viewport band (narrow screens wrap the text
 * into more lines), measured from the tallest bar's natural height.
 * To add a tool later, just append a card to the matching category.
 */
const CARD_HEIGHT_WIDE: Record<string, number> = { zh: 100, ja: 100, en: 118, fr: 124 };
const CARD_HEIGHT_NARROW: Record<string, number> = { zh: 118, ja: 124, en: 176, fr: 212 };

export const HubTools = () => {
  const { t, lang } = useI18n();
  const [narrow, setNarrow] = useState<boolean>(() => typeof window !== "undefined" && window.innerWidth < 640);
  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 640);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const cardH = (narrow ? CARD_HEIGHT_NARROW[lang] : CARD_HEIGHT_WIDE[lang]) ?? 120;

  const categories: { label: string; cards: HubCard[] }[] = [
    {
      label: t.hub.catGame,
      cards: [
        {
          href: "https://hananihongo.com/learn/",
          title: t.hub.gameTitle,
          desc: t.hub.gameDesc,
          cta: t.hub.gameCta,
          ctaClass: "bg-pop-pink text-white",
        },
      ],
    },
    {
      label: t.hub.catAssess,
      cards: [
        {
          href: "https://hananihongo.com/learn/?tab=jlpt",
          title: t.hub.estTitle,
          desc: t.hub.estDesc,
          cta: t.hub.estCta,
          ctaClass: "bg-[#E60012] text-white",
          titleClass: "text-[#E60012]",
        },
        {
          href: "/vocab-test/",
          title: t.hub.vocabTitle,
          desc: t.hub.vocabDesc,
          cta: t.hub.vocabCta,
          ctaClass: "bg-pop-blue text-ink",
        },
        {
          href: "/mock-exam/",
          title: t.hub.mockTitle,
          desc: t.hub.mockDesc,
          cta: t.hub.mockCta,
          ctaClass: "bg-[#7AC74F] text-ink",
        },
      ],
    },
    {
      label: t.hub.catPractice,
      cards: [
        {
          href: "/verb-trainer/",
          title: t.hub.verbTitle,
          desc: t.hub.verbDesc,
          cta: t.hub.verbCta,
          ctaClass: "bg-pop-yellow text-ink",
        },
        {
          href: "/verb-table/",
          title: t.hub.tableTitle,
          desc: t.hub.tableDesc,
          cta: t.hub.tableCta,
          ctaClass: "bg-[#7AC74F] text-ink",
        },
      ],
    },
  ];

  const [cat, setCat] = useState(0);
  const cards = categories[cat].cards;

  return (
    <div>
      {/* Category tabs */}
      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Learning tools">
        {categories.map((c, i) => (
          <button
            key={c.label}
            role="tab"
            aria-selected={i === cat}
            onClick={() => setCat(i)}
            className={`rounded-full border-[3px] border-ink px-4 py-1.5 font-display-zh text-sm font-extrabold shadow-pop-sm transition-transform hover:-translate-y-0.5 ${
              i === cat ? "bg-ink text-pop-yellow" : "bg-white text-ink"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* All cards of the category, as slim full-width bars */}
      <div className="mt-4 flex flex-col gap-3">
        {cards.map((card) => (
          <a
            key={card.href + card.title}
            href={card.href}
            className="flex items-center gap-3 overflow-hidden rounded-[1.2rem] border-4 border-ink bg-white px-4 py-3 shadow-pop transition-transform duration-300 hover:-translate-y-0.5"
            style={{ height: cardH }}
          >
            <div className="min-w-0 flex-1">
              <p className={`font-display-zh text-lg font-extrabold leading-tight ${card.titleClass ?? "text-ink"}`}>
                {card.title}
              </p>
              <p className="font-display-zh mt-1 text-[13px] font-bold leading-snug text-ink/70">{card.desc}</p>
            </div>
            <span
              className={`inline-block shrink-0 whitespace-nowrap rounded-full border-[3px] border-ink ${card.ctaClass} px-4 py-1.5 font-display-zh text-[13px] font-extrabold shadow-pop-sm`}
            >
              {card.cta}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};
