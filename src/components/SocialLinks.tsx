import { Instagram } from "lucide-react";

export const IG_URL = "https://www.instagram.com/jp_hanasensei";
export const TIKTOK_URL = "https://www.tiktok.com/@hanasensei_jp";
export const IG_HANDLE = "@jp_hanasensei";
export const TIKTOK_HANDLE = "@hanasensei_jp";

export const TikTokIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

type SocialLinksProps = {
  variant?: "icons" | "iconsLight";
  className?: string;
};

/** Round icon buttons linking to the overseas Instagram / TikTok accounts. */
export const SocialLinks = ({ variant = "icons", className = "" }: SocialLinksProps) => {
  const base =
    "flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-6";
  const styles =
    variant === "icons"
      ? "border-ink bg-ink text-white hover:bg-pop-pink hover:text-white"
      : "border-white/70 bg-transparent text-white hover:bg-white hover:text-ink";
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <a href={IG_URL} target="_blank" rel="noreferrer" aria-label={`Instagram ${IG_HANDLE}`} className={`${base} ${styles}`}>
        <Instagram className="h-[18px] w-[18px]" />
      </a>
      <a href={TIKTOK_URL} target="_blank" rel="noreferrer" aria-label={`TikTok ${TIKTOK_HANDLE}`} className={`${base} ${styles}`}>
        <TikTokIcon className="h-[17px] w-[17px]" />
      </a>
    </div>
  );
};
