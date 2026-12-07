import { useRef, useState } from "react";
import { useI18n } from "@/i18n/i18n";

type HubCard = {
  href: string;
  title: string;
  desc: string;
  cta: string;
  ctaClass: string;
  titleClass?: string;
  wide?: boolean;
};

const PER_PAGE = 2;

/**
 * First-screen learning-tools hub: category tabs + per-category paging.
 * To add a tool later, just append a card to the matching category below.
 * Cards use a fixed height (sized for the longest title/desc across all
 * languages) with the CTA pinned to the bottom, so every card frame is
 * exactly the same size no matter how its text wraps. The two-column
 * layout only starts at lg: below that the hero column is too narrow
 * for half-width cards and their text would overflow the fixed frame.
 * The lg frame is slightly taller (300px) because the half-width cards
 * are narrowest in that range; from xl up the standard 280px fits.
 */
export const HubTools = () => {
  const { t } = useI18n();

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
          wide: true,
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
          wide: true,
        },
        {
          href: "/verb-trainer/#table",
          title: t.hub.tableTitle,
          desc: t.hub.tableDesc,
          cta: t.hub.tableCta,
          ctaClass: "bg-[#7AC74F] text-ink",
          wide: true,
        },
      ],
    },
  ];

  const [cat, setCat] = useState(0);
  const [page, setPage] = useState(0);
  const touchX = useRef<number | null>(null);

  const cards = categories[cat].cards;
  const pageCount = Math.max(1, Math.ceil(cards.length / PER_PAGE));
  const safePage = Math.min(page, pageCount - 1);
  const pageCards = cards.slice(safePage * PER_PAGE, safePage * PER_PAGE + PER_PAGE);

  const selectCat = (i: number) => {
    setCat(i);
    setPage(0);
  };
  const goPage = (dir: 1 | -1) => {
    setPage((p) => (p + dir + pageCount) % pageCount);
  };

  return (
    <div>
      {/* Category tabs */}
      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Learning tools">
        {categories.map((c, i) => (
          <button
            key={c.label}
            role="tab"
            aria-selected={i === cat}
            onClick={() => selectCat(i)}
            className={`rounded-full border-[3px] border-ink px-4 py-1.5 font-display-zh text-sm font-extrabold shadow-pop-sm transition-transform hover:-translate-y-0.5 ${
              i === cat ? "bg-ink text-pop-yellow" : "bg-white text-ink"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Cards of the current page */}
      <div
        className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null || pageCount <= 1) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 48) goPage(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {pageCards.map((card) => (
          <a
            key={card.href + card.title}
            href={card.href}
            className={`flex h-[280px] flex-col overflow-hidden rounded-[1.2rem] border-4 border-ink bg-white p-5 shadow-pop transition-transform duration-300 hover:-translate-y-1 lg:h-[300px] xl:h-[280px] ${
              card.wide || pageCards.length === 1 ? "lg:col-span-2" : ""
            }`}
          >
            <p className={`font-display-zh text-2xl font-extrabold leading-tight ${card.titleClass ?? "text-ink"}`}>
              {card.title}
            </p>
            <p className="font-display-zh mb-4 mt-2 text-sm font-bold leading-relaxed text-ink/70">{card.desc}</p>
            <span
              className={`mt-auto inline-block self-start rounded-full border-[3px] border-ink ${card.ctaClass} px-5 py-2 font-display-zh text-sm font-extrabold shadow-pop-sm`}
            >
              {card.cta}
            </span>
          </a>
        ))}
      </div>

      {/* Pager (only when the category has more than one page) */}
      {pageCount > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={() => goPage(-1)}
            className="rounded-full border-[3px] border-ink bg-white px-4 py-1.5 font-display-zh text-sm font-extrabold text-ink shadow-pop-sm transition-transform hover:-translate-y-0.5"
          >
            {t.hub.pagerPrev}
          </button>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                aria-label={`Page ${i + 1}`}
                onClick={() => setPage(i)}
                className={`h-2.5 rounded-full border-2 border-ink transition-all ${
                  i === safePage ? "w-6 bg-ink" : "w-2.5 bg-white"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => goPage(1)}
            className="rounded-full border-[3px] border-ink bg-ink px-4 py-1.5 font-display-zh text-sm font-extrabold text-pop-yellow shadow-pop-sm transition-transform hover:-translate-y-0.5"
          >
            {t.hub.pagerNext}
          </button>
        </div>
      )}
    </div>
  );
};
