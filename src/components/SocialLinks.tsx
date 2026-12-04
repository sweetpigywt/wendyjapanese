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

export const LineIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
  </svg>
);

export const WeChatIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z" />
  </svg>
);

export const WhatsAppIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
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
