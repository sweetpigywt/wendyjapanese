import { useEffect, useRef, useState } from "react";
import {
  Award,
  BookOpen,
  Mic,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Globe2,
  Star,
  Menu,
  Wallet,
  ShoppingBag,
  CalendarCheck,
  LayoutGrid,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Ticker } from "@/components/Ticker";
import { CountUp } from "@/components/CountUp";
import { SocialLinks, platformsForLang, LineIcon, WeChatIcon, WhatsAppIcon, GmailIcon } from "@/components/SocialLinks";

import { useI18n } from "@/i18n/i18n";
import senseiPhoto from "@/assets/senseiPhoto";
import senseiCartoon from "@/assets/senseiCartoon";
import wechatQr from "@/assets/wechat-qr.jpg";
import whatsappQr from "@/assets/whatsapp-qr.jpg";
import hanaLogo from "@/assets/hana-logo.svg";
import { textbookCover } from "@/assets/textbookCover";

const credentialIcons = [Award, GraduationCap, Globe2, Star];
const featureIcons = [BookOpen, Mic, Sparkles];
const featureBars = ["bg-pop-pink", "bg-pop-blue", "bg-pop-yellow"];
const chipColors = ["bg-pop-pink text-white", "bg-pop-blue text-ink", "bg-pop-yellow text-ink"];

const Eyebrow = ({ children, color = "bg-pop-blue" }: { children: React.ReactNode; color?: string }) => (
  <span
    className={`inline-block -rotate-1 border-[2.5px] border-ink ${color} px-3.5 py-1.5 font-display text-xs font-bold tracking-[0.25em] text-ink shadow-pop-sm`}
  >
    {children}
  </span>
);

const Bubble = ({
  text,
  className = "",
  delay = "0.3s",
  bg = "bg-white",
}: {
  text: string;
  className?: string;
  delay?: string;
  bg?: string;
}) => (
  <div className={`pointer-events-none absolute z-20 animate-pop-in opacity-0 ${className}`} style={{ animationDelay: delay }}>
    <div className={`relative rounded-2xl border-[3px] border-ink ${bg} px-4 py-2 font-display text-base font-extrabold text-ink shadow-pop-sm md:text-lg`}>
      {text}
      <span className={`absolute -bottom-[10px] left-7 h-4 w-4 rotate-45 border-b-[3px] border-r-[3px] border-ink ${bg}`} />
    </div>
  </div>
);

// Hero title: one line per row at any width. Font size is set in cqw units
// relative to the hero column (the h1's wrapper carries
// container-type: inline-size), scaled per language so the longest line
// always fits on a single line, as large as possible, capped at the
// original design size (3.75rem). Values measured against the real font:
// zh <= 16.2, en <= 7.5, ja <= 9.0, fr <= 5.9 cqw.
const heroTitleFontSize: Record<string, string> = {
  ja: "min(8.6cqw, 3.75rem)",
  zh: "min(13cqw, 3.75rem)",
  en: "min(7.2cqw, 3.75rem)",
  fr: "min(5.7cqw, 3.75rem)",
};


// Textbook animation on the book banner: zh visitors get the Chinese
// version, en/ja/fr the English version (both scheduled on YouTube).
const TEXTBOOK_VIDEO_EN_URL = "https://youtube.com/shorts/TAUtyhlY0SY";
const TEXTBOOK_VIDEO_ZH_URL = "https://youtube.com/shorts/WvQDGHxjwAs";

// --- Homepage FX (2026-12-21, template library id25) ---
// 1) Mobile-only hero: press-and-hold expands a circular mask from the
//    finger, swapping only the background (mint pop dots); content stays
//    Hana Nihongo as-is. Desktop (>=769px) is untouched: overlay hidden
//    and handlers no-op. 2) Book peel in #books: drag / slider / tap to
//    fan cover / inner page / contents apart, reverse to close.
const fxLabels: Record<string, { cover: string; inner: string; toc: string; hint: string; closed: string; open: string }> = {
  zh: { cover: "封面层", inner: "内页层", toc: "目录层", hint: "拖动这本书，或拉下面滑杆：层层展开", closed: "合拢", open: "层层展开" },
  en: { cover: "Cover", inner: "Inner page", toc: "Contents", hint: "Drag the book, or pull the slider: peel it open layer by layer", closed: "Closed", open: "Peel open" },
  ja: { cover: "表紙", inner: "中ページ", toc: "目次", hint: "本をドラッグ、またはスライダーを引いて一枚ずつ開こう", closed: "閉じる", open: "開く" },
  fr: { cover: "Couverture", inner: "Page intérieure", toc: "Sommaire", hint: "Glissez le livre, ou tirez le curseur : feuilletez couche par couche", closed: "Fermé", open: "Ouvrir" },
};


// --- Sakubun writing-check promo (2026-12-23) ---
// Free AI red-pen check at /sakubun/<lang>.html (static pages in public/,
// Cloudflare Worker proxy, 3 checks/IP/day). Card sits below Books/Social.
const sakubunLabels: Record<string, { badge: string; title: string; body: string; points: string; cta: string }> = {
  zh: { badge: "免费 · 每天3次", title: "日语作文批改 · 赤ペンコーチ", body: "贴上你的作文，不代写、只挑最该改的一点：写得好的地方、最优先修改点、阿花老师的评语。", points: "JLPT N5–N1 / 志望理由书 / 自由作文 · 最多800字 · 不保存、不公开", cta: "免费批改我的作文" },
  en: { badge: "Free · 3 checks a day", title: "Japanese Writing Check · Red-Pen Coach", body: "Paste your essay — we don't rewrite it for you. You get what works, the one thing to fix first, and a note from Hana-sensei.", points: "JLPT N5–N1 / Statement of Purpose / Free Writing · Up to 800 characters · Not stored, not published", cta: "Check my writing for free" },
  ja: { badge: "無料 · 1日3回まで", title: "作文チェック · 赤ペンコーチ", body: "作文を貼るだけ。代わりに書き直しません。良かったところ、いちばん直すべき一点、花先生のコメントをお伝えします。", points: "JLPT N5–N1／志望理由書／自由作文 · 最大800字 · 保存・公開しません", cta: "無料でチェックする" },
  fr: { badge: "Gratuit · 3 corrections par jour", title: "Correction d'écriture · Coach au stylo rouge", body: "Collez votre texte : nous ne réécrivons pas à votre place. Vous recevez ce qui fonctionne, le point à corriger en priorité et le mot de Hana-sensei.", points: "JLPT N5–N1 / Lettre de motivation / Expression libre · 800 caractères maximum · Ni conservé, ni publié", cta: "Corriger mon texte gratuitement" },
};

// --- Playground hub (2026-12-23): nav entry after Features, static
// 4-language pages in public/playground/ collecting game / assessment /
// practice / writing-check tools. ---
const playgroundNav: Record<string, string> = {
  zh: "阿花大闯关",
  en: "Adventure Park",
  ja: "大冒険パーク",
  fr: "Parc d'aventure",
};

// --- Adventure Park promo video (2026-12-24): replaces the hero
// HubTools test area (user direction). zh interface embeds the JP/ZH
// cut, en/ja/fr the JP/EN cut; CTA links to the playground page. ---
const promoLabels: Record<string, { title: string; cta: string }> = {
  zh: { title: "阿花大闯关 · 30秒宣传片", cta: "进入阿花大闯关 →" },
  en: { title: "Hana's Adventure Park · 30s trailer", cta: "Enter the Adventure Park →" },
  ja: { title: "花先生の大冒険パーク · 30秒CM", cta: "大冒険パークへ →" },
  fr: { title: "Parc d'aventure de Hana · bande-annonce 30 s", cta: "Entrer dans le parc →" },
};
const PROMO_VIDEO_ZH = "SFbwu6HQf4w";
const PROMO_VIDEO_EN = "LbNKkeYQWms";

const fxCss = `
.fx-hero-bg{display:none}
@media (max-width:768px){
  .fx-hero{-webkit-touch-callout:none}
  .fx-hero-bg{display:block;position:absolute;inset:0;z-index:1;pointer-events:none;
    background-color:#8FBFB2;
    background-image:radial-gradient(rgba(255,255,255,.55) 3px,transparent 3.5px),radial-gradient(rgba(255,93,143,.35) 3px,transparent 3.5px);
    background-size:34px 34px,34px 34px;background-position:0 0,17px 17px;
    clip-path:circle(0px at 50% 50%);transition:clip-path .65s cubic-bezier(.22,.9,.3,1)}
}
.fx-book-stage{touch-action:pan-y;cursor:grab}
.fx-book-stage:active{cursor:grabbing}
.fx-book-layer{will-change:transform}
.fx-range{-webkit-appearance:none;appearance:none;height:14px;border:3px solid #121212;border-radius:999px;
  background:linear-gradient(90deg,#FF5D8F var(--fxp,0%),#fff var(--fxp,0%));outline:none}
.fx-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:34px;height:34px;border-radius:50%;
  border:3px solid #121212;background:#FFD800;box-shadow:3px 3px 0 #121212;cursor:pointer}
.fx-range::-moz-range-thumb{width:28px;height:28px;border-radius:50%;border:3px solid #121212;background:#FFD800;box-shadow:3px 3px 0 #121212;cursor:pointer}
.fx-tilt{transition:transform .3s cubic-bezier(.2,1.4,.4,1)}
.fx-tilt:hover{transform:translateY(-6px) scale(1.02) rotate(-.6deg)}
.fx-navlink{position:relative}
.fx-navlink::after{content:"";position:absolute;left:0;bottom:-4px;height:3px;width:100%;border-radius:99px;background:#FF5D8F;transform:scaleX(0);transform-origin:left;transition:transform .25s ease}
.fx-navlink:hover::after{transform:scaleX(1)}
.fx-sheet-nav a{animation:fx-menu-in .45s cubic-bezier(.2,1.2,.4,1) both}
.fx-sheet-nav a:nth-child(2){animation-delay:.05s}.fx-sheet-nav a:nth-child(3){animation-delay:.1s}
.fx-sheet-nav a:nth-child(4){animation-delay:.15s}.fx-sheet-nav a:nth-child(5){animation-delay:.2s}
.fx-sheet-nav a:nth-child(6){animation-delay:.25s}.fx-sheet-nav a:nth-child(7){animation-delay:.3s}.fx-sheet-nav a:nth-child(8){animation-delay:.35s}
@keyframes fx-menu-in{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}
.fx-sakubun-card{transition:transform .25s cubic-bezier(.2,1.4,.4,1)}
.fx-sakubun-card:hover{transform:scale(1.02) rotate(-.5deg)}
.fx-sakubun-badge{animation:fx-badge-pop .5s cubic-bezier(.2,1.6,.4,1) both}
@keyframes fx-badge-pop{40%{transform:scale(1.18) rotate(-3deg)}}
@media (prefers-reduced-motion:reduce){
  .fx-sakubun-card{transition:none}
  .fx-sakubun-badge{animation:none}
  .fx-tilt,.fx-navlink::after{transition:none}
  .fx-sheet-nav a{animation:none}
  .fx-hero-bg{transition:none}
  .fx-book-layer{transition:none !important}
}
`;

const BookPeel = ({ t, lang }: { t: any; lang: string }) => {
  const L = fxLabels[lang] ?? fxLabels.en;
  const [prog, setProg] = useState(0);
  const [anim, setAnim] = useState(false);
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null);
  const spread = 112;
  const layer = (dx: number, dy: number, rot: number): React.CSSProperties => ({
    transform: `translate(${dx * prog}px, ${dy * prog}px) rotate(${rot * prog}deg)`,
    transition: anim ? "transform .7s cubic-bezier(.22,.9,.3,1)" : "none",
  });
  const labelCls = "absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-ink px-3 py-0.5 font-display-zh text-xs font-extrabold text-pop-yellow";
  const labelStyle: React.CSSProperties = { opacity: Math.min(1, Math.max(0, (prog - 0.25) / 0.45)) };
  return (
    <div className="mx-auto mb-14 max-w-xl">
      <div
        className="fx-book-stage relative mx-auto h-[360px] w-[min(248px,58vw)] select-none"
        style={{ transform: `scale(${1 - prog * 0.26})` }}
        role="button"
        tabIndex={0}
        aria-label={L.hint}
        onPointerDown={(e) => { setAnim(false); drag.current = { x: e.clientX, start: prog, moved: false }; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); }}
        onPointerMove={(e) => { if (!drag.current) return; const dx = e.clientX - drag.current.x; if (Math.abs(dx) > 6) drag.current.moved = true; setProg(Math.min(1, Math.max(0, drag.current.start + dx / 260))); }}
        onPointerUp={() => { if (drag.current && !drag.current.moved) { setAnim(true); setProg((v) => (v > 0.5 ? 0 : 1)); } drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setAnim(true); setProg((v) => (v > 0.5 ? 0 : 1)); } }}
      >
        {/* contents layer (right) */}
        <div className="fx-book-layer absolute inset-0 overflow-hidden rounded-[1.2rem] border-4 border-ink bg-white p-5 shadow-pop" style={layer(spread, 30, 8)}>
          <p className="font-display-zh text-sm font-extrabold tracking-widest text-ink/50">{L.toc}</p>
          <ul className="mt-4 space-y-3 font-display-zh text-sm font-bold leading-snug text-ink">
            <li>{t.books.b1Title}</li>
            <li>{t.books.b2Title}</li>
            <li>{t.books.b3Title}</li>
          </ul>
          <span className={labelCls} style={labelStyle}>{L.toc}</span>
        </div>
        {/* inner page layer (center) */}
        <div className="fx-book-layer absolute inset-0 overflow-hidden rounded-[1.2rem] border-4 border-ink bg-[#FFF8E1] p-5 shadow-pop" style={layer(0, 8, 1.5)}>
          <p className="font-display-zh text-sm font-extrabold tracking-widest text-ink/50">{L.inner}</p>
          <p className="mt-4 text-sm font-medium leading-relaxed text-ink/80">{t.books.b1Desc}</p>
          <p className="mt-4 font-display-zh text-base font-extrabold text-[#E60012]">{t.books.b1Price}</p>
          <span className={labelCls} style={labelStyle}>{L.inner}</span>
        </div>
        {/* cover layer (left) */}
        <div className="fx-book-layer absolute inset-0 overflow-hidden rounded-[1.2rem] border-4 border-ink bg-pop-yellow p-5 shadow-pop-lg" style={layer(-spread, -30, -8)}>
          <span className="w-fit rounded-full border-2 border-ink bg-ink px-3 py-1 font-display-zh text-xs font-extrabold text-pop-yellow">{t.books.status}</span>
          <p className="mt-6 font-display-zh text-2xl font-extrabold leading-snug text-ink">{t.books.b1Title}</p>
          <p className="mt-3 text-xs font-bold tracking-wider text-ink/60">{t.books.bannerKicker}</p>
          <div className="absolute bottom-12 left-5 right-5 flex items-end justify-between" aria-hidden="true">
            <span className="block h-10 w-16 rounded-t-full border-[3px] border-ink bg-white" />
            <span className="block h-14 w-3 border-[3px] border-ink bg-[#E60012]" />
            <span className="block h-8 w-8 rounded-full border-[3px] border-ink bg-pop-pink" />
          </div>
          <span className={labelCls} style={labelStyle}>{L.cover}</span>
        </div>
      </div>
      <div className="mt-8 flex items-center gap-3">
        <span className="shrink-0 font-display-zh text-xs font-extrabold text-ink/60">{L.closed}</span>
        <input
          type="range" min={0} max={1000} value={Math.round(prog * 1000)} aria-label={L.hint}
          className="fx-range w-full"
          style={{ ["--fxp" as any]: `${prog * 100}%` }}
          onChange={(e) => { setAnim(false); setProg(Number(e.target.value) / 1000); }}
        />
        <span className="shrink-0 font-display-zh text-xs font-extrabold text-ink/60">{L.open}</span>
      </div>
      <p className="mt-3 text-center font-display-zh text-sm font-bold text-ink/60">{L.hint}</p>
    </div>
  );
};

const Index = () => {
  const { t, lang } = useI18n();
  const [qrOpen, setQrOpen] = useState<null | "wechat" | "whatsapp">(null);
  const [photoFlipped, setPhotoFlipped] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setPhotoFlipped((f) => !f), 4000);
    return () => clearInterval(id);
  }, []);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroPress = (e: React.PointerEvent) => {
    if (!window.matchMedia("(max-width: 768px)").matches) return;
    if ((e.target as HTMLElement).closest("a,button,iframe,input,select,textarea")) return;
    const el = heroBgRef.current; if (!el) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    el.style.clipPath = `circle(160% at ${e.clientX - r.left}px ${e.clientY - r.top}px)`;
  };
  const heroRelease = () => { const el = heroBgRef.current; if (el) el.style.clipPath = "circle(0px at 50% 50%)"; };

  const navLinks = (
    <>
      <a href="#about" className="fx-navlink whitespace-nowrap transition-colors hover:text-pop-pink">{t.nav.about}</a>
      <a href="#features" className="fx-navlink whitespace-nowrap transition-colors hover:text-pop-pink">{t.nav.features}</a>
      <a href={`/playground/${["zh", "en", "ja", "fr"].includes(lang) ? lang : "en"}.html`} className="fx-navlink whitespace-nowrap transition-colors hover:text-pop-pink">{playgroundNav[lang] ?? playgroundNav.en}</a>
      <a href="#path" className="fx-navlink whitespace-nowrap transition-colors hover:text-pop-pink">{t.nav.path}</a>
      <Link to="/courses" className="fx-navlink whitespace-nowrap transition-colors hover:text-pop-pink">{t.nav.courses}</Link>
      <a href="#contact" className="fx-navlink whitespace-nowrap transition-colors hover:text-pop-pink">{t.nav.contact}</a>
      <Link to="/booking" className="fx-navlink whitespace-nowrap transition-colors hover:text-pop-pink">{t.booking.nav}</Link>
      <Link to="/buy" className="fx-navlink whitespace-nowrap transition-colors hover:text-pop-pink">{t.buy.nav}</Link>
    </>
  );

  return (
    <div className="washi-bg relative min-h-screen text-foreground">
      <style>{fxCss}</style>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
          <a href="#" className="flex shrink-0 items-center gap-2.5">
            <img
              src={hanaLogo}
              alt="Hana Nihongo logo"
              width={38}
              height={38}
              className="h-[38px] w-[38px] rounded-[10px] border-[2.5px] border-ink bg-pop-yellow object-contain p-0.5 shadow-pop-sm"
            />
            <span className="font-display text-lg font-extrabold tracking-wide text-ink">Hana Nihongo</span>
          </a>
          <nav className="hidden flex-nowrap items-center gap-4 text-[13px] font-bold text-ink lg:flex xl:gap-6 xl:text-sm">{navLinks}</nav>
          <div className="flex shrink-0 items-center gap-3">
            <SocialLinks variant="icons" className="hidden 2xl:flex" />
            <LanguageSwitcher variant="header" />
            <Button
              asChild
              className="hidden border-[2.5px] border-ink bg-ink font-display font-bold text-pop-yellow shadow-pop-sm transition-transform hover:-translate-y-0.5 hover:bg-ink md:inline-flex"
            >
              <Link to="/booking">{t.nav.trial} <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 border-l-[3px] border-ink">
                <nav className="fx-sheet-nav mt-8 flex flex-col gap-4 text-base font-bold text-ink">{navLinks}</nav>
                <Button asChild className="mt-6 w-full border-[2.5px] border-ink bg-ink font-display font-bold text-pop-yellow shadow-pop-sm">
                  <Link to="/booking">{t.nav.trial} <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
                <SocialLinks variant="icons" className="mt-6" />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="fx-hero relative overflow-hidden border-b-[3px] border-ink bg-pop-yellow" onPointerDown={heroPress} onPointerUp={heroRelease} onPointerCancel={heroRelease} onPointerLeave={heroRelease}>
        <div ref={heroBgRef} className="fx-hero-bg" aria-hidden="true" />
        <div className="halftone pointer-events-none absolute inset-0" />
        <div className="text-outline pointer-events-none absolute -right-6 top-6 hidden select-none font-display text-[11rem] font-extrabold leading-none opacity-40 xl:block">
          日本語
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-12 md:px-6 md:pb-24 md:pt-16">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <Reveal>
              <p className="mb-6 inline-flex -rotate-1 items-center gap-2 rounded-full border-[2.5px] border-ink bg-white px-4 py-1.5 font-display text-xs font-bold tracking-[0.2em] text-ink shadow-pop-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-pop-pink" />
                {t.hero.welcome}
              </p>
              <div style={{ containerType: "inline-size" }} className="w-full">
                <h1 className="whitespace-nowrap font-display font-extrabold leading-[1.08] text-ink" style={{ fontSize: heroTitleFontSize[lang] ?? heroTitleFontSize.en }}>
                  {t.hero.title1}
                  <br />
                  <span className="mt-3 inline-block -rotate-1 whitespace-nowrap border-[3px] border-ink bg-ink px-3 py-1 text-pop-yellow shadow-pop">
                    {t.hero.title2}
                  </span>
                </h1>
              </div>
              <p className="mt-7 max-w-md whitespace-pre-line text-base font-medium leading-relaxed text-ink/70 md:text-lg">
                {t.hero.subtitle}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button
                  size="lg"
                  asChild
                  className="border-[3px] border-ink bg-pop-pink font-display text-base font-extrabold text-white shadow-pop transition-transform hover:-translate-y-0.5 hover:bg-pop-pink"
                >
                  <Link to="/booking">{t.hero.ctaPrimary}</Link>
                </Button>
                <Button
                  size="lg"
                  asChild
                  className="border-[3px] border-ink bg-white font-display text-base font-extrabold text-ink shadow-pop transition-transform hover:-translate-y-0.5 hover:bg-white"
                >
                  <a href="#path">{t.hero.ctaSecondary}</a>
                </Button>
              </div>

              {/* Portal quick entries */}
              <div className="mt-8 flex flex-wrap gap-2.5">
                <Link to="/courses" className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 text-xs font-bold text-ink transition-transform hover:-translate-y-0.5">
                  <LayoutGrid className="h-3.5 w-3.5" /> {t.courses.nav}
                </Link>
                <Link to="/booking" className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 text-xs font-bold text-ink transition-transform hover:-translate-y-0.5">
                  <CalendarCheck className="h-3.5 w-3.5" /> {t.booking.nav}
                </Link>
                <Link to="/payments" className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 text-xs font-bold text-ink transition-transform hover:-translate-y-0.5">
                  <Wallet className="h-3.5 w-3.5" /> {t.payments.nav}
                </Link>
                <Link to="/buy" className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 text-xs font-bold text-ink transition-transform hover:-translate-y-0.5">
                  <ShoppingBag className="h-3.5 w-3.5" /> {t.buy.nav}
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-10 flex flex-wrap gap-4">
                <div className="fx-tilt rounded-2xl border-[3px] border-ink bg-white px-5 py-3 shadow-pop-sm">
                  <div className="font-display text-3xl font-extrabold text-ink">
                    <CountUp end={98} suffix="%" />
                  </div>
                  <div className="text-xs font-bold tracking-wider text-ink/60">{t.hero.stat2Label}</div>
                </div>
                <div className="fx-tilt rounded-2xl border-[3px] border-ink bg-white px-5 py-3 shadow-pop-sm">
                  <div className="font-display text-3xl font-extrabold text-ink">{t.subjects.seniorityValue}</div>
                  <div className="text-xs font-bold tracking-wider text-ink/60">{t.subjects.seniority}</div>
                </div>
                <div className="fx-tilt rounded-2xl border-[3px] border-ink bg-white px-5 py-3 shadow-pop-sm">
                  <div className="font-display text-3xl font-extrabold text-ink">{t.hero.stat1Value}</div>
                  <div className="text-xs font-bold tracking-wider text-ink/60">{t.hero.stat1Label}</div>
                </div>
              </div>

              {/* Adventure Park promo video (replaces HubTools test area) */}
              <div className="mt-8 max-w-md">
                <div className="mx-auto w-[min(340px,88vw)] overflow-hidden rounded-[1.4rem] border-4 border-ink bg-ink shadow-pop sm:mx-0">
                  <div className="relative aspect-[9/16]">
                    <iframe
                      src={`https://www.youtube.com/embed/${lang === "zh" ? PROMO_VIDEO_ZH : PROMO_VIDEO_EN}?rel=0&modestbranding=1`}
                      title={(promoLabels[lang] ?? promoLabels.en).title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  </div>
                </div>
                <div className="text-center sm:text-left">
                  <a
                    href={`/playground/${["zh", "en", "ja", "fr"].includes(lang) ? lang : "en"}.html`}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border-[3px] border-ink bg-pop-yellow px-5 py-2.5 font-display text-sm font-extrabold text-ink shadow-pop transition-transform hover:-translate-y-0.5"
                  >
                    {(promoLabels[lang] ?? promoLabels.en).cta}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="relative mx-auto max-w-md md:max-w-none">
                <Bubble text={t.hero.bubbles[0]} className="-left-2 top-4 -rotate-6 md:-left-8" delay="0.35s" />
                <Bubble text={t.hero.bubbles[1]} className="-right-1 top-[38%] rotate-3 md:-right-5" delay="0.6s" bg="bg-pop-yellow" />
                <Bubble text={t.hero.bubbles[2]} className="bottom-16 left-4 rotate-2 md:left-10" delay="0.85s" bg="bg-pop-blue" />
                <div className="relative rotate-1 rounded-[1.4rem] border-4 border-ink bg-white p-2 shadow-pop-lg transition-transform duration-300 hover:rotate-0">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink">
                    <iframe
                      src="https://www.youtube.com/embed/gRXVPGAqbFg?rel=0&modestbranding=1"
                      title={t.hero.videoTitle}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  </div>
                  <img
                    src={hanaLogo}
                    alt="Hana Nihongo logo"
                    loading="lazy"
                    width={48}
                    height={48}
                    className="absolute right-4 top-4 h-12 w-12 rotate-6 rounded-[10px] border-2 border-ink bg-white object-contain p-0.5"
                  />
                </div>
                <p className="mt-4 text-center font-display text-xs font-bold tracking-[0.2em] text-ink/70">
                  {t.hero.videoTitle} · {t.hero.videoSub}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* New book entry (replaces the former JLPT estimator banner slot) */}
      <section className="relative z-10 border-b-[3px] border-ink bg-white py-10 md:py-12">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal>
            <div className="-rotate-1 rounded-[1.4rem] border-4 border-ink bg-pop-yellow p-6 shadow-pop-lg transition-transform duration-300 hover:rotate-0 md:p-8">
              <div className="flex flex-col items-center gap-6 md:flex-row md:gap-8">
                <a
                  href={lang === "zh" ? TEXTBOOK_VIDEO_ZH_URL : TEXTBOOK_VIDEO_EN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.books.bannerVideoAria}
                  className="group relative block w-36 shrink-0 -rotate-2 transition-transform duration-300 hover:rotate-0 md:w-44"
                >
                  <span className="relative block aspect-[9/16] overflow-hidden rounded-2xl border-4 border-ink bg-white shadow-pop">
                    <img
                      src={textbookCover}
                      alt=""
                      loading="lazy"
                      width={360}
                      height={640}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-ink bg-pop-pink text-white shadow-pop transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </span>
                  </span>
                  <span className="mt-3 block text-center font-display-zh text-sm font-extrabold text-ink">
                    {t.books.bannerVideoCaption}
                  </span>
                </a>
                <a href="#books" className="block flex-1 text-center md:text-left">
                  <p className="font-display-zh text-3xl font-extrabold leading-tight text-[#E60012] md:text-5xl">
                    {t.books.bannerTitle}
                  </p>
                  <p className="mt-3 font-display-zh text-base font-bold text-ink md:text-xl">
                    {t.books.bannerDesc}
                  </p>
                  <p className="mt-1 text-xs font-bold tracking-wider text-ink/60">
                    {t.books.bannerKicker}
                  </p>
                  <span className="mt-5 inline-block rounded-full border-[3px] border-ink bg-pop-pink px-6 py-2.5 font-display-zh text-base font-extrabold text-white shadow-pop">
                    {t.books.bannerCta}
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Ticker />

      {/* About */}
      <section id="about" className="relative z-10 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 md:grid-cols-[auto_1fr] md:px-6">
          <Reveal>
            <div className="relative mx-auto w-fit">
              <div className="absolute -right-4 -top-4 z-20 rotate-6 animate-float-y rounded-full border-[3px] border-ink bg-pop-pink px-3.5 py-1.5 font-display text-xs font-extrabold text-white shadow-pop-sm">
                N1 満点！
              </div>
              <button
                type="button"
                onClick={() => setPhotoFlipped((f) => !f)}
                onMouseEnter={() => setPhotoFlipped(true)}
                onMouseLeave={() => setPhotoFlipped(false)}
                aria-label="Flip teacher photo"
                className="relative block h-72 w-72 -rotate-1 cursor-pointer [perspective:1200px] md:h-80 md:w-80"
              >
                <span
                  className="relative block h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
                  style={{ transform: photoFlipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
                >
                  <img
                    src={senseiPhoto}
                    alt="Hana Nihongo"
                    width={320}
                    height={320}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full rounded-[1.4rem] border-4 border-ink object-cover shadow-pop-pink [backface-visibility:hidden]"
                    style={{ objectPosition: "center 30%" }}
                  />
                  <img
                    src={senseiCartoon}
                    alt="Hana Nihongo cartoon"
                    width={320}
                    height={320}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full rounded-[1.4rem] border-4 border-ink object-cover shadow-pop-pink [backface-visibility:hidden]"
                    style={{ transform: "rotateY(180deg)" }}
                  />
                </span>
              </button>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <Eyebrow color="bg-pop-yellow">{t.about.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-snug text-ink md:text-[2.6rem] md:leading-tight">
              {t.about.title1}
              <br />
              {t.about.title2}
            </h2>
            <p className="mt-5 max-w-xl font-medium leading-relaxed text-ink/70">{t.about.bio}</p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {t.about.credentials.map((label, i) => {
                const Icon = credentialIcons[i];
                return (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-2xl border-[3px] border-ink bg-white p-4 shadow-pop-sm transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-pop-yellow text-ink">
                      <Icon className="h-5 w-5" strokeWidth={2.2} />
                    </div>
                    <span className="text-sm font-bold text-ink">{label}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 border-t-[3px] border-ink bg-white py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal>
            <div className="mb-14 text-center">
              <Eyebrow>{t.features.eyebrow}</Eyebrow>
              <h2 className="mt-5 font-display text-3xl font-extrabold text-ink md:text-4xl">{t.features.title}</h2>
              <p className="mx-auto mt-4 max-w-xl font-medium text-ink/60">{t.features.subtitle}</p>
            </div>
          </Reveal>
          <div className="grid gap-7 md:grid-cols-3">
            {t.features.items.map((f, i) => {
              const Icon = featureIcons[i];
              return (
                <Reveal key={f.title} delay={i * 120}>
                  <Card className="group relative h-full overflow-hidden rounded-[1.4rem] border-[3px] border-ink bg-white p-8 pt-10 shadow-pop transition-all duration-300 hover:-translate-y-1.5 hover:shadow-pop-lg">
                    <div className={`absolute left-0 top-0 h-3.5 w-full ${featureBars[i]}`} />
                    <div className="absolute -right-1 top-5 select-none font-display text-7xl font-extrabold text-ink/10">
                      {f.jp}
                    </div>
                    <div className="relative">
                      <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border-[2.5px] border-ink text-ink ${featureBars[i]} transition-transform duration-300 group-hover:rotate-6`}>
                        <Icon className="h-6 w-6" strokeWidth={2.2} />
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-ink">{f.title}</h3>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-ink/65">{f.desc}</p>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subjects taught */}
      <section id="subjects" className="relative z-10 overflow-hidden border-t-[3px] border-ink bg-ink py-20 md:py-24">
        <div className="halftone-light pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-6xl px-4 md:px-6">
          <Reveal>
            <div className="mb-12 text-center">
              <Eyebrow color="bg-pop-yellow">{t.subjects.eyebrow}</Eyebrow>
              <h2 className="mt-5 font-display text-3xl font-extrabold text-white md:text-4xl">{t.subjects.title}</h2>
              <p className="mx-auto mt-4 max-w-xl font-medium text-white/60">{t.subjects.subtitle}</p>
            </div>
          </Reveal>

          <div className="grid gap-7 md:grid-cols-[1fr_2fr]">
            <Reveal>
              <Card className="h-full rounded-[1.4rem] border-[3px] border-ink bg-pop-yellow p-7 shadow-pop-yellow">
                <div className="mb-7">
                  <div className="text-xs font-bold tracking-wider text-ink/60">{t.subjects.seniority}</div>
                  <div className="mt-1 font-display text-4xl font-extrabold text-ink">{t.subjects.seniorityValue}</div>
                </div>
                <div className="mb-7">
                  <div className="mb-2.5 text-xs font-bold tracking-wider text-ink/60">{t.subjects.levelsLabel}</div>
                  <div className="flex flex-wrap gap-2">
                    {t.subjects.levels.map((l) => (
                      <span key={l} className="rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold text-ink">{l}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-2.5 text-xs font-bold tracking-wider text-ink/60">{t.subjects.agesLabel}</div>
                  <div className="flex flex-wrap gap-2">
                    {t.subjects.ages.map((a) => (
                      <span key={a} className="rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold text-ink">{a}</span>
                    ))}
                  </div>
                </div>
                <Link
                  to="/courses"
                  className="mt-8 inline-flex items-center gap-1.5 rounded-full border-[2.5px] border-ink bg-ink px-4 py-2 font-display text-sm font-bold text-pop-yellow transition-transform hover:-translate-y-0.5"
                >
                  {t.courses.nav} <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            </Reveal>

            <Reveal delay={150}>
              <div className="grid gap-5 sm:grid-cols-2">
                {t.subjects.courses.map((c, i) => (
                  <Card
                    key={c.name}
                    className={`group relative overflow-hidden rounded-[1.4rem] border-[3px] border-ink bg-white p-6 shadow-pop transition-all duration-300 hover:-translate-y-1.5 ${i === t.subjects.courses.length - 1 ? "sm:col-span-2" : ""}`}
                  >
                    <div className="mb-3.5 flex items-center gap-3">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink font-display text-sm font-extrabold ${chipColors[i % chipColors.length]}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-lg font-extrabold text-ink">{c.name}</h3>
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-ink/65">{c.desc}</p>
                  </Card>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Trilingual Intro Video */}
      <section id="intro" className="relative z-10 border-t-[3px] border-ink py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <Reveal>
            <div className="mb-12 text-center">
              <Eyebrow color="bg-pop-pink">{t.intro.eyebrow}</Eyebrow>
              <h2 className="mt-5 font-display text-3xl font-extrabold text-ink md:text-4xl">{t.intro.title}</h2>
              <p className="mx-auto mt-4 max-w-xl font-medium text-ink/60">{t.intro.subtitle}</p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative rotate-[0.5deg] rounded-[1.4rem] border-4 border-ink bg-white p-2.5 shadow-pop-blue transition-transform duration-300 hover:rotate-0">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-ink">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/qWhjhzzd2t8"
                  title={t.intro.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Learning Path */}
      <section id="path" className="relative z-10 border-t-[3px] border-ink bg-white py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <Reveal>
            <div className="mb-16 text-center">
              <Eyebrow color="bg-pop-yellow">{t.path.eyebrow}</Eyebrow>
              <h2 className="mt-5 font-display text-3xl font-extrabold text-ink md:text-4xl">{t.path.title}</h2>
            </div>
          </Reveal>

          <div className="relative">
            <div className="absolute left-5 top-2 h-full w-[3px] rounded bg-ink md:left-1/2 md:-translate-x-1/2" />
            <div className="space-y-10">
              {t.path.items.map((m, i) => (
                <Reveal key={m.stage + i} delay={i * 60}>
                  <div className={`relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                    <div className="absolute left-5 top-3 z-10 -translate-x-1/2 md:left-1/2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-ink bg-pop-yellow font-display text-[11px] font-extrabold text-ink shadow-pop-sm">
                        {m.stage === "入门" || i === 0 ? "GO" : m.stage}
                      </div>
                    </div>
                    <div className={`ml-14 md:ml-0 md:w-[calc(50%-3rem)] ${i % 2 === 0 ? "md:pr-4 md:text-right" : "md:pl-4"}`}>
                      <Card className="rounded-[1.4rem] border-[3px] border-ink bg-white p-6 shadow-pop fx-tilt">
                        <div className={`flex items-center gap-3 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                          <span className="rounded-lg border-2 border-ink bg-pop-pink px-2.5 py-1 font-display text-xs font-extrabold tracking-wider text-white">
                            {m.stage}
                          </span>
                          <span className="text-xs font-bold text-ink/50">{m.weeks}</span>
                        </div>
                        <h3 className="mt-3 font-display text-lg font-extrabold text-ink">{m.level}</h3>
                        <p className="mt-2 text-sm font-medium leading-relaxed text-ink/65">{m.desc}</p>
                      </Card>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Local (Fukuoka) + prices */}
      <section id="local" className="relative z-10 border-t-[3px] border-ink py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <Reveal>
            <div className="mb-12 text-center">
              <Eyebrow color="bg-pop-yellow">{t.local.eyebrow}</Eyebrow>
              <h2 className="mt-5 font-display text-3xl font-extrabold text-ink md:text-4xl">{t.local.title}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed text-ink/70">
                {t.local.body}
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Card className="rounded-[1.4rem] border-[3px] border-ink bg-white p-6 shadow-pop md:p-8">
              <h3 className="font-display text-lg font-extrabold text-ink">{t.local.priceTitle}</h3>
              <ul className="mt-4 space-y-2">
                {t.local.priceItems.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-base font-bold text-ink/80">
                    <span className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-full border-2 border-ink bg-pop-yellow" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-medium text-ink/60">{t.local.priceNote}</p>
              <a
                href="/buy"
                className="mt-5 inline-block rounded-full border-[3px] border-ink bg-pop-pink px-6 py-2.5 font-display text-sm font-extrabold text-white shadow-pop-sm transition-transform duration-300 hover:-translate-y-0.5"
              >
                {t.local.cta}
              </a>
              <a
                href={`/${lang}/online-lesson/`}
                className="ml-3 mt-5 inline-block rounded-full border-[3px] border-ink bg-pop-yellow px-6 py-2.5 font-display text-sm font-extrabold text-ink shadow-pop-sm transition-transform duration-300 hover:-translate-y-0.5"
              >
                {t.local.detailCta}
              </a>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Books */}
      <section id="books" className="relative z-10 border-t-[3px] border-ink bg-white py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal>
            <div className="mb-14 text-center">
              <Eyebrow color="bg-pop-pink">{t.books.sectionTag}</Eyebrow>
              <h2 className="mt-5 font-display-zh text-3xl font-extrabold text-ink md:text-4xl">{t.books.sectionTitle}</h2>
              <p className="mx-auto mt-4 max-w-2xl font-display-zh text-base font-bold leading-relaxed text-ink/70">
                {t.books.sectionDesc}
              </p>
            </div>
          </Reveal>

          <BookPeel t={t} lang={lang} />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Reveal>
              <Card className="flex h-full flex-col rounded-[1.4rem] border-[3px] border-ink bg-pop-yellow p-6 shadow-pop fx-tilt">
                <span className="w-fit rounded-full border-2 border-ink bg-pop-pink px-3 py-1 font-display-zh text-xs font-extrabold text-white">
                  {t.books.b1StatusLive}
                </span>
                <h3 className="mt-4 font-display-zh text-xl font-extrabold leading-snug text-ink">{t.books.b1Title}</h3>
                <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-ink/70">{t.books.b1Desc}</p>
                <p className="mt-5 font-display-zh text-lg font-extrabold text-[#E60012]">{t.books.b1Price}</p>
                <p className="mt-1 text-xs font-bold text-ink/60">{t.books.b1Note}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://www.amazon.com/dp/B0HVYMFHKL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-fit rounded-full border-[3px] border-ink bg-pop-pink px-6 py-2.5 font-display-zh text-base font-extrabold text-white shadow-pop transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    {t.books.b1Buy}
                  </a>
                  <a
                    href="https://www.amazon.com/dp/B0HW32B9WL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-fit rounded-full border-[3px] border-ink bg-white px-6 py-2.5 font-display-zh text-base font-extrabold text-ink shadow-pop transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    {t.books.b1BuyTw}
                  </a>
                </div>
              </Card>
            </Reveal>
            <Reveal delay={80}>
              <Card className="flex h-full flex-col rounded-[1.4rem] border-[3px] border-ink bg-white p-6 shadow-pop fx-tilt">
                <span className="w-fit rounded-full border-2 border-ink bg-ink px-3 py-1 font-display-zh text-xs font-extrabold text-white">
                  {t.books.status}
                </span>
                <h3 className="mt-4 font-display-zh text-xl font-extrabold leading-snug text-ink">{t.books.b2Title}</h3>
                <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-ink/70">{t.books.b2Desc}</p>
                <div className="mt-5 space-y-1 font-display-zh text-base font-extrabold text-ink">
                  <p>{t.books.b2PriceStd}</p>
                  <p>{t.books.b2PriceDl}</p>
                  <p className="text-[#E60012]">{t.books.b2PriceAudio}</p>
                </div>
              </Card>
            </Reveal>
            <Reveal delay={160}>
              <Card className="flex h-full flex-col rounded-[1.4rem] border-[3px] border-ink bg-white p-6 shadow-pop fx-tilt">
                <span className="w-fit rounded-full border-2 border-ink bg-ink px-3 py-1 font-display-zh text-xs font-extrabold text-white">
                  {t.books.status}
                </span>
                <h3 className="mt-4 font-display-zh text-xl font-extrabold leading-snug text-ink">{t.books.b3Title}</h3>
                <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-ink/70">{t.books.b3Desc}</p>
                <p className="mt-5 font-display-zh text-lg font-extrabold text-[#E60012]">{t.books.b3Price}</p>
                <p className="mt-1 text-xs font-bold text-ink/60">{t.books.b3Note}</p>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Follow band */}
      <section id="follow" className="relative z-10 overflow-hidden border-t-[3px] border-ink bg-pop-pink py-16 md:py-20">
        <div className="halftone-light pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6">
          <Reveal>
            <span className="inline-block rotate-1 border-[2.5px] border-ink bg-white px-3.5 py-1.5 font-display text-xs font-bold tracking-[0.25em] text-ink shadow-pop-sm">
              {t.social.eyebrow}
            </span>
            <h2 className="mt-6 font-display text-3xl font-extrabold leading-snug text-white [text-shadow:3px_3px_0_#121212] md:text-[2.6rem]">
              {t.social.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-bold leading-relaxed text-white/90">{t.social.subtitle}</p>
            <div className="mt-9 flex flex-col flex-wrap justify-center gap-4 sm:flex-row">
              {platformsForLang(lang).map((p) => (
                <a
                  key={p.key}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border-[3px] border-ink bg-ink px-6 py-4 text-left text-white shadow-[6px_6px_0_rgba(255,255,255,0.9)] transition-transform duration-200 hover:-translate-y-1"
                >
                  {p.icon(26)}
                  <span>
                    <span className="block font-display text-lg font-extrabold leading-tight">{p.name}</span>
                    <span className="block text-xs font-bold text-white/60">{p.handle}</span>
                  </span>
                  <ArrowUpRight className="ml-3 h-5 w-5 transition-transform duration-200 group-hover:rotate-45" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sakubun writing check */}
      <section id="sakubun" className="relative z-10 border-t-[3px] border-ink bg-pop-yellow/40 py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <Reveal>
            <a
              href={`/sakubun/${["zh", "en", "ja", "fr"].includes(lang) ? lang : "en"}.html`}
              className="fx-sakubun-card group flex flex-col items-center gap-5 rounded-[1.6rem] border-4 border-ink bg-white p-7 text-center shadow-pop-lg sm:flex-row sm:text-left md:p-9"
            >
              <img src={senseiCartoon} alt="Hana Nihongo" className="h-24 w-24 shrink-0 rounded-full border-[3px] border-ink object-cover" />
              <span className="min-w-0">
                <span className="fx-sakubun-badge inline-block rounded-full border-2 border-ink bg-ink px-3 py-1 font-display-zh text-xs font-extrabold text-pop-yellow">
                  {(sakubunLabels[lang] ?? sakubunLabels.en).badge}
                </span>
                <span className="mt-3 block font-display text-2xl font-extrabold leading-snug text-ink md:text-3xl">
                  {(sakubunLabels[lang] ?? sakubunLabels.en).title}
                </span>
                <span className="mt-2 block font-bold leading-relaxed text-ink/80">
                  {(sakubunLabels[lang] ?? sakubunLabels.en).body}
                </span>
                <span className="mt-2 block text-sm font-bold text-ink/60">
                  {(sakubunLabels[lang] ?? sakubunLabels.en).points}
                </span>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-pop-yellow px-6 py-2.5 font-display text-base font-extrabold text-ink shadow-pop-sm transition-transform duration-150 group-active:translate-x-[2px] group-active:translate-y-[2px]">
                  {(sakubunLabels[lang] ?? sakubunLabels.en).cta}
                  <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 border-t-[3px] border-ink py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <Reveal>
            <div className="mb-12 text-center">
              <Eyebrow>{t.contact.eyebrow}</Eyebrow>
              <h2 className="mt-5 font-display text-3xl font-extrabold text-ink md:text-4xl">{t.contact.title}</h2>
              <p className="mx-auto mt-4 max-w-md font-medium text-ink/60">{t.contact.subtitle}</p>
            </div>
          </Reveal>

          <Reveal>
            <Card className="mx-auto mb-10 max-w-3xl rounded-[1.4rem] border-[3px] border-ink bg-pop-yellow p-6 text-left shadow-pop">
              <h3 className="font-display text-lg font-extrabold text-ink md:text-xl">{t.contact.addMeTitle}</h3>
              <p className="mt-2 font-medium leading-relaxed text-ink/70">{t.contact.addMeIntro}</p>
              <ul className="mt-3 space-y-1.5 font-medium leading-relaxed text-ink">
                {t.contact.addMeItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
            <Reveal className="order-2 md:order-1">
              <Card className="overflow-hidden rounded-[1.4rem] border-[3px] border-ink bg-white p-0 shadow-pop">
                <div className="flex items-center justify-between gap-3 border-b-[3px] border-ink bg-pop-yellow px-5 py-3">
                  <span className="font-display text-xs font-extrabold tracking-wider text-ink">Google Form</span>
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSd7Ig8Y4Dw2RvA5ztQHqUw05RKtNvpRuh8raKACQgc0MzZNxg/viewform"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-ink underline decoration-pop-pink decoration-2 underline-offset-2 hover:text-pop-pink"
                  >
                    {t.booking.openForm}
                  </a>
                </div>
                <iframe
                  src="https://docs.google.com/forms/d/e/1FAIpQLSd7Ig8Y4Dw2RvA5ztQHqUw05RKtNvpRuh8raKACQgc0MzZNxg/viewform?embedded=true"
                  title="Contact form"
                  className="w-full"
                  style={{ height: "1200px", border: 0 }}
                  loading="lazy"
                >
                  Loading…
                </iframe>
              </Card>
            </Reveal>

            <Reveal delay={150} className="order-1 md:order-2">
              <div className="flex h-full flex-col gap-4">
                <a href="https://line.me/ti/p/QQ17Cz-yW_" target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border-[3px] border-ink bg-white p-5 shadow-pop-sm transition-transform duration-200 hover:-translate-y-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-[#00C300] text-white">
                    <LineIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-wider text-ink/50">{t.contact.lineLabel}</div>
                    <div className="font-display font-extrabold text-ink">QQ17Cz-yW_</div>
                  </div>
                </a>

                <button type="button" onClick={() => setQrOpen("wechat")} className="group flex items-center gap-4 rounded-2xl border-[3px] border-ink bg-white p-5 text-left shadow-pop-sm transition-transform duration-200 hover:-translate-y-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-[#07C160] text-white">
                    <WeChatIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-wider text-ink/50">{t.contact.wechatLabel}</div>
                    <div className="font-display font-extrabold text-ink">JP_Teacher_Hana</div>
                    <div className="text-xs font-bold text-ink/50">{t.contact.scanQr}</div>
                  </div>
                </button>

                <button type="button" onClick={() => setQrOpen("whatsapp")} className="group flex items-center gap-4 rounded-2xl border-[3px] border-ink bg-white p-5 text-left shadow-pop-sm transition-transform duration-200 hover:-translate-y-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-[#25D366] text-white">
                    <WhatsAppIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-wider text-ink/50">{t.contact.whatsappLabel}</div>
                    <div className="font-display font-extrabold text-ink">Wendy FLORITA · {t.contact.scanQr}</div>
                  </div>
                </button>

                {platformsForLang(lang).map((p, i) => (
                <a
                  key={p.key}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border-[3px] border-ink bg-white p-5 shadow-pop-sm transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-ink ${p.tile}`}>
                    {p.icon(28)}
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-wider text-ink/50">{p.name}</div>
                    <div className="font-display font-extrabold text-ink">{p.handle}</div>
                  </div>
                  <ArrowUpRight className="ml-auto h-5 w-5 text-ink/40 transition-transform group-hover:rotate-45" />
                </a>
                ))}


                <a href="mailto:sweetpigywt@gmail.com" className="group flex items-center gap-4 rounded-2xl border-[3px] border-ink bg-white p-5 shadow-pop-sm transition-transform duration-200 hover:-translate-y-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-[#EA4335] text-white">
                    <GmailIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-wider text-ink/50">{t.contact.emailLabel}</div>
                    <div className="font-display font-extrabold text-ink">sweetpigywt@gmail.com</div>
                  </div>
                </a>

                <Card className="mt-auto rounded-[1.4rem] border-[3px] border-ink bg-pop-blue p-6 shadow-pop">
                  <p className="font-display text-base font-extrabold leading-relaxed text-ink">{t.contact.quote}</p>
                  <p className="mt-2 text-xs font-bold text-ink/60">{t.contact.quoteSub}</p>
                </Card>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* QR modal */}
      {qrOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4"
          onClick={() => setQrOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-sm rounded-[1.4rem] border-[3px] border-ink bg-white p-6 shadow-pop-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 text-center font-display text-lg font-extrabold text-ink">
              {qrOpen === "wechat" ? t.contact.wechatLabel : t.contact.whatsappLabel}
            </div>
            <img
              src={qrOpen === "wechat" ? wechatQr : whatsappQr}
              alt={qrOpen === "wechat" ? "WeChat QR" : "WhatsApp QR"}
              className="mx-auto h-72 w-72 rounded-xl border-2 border-ink object-contain"
            />
            <p className="mt-4 text-center text-xs font-bold text-ink/50">{t.contact.scanQr}</p>
            <button
              onClick={() => setQrOpen(null)}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-pop-yellow font-bold text-ink"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t-[3px] border-ink bg-ink py-12 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src={hanaLogo}
              alt="Hana Nihongo logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-[10px] border-2 border-white/80 bg-pop-yellow object-contain p-0.5"
            />
            <span className="font-display text-lg font-extrabold tracking-wide">Hana Nihongo</span>
          </a>
          <SocialLinks variant="iconsLight" />
          <LanguageSwitcher variant="footer" />
          <div className="text-xs font-medium text-white/60">© {new Date().getFullYear()} {t.footer}</div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
