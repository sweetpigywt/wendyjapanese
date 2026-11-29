import { useI18n } from "@/i18n/i18n";

/** Black marquee strip with the course keywords — classic manga-poster energy. */
export const Ticker = () => {
  const { t } = useI18n();
  const items = [...t.ticker, ...t.ticker];
  return (
    <div className="relative z-10 overflow-hidden border-y-[3px] border-ink bg-ink py-2.5" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center whitespace-nowrap font-display text-sm font-bold tracking-[0.2em] text-pop-yellow"
          >
            <span className="px-5">{item}</span>
            <span className="text-pop-pink">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
