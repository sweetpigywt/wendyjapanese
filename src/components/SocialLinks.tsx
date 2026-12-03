import type { ReactNode } from "react";
import { Instagram, Youtube, Facebook } from "lucide-react";
import { useI18n } from "@/i18n/i18n";

export const IG_URL = "https://www.instagram.com/jp_hanasensei";
export const TIKTOK_URL = "https://www.tiktok.com/@hanasensei_jp";
export const IG_HANDLE = "@jp_hanasensei";
export const TIKTOK_HANDLE = "@hanasensei_jp";

export const TikTokIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export const XIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
  </svg>
);

/** Single bold character used as the mark for Chinese platforms without a
 *  simple brand glyph (Douyin / Xiaohongshu / Kuaishou). */
const Glyph = ({ ch, size }: { ch: string; size: number }) => (
  <span
    aria-hidden="true"
    className="inline-flex items-center justify-center font-black leading-none"
    style={{ fontSize: Math.round(size * 0.95) }}
  >
    {ch}
  </span>
);

export type PlatformLink = {
  key: string;
  name: string;
  handle: string;
  url: string;
  icon: (size: number) => ReactNode;
};

const sized = (node: (className: string) => ReactNode) => (size: number) => (
  <span className="inline-flex" style={{ width: size, height: size }}>
    {node("h-full w-full")}
  </span>
);

export const OVERSEAS_PLATFORMS: PlatformLink[] = [
  {
    key: "instagram",
    name: "Instagram",
    handle: IG_HANDLE,
    url: IG_URL,
    icon: (size) => <Instagram style={{ width: size, height: size }} />,
  },
  {
    key: "tiktok",
    name: "TikTok",
    handle: TIKTOK_HANDLE,
    url: TIKTOK_URL,
    icon: sized((c) => <TikTokIcon className={c} />),
  },
  {
    key: "youtube",
    name: "YouTube",
    handle: "@JapaneseTeacherHana",
    url: "https://www.youtube.com/@JapaneseTeacherHana",
    icon: (size) => <Youtube style={{ width: size, height: size }} />,
  },
  {
    key: "x",
    name: "X",
    handle: "@sweetpigywt",
    url: "https://x.com/sweetpigywt",
    icon: sized((c) => <XIcon className={c} />),
  },
  {
    key: "facebook",
    name: "Facebook",
    handle: "Hana Nihongo",
    url: "https://www.facebook.com/profile.php?id=61595070675296",
    icon: (size) => <Facebook style={{ width: size, height: size }} />,
  },
];

export const CN_PLATFORMS: PlatformLink[] = [
  {
    key: "douyin",
    name: "抖音",
    handle: "JP_Teacher_Hana",
    url: "https://www.douyin.com/user/MS4wLjABAAAATKnPZHFUkgDkdLGBR5llkWNcpl5HmQ4SjcvMo91Tbn0",
    icon: (size) => <Glyph ch="抖" size={size} />,
  },
  {
    key: "xiaohongshu",
    name: "小红书",
    handle: "2447596371",
    url: "https://www.xiaohongshu.com/user/profile/65c4bbd8000000001101559e",
    icon: (size) => <Glyph ch="书" size={size} />,
  },
  {
    key: "kuaishou",
    name: "快手",
    handle: "315986074",
    url: "https://www.kuaishou.com/profile/315986074",
    icon: (size) => <Glyph ch="快" size={size} />,
  },
];

/** Chinese pages link the domestic platforms; every other language links
 *  the overseas ones. (WeChat Channels has no public web profile URL.) */
export const platformsForLang = (lang: string): PlatformLink[] =>
  lang === "zh" ? CN_PLATFORMS : OVERSEAS_PLATFORMS;

type SocialLinksProps = {
  variant?: "icons" | "iconsLight";
  className?: string;
};

/** Round icon buttons linking to the platform accounts for the current
 *  site language (domestic platforms for Chinese, overseas otherwise). */
export const SocialLinks = ({ variant = "icons", className = "" }: SocialLinksProps) => {
  const { lang } = useI18n();
  const platforms = platformsForLang(lang);
  const base =
    "flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-6";
  const styles =
    variant === "icons"
      ? "border-ink bg-ink text-white hover:bg-pop-pink hover:text-white"
      : "border-white/70 bg-transparent text-white hover:bg-white hover:text-ink";
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {platforms.map((p) => (
        <a
          key={p.key}
          href={p.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${p.name} ${p.handle}`}
          className={`${base} ${styles}`}
        >
          {p.icon(18)}
        </a>
      ))}
    </div>
  );
};
