import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Gift, ShoppingBag, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Ticker } from "@/components/Ticker";
import { SocialLinks } from "@/components/SocialLinks";
import { useI18n } from "@/i18n/i18n";
import hanaLogo from "@/assets/hana-logo.svg";
import wechatQr from "@/assets/wechat-qr.jpg";
import paypalQr from "@/assets/paypal-qr.png";
import alipayQr from "@/assets/alipay-qr.png";
import wiseQr from "@/assets/wise-qr.jpg";
import paypayQr from "@/assets/paypay-qr.svg";

// Same PayPay link as the Payments page.
const PAYPAY_LINK = "https://qr.paypay.ne.jp/p2p01_dcjYoYxmsgG8Oc23";

type Price = { hours: number; cny: number; jpy: number; usd: number; eur: number; pack: boolean };

// Numeric prices, in the same order as t.buy.courses, then duo class, then duo pack.
const PRICES: Price[] = [
  { hours: 0, cny: 0, jpy: 0, usd: 0, eur: 0, pack: false }, // trial
  { hours: 1, cny: 200, jpy: 4800, usd: 30, eur: 28, pack: false },
  { hours: 2, cny: 400, jpy: 9600, usd: 60, eur: 55, pack: false },
  { hours: 10, cny: 1900, jpy: 45600, usd: 285, eur: 266, pack: true },
  { hours: 20, cny: 3800, jpy: 91200, usd: 567, eur: 526, pack: true },
  { hours: 40, cny: 7200, jpy: 172800, usd: 1075, eur: 1007, pack: true },
  { hours: 2, cny: 400, jpy: 9600, usd: 60, eur: 55, pack: false }, // duo class
  { hours: 20, cny: 3800, jpy: 91200, usd: 567, eur: 526, pack: true }, // duo pack
];

const POPULAR_INDEX = 4;

const Buy = () => {
  const { t, lang } = useI18n();
  const b = t.buy;
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState<number>(POPULAR_INDEX);
  const [copied, setCopied] = useState(false);

  const options = [
    ...b.courses.map((c, i) => ({ ...c, priceData: PRICES[i] })),
    { ...b.duoCourse, priceData: PRICES[6] },
    { ...b.duoPack, priceData: PRICES[7] },
  ];
  const current = options[selected];
  const isFree = selected === 0;

  // Main displayed currency follows the site language.
  const main = (
    {
      zh: { key: "cny", label: "CNY ¥" },
      ja: { key: "jpy", label: "JPY ¥" },
      en: { key: "usd", label: "USD $" },
      fr: { key: "eur", label: "EUR €" },
    } as const
  )[lang] ?? { key: "usd" as const, label: "USD $" };

  const fmt = (n: number) =>
    n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 });

  const mainAmount = current.priceData[main.key];
  const perHour = current.priceData.pack && current.priceData.hours > 0 ? mainAmount / current.priceData.hours : 0;

  const copyWechat = async () => {
    try {
      await navigator.clipboard.writeText("JP_Teacher_Hana");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const goStep = (n: number) => {
    setStep(n);
    document.getElementById("buy-wizard")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  type Method = { key: keyof typeof t.payments.methods; accent: string; qr: string; link?: string };
  const methods: Method[] = [
    { key: "paypal", accent: "from-[#003087] to-[#0070ba]", qr: paypalQr },
    { key: "paypay", accent: "from-[#ff0033] to-[#ff5577]", qr: paypayQr, link: PAYPAY_LINK },
    { key: "wechat", accent: "from-[#07c160] to-[#34d27a]", qr: wechatQr },
    { key: "alipay", accent: "from-[#1677ff] to-[#3ea0ff]", qr: alipayQr },
    { key: "wise", accent: "from-[#163300] to-[#9fe870]", qr: wiseQr },
  ];

  const navButtons = (backTo: number | null, nextTo: number | null, nextLabel?: string) => (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
      {backTo !== null ? (
        <Button variant="outline" className="border-sumi/20" onClick={() => goStep(backTo)}>
          <ArrowLeft className="mr-1 h-4 w-4" /> {b.prev}
        </Button>
      ) : (
        <span />
      )}
      {nextTo !== null && (
        <Button className="bg-sakura text-primary-foreground hover:bg-sakura/90" onClick={() => goStep(nextTo)}>
          {nextLabel ?? b.next} <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      )}
    </div>
  );

  return (
    <div className="washi-bg relative min-h-screen text-foreground">
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2">
          <img src={hanaLogo} alt="Hana Nihongo logo" width={36} height={36} className="h-9 w-9 rounded-md object-contain" />
          <span className="font-serif text-lg font-bold tracking-wider">Hana Nihongo</span>
        </Link>
        <div className="flex items-center gap-3">
          <LanguageSwitcher variant="header" />
          <SocialLinks variant="icons" />
          <Button asChild variant="outline" className="border-sumi/20">
            <Link to="/"><ArrowLeft className="mr-1 h-4 w-4" /> {b.back}</Link>
          </Button>
        </div>
      </header>

      <Ticker />

      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-6 md:pt-12">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs tracking-[0.3em] text-sakura">{b.eyebrow}</p>
            <h1 className="font-serif text-4xl font-black text-sumi md:text-5xl">{b.title}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{b.subtitle}</p>
          </div>
        </Reveal>

        {/* ---- Purchase wizard ---- */}
        <div id="buy-wizard" className="mx-auto max-w-4xl scroll-mt-8">
          {/* Step indicator */}
          <ol className="mb-8 grid grid-cols-4 gap-2">
            {b.stepLabels.map((label, i) => {
              const n = i + 1;
              const active = step === n;
              const done = step > n;
              return (
                <li key={label}>
                  <button
                    type="button"
                    disabled={n > step}
                    onClick={() => n < step && goStep(n)}
                    className={`flex w-full flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-all sm:flex-row sm:justify-center ${
                      active
                        ? "border-sakura bg-sakura text-white shadow-card"
                        : done
                          ? "border-sakura/50 bg-sakura/10 text-sumi hover:bg-sakura/20"
                          : "border-border bg-card text-muted-foreground opacity-70"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                        active ? "bg-white text-sakura" : done ? "bg-sakura text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {done ? <Check className="h-3.5 w-3.5" /> : n}
                    </span>
                    <span className="text-[11px] font-bold leading-tight sm:text-xs">{label}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Step 1: choose a course */}
          {step === 1 && (
            <div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {options.map((c, i) => {
                  const isSel = selected === i;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelected(i)}
                      className={`relative h-full rounded-2xl border bg-card p-5 text-left shadow-card transition-all duration-300 hover:-translate-y-0.5 ${
                        isSel ? "border-sakura ring-2 ring-sakura/70" : "border-border"
                      }`}
                    >
                      {i === POPULAR_INDEX && (
                        <span className="absolute right-3 top-3 rounded-full bg-sakura px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white">
                          {b.popular}
                        </span>
                      )}
                      <span
                        className={`mb-3 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                          isSel ? "border-sakura bg-sakura text-white" : "border-border text-transparent"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="block font-serif text-lg font-bold text-sumi">{c.name}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{c.detail}</span>
                      <span className="mt-3 block text-sm font-extrabold leading-relaxed text-sumi">{c.price}</span>
                      <span className="mt-2 flex flex-wrap items-center gap-2">
                        {c.priceData.pack && (
                          <span className="rounded-full border border-sakura/40 bg-sakura/5 px-2 py-0.5 text-[10px] font-bold text-sakura">
                            {b.validity}
                          </span>
                        )}
                        {c.note && <span className="text-[11px] font-medium text-muted-foreground">{c.note}</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
              {navButtons(null, 2)}
            </div>
          )}

          {/* Step 2: check the amount */}
          {step === 2 && (
            <Card className="border-border bg-card p-6 shadow-card md:p-8">
              <h2 className="font-serif text-2xl font-black text-sumi">{current.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{current.detail}</p>

              {isFree ? (
                <div className="mt-6">
                  <p className="font-display text-4xl font-extrabold text-sumi">
                    {b.amountLabel}：{main.label}0
                  </p>
                  <p className="mt-4 max-w-xl rounded-xl border border-sakura/40 bg-sakura/5 px-4 py-3 text-sm font-medium text-sumi">
                    {b.freeText}
                  </p>
                  <Button asChild className="mt-6 bg-sakura text-primary-foreground hover:bg-sakura/90">
                    <Link to="/booking">{b.bookCta} <ArrowRight className="ml-1 h-4 w-4" /></Link>
                  </Button>
                </div>
              ) : (
                <div className="mt-6">
                  <p className="text-xs font-bold tracking-wider text-muted-foreground">{b.amountLabel}</p>
                  <p className="mt-1 font-display text-4xl font-extrabold text-sumi">
                    {main.label}
                    {fmt(mainAmount)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{current.price}</p>
                  {current.priceData.pack && (
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-sakura/40 bg-sakura/5 px-2.5 py-1 text-[11px] font-bold text-sakura">
                        {b.validity}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">
                        {b.perHourLabel} {main.label}
                        {fmt(perHour)}
                      </span>
                    </div>
                  )}
                  {current.note && <p className="mt-3 text-xs font-medium text-muted-foreground">{current.note}</p>}
                </div>
              )}
              {navButtons(1, isFree ? null : 3)}
            </Card>
          )}

          {/* Step 3: scan to pay */}
          {step === 3 && (
            <div>
              <Card className="mb-6 border-sakura bg-sakura/5 p-6 text-center shadow-card">
                <p className="text-xs font-bold tracking-wider text-muted-foreground">
                  {current.name} · {b.amountLabel}
                </p>
                <p className="mt-1 font-display text-4xl font-extrabold text-sumi">
                  {main.label}
                  {fmt(mainAmount)}
                </p>
                <p className="mx-auto mt-3 max-w-xl text-sm font-bold leading-relaxed text-sakura">{b.noteReminder}</p>
                <p className="mt-2 text-xs text-muted-foreground">{current.price}</p>
              </Card>

              <p className="mb-6 text-center text-sm text-muted-foreground">{b.paySubtitle}</p>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {methods.map((m, i) => (
                  <Reveal key={m.key} delay={i * 60}>
                    <Card className="group relative h-full overflow-hidden border-border bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                      <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${m.accent} opacity-20 blur-2xl`} />
                      <div className="relative">
                        <div className="mb-4 flex items-center justify-between">
                          <h3 className="font-serif text-xl font-bold text-sumi">{t.payments.methods[m.key]}</h3>
                          <span className={`rounded-md bg-gradient-to-br ${m.accent} px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-white`}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{t.payments.descriptions[m.key]}</p>
                        <div className="mb-4 flex justify-center rounded-xl border border-border bg-background p-3">
                          <img src={m.qr} alt={`${t.payments.methods[m.key]} QR`} loading="lazy" className="h-48 w-48 rounded-md object-contain" />
                        </div>
                        {m.link && (
                          <Button asChild variant="outline" className="w-full border-sumi/20">
                            <a href={m.link} target="_blank" rel="noreferrer">
                              <ExternalLink className="mr-1 h-4 w-4" /> {t.payments.scanQr}
                            </a>
                          </Button>
                        )}
                      </div>
                    </Card>
                  </Reveal>
                ))}
              </div>
              {navButtons(2, 4, b.paidBtn)}
            </div>
          )}

          {/* Step 4: confirmation */}
          {step === 4 && (
            <Card className="border-border bg-card p-6 text-center shadow-card md:p-8">
              <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sakura text-white">
                <Check className="h-6 w-6" />
              </span>
              <h2 className="font-serif text-2xl font-black text-sumi">{b.doneTitle}</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{b.doneText}</p>
              <button
                type="button"
                onClick={copyWechat}
                className="mx-auto mt-5 flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm text-sumi transition-colors hover:border-sakura"
              >
                <span className="font-mono text-xs">WeChat: JP_Teacher_Hana</span>
                {copied ? <Check className="h-4 w-4 text-sakura" /> : <Copy className="h-4 w-4 text-sakura" />}
              </button>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Button asChild className="bg-sakura text-primary-foreground hover:bg-sakura/90">
                  <Link to="/booking">{b.bookCta} <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
                <Button asChild variant="outline" className="border-sumi/20">
                  <Link to="/payments">{t.payments.nav}</Link>
                </Button>
              </div>
              {navButtons(3, null)}
            </Card>
          )}
        </div>

        {/* ---- Info sections below the wizard ---- */}

        {/* Learn together */}
        <Reveal delay={120}>
          <div className="mx-auto mt-20 max-w-4xl">
            <div className="mb-6 text-center">
              <p className="mb-3 flex items-center justify-center gap-2 text-xs tracking-[0.3em] text-sakura">
                <Users className="h-4 w-4" /> {b.togetherTitle}
              </p>
              <p className="mx-auto max-w-xl text-sm text-muted-foreground">{b.togetherSubtitle}</p>
            </div>
            <Card className="border-border bg-card p-6 shadow-card md:p-8">
              <ul className="space-y-3">
                {b.togetherItems.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm font-medium leading-relaxed text-sumi">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sakura" /> {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl border border-sakura/40 bg-sakura/5 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                {b.togetherNote}
              </p>
              <div className="mt-6 border-t border-border pt-5">
                <h3 className="font-serif text-lg font-bold text-sumi">{b.groupTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.groupText}</p>
              </div>
            </Card>
          </div>
        </Reveal>

        {/* Referral */}
        <Reveal delay={120}>
          <div className="mx-auto mt-16 max-w-4xl">
            <div className="mb-6 text-center">
              <p className="mb-3 flex items-center justify-center gap-2 text-xs tracking-[0.3em] text-sakura">
                <Gift className="h-4 w-4" /> {b.referralTitle}
              </p>
              <p className="mx-auto max-w-xl text-sm text-muted-foreground">{b.referralSubtitle}</p>
            </div>
            <Card className="overflow-hidden border-border bg-card shadow-card">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-sakura/5 text-sumi">
                      <th className="px-5 py-3 font-bold">{b.referralHead.buy}</th>
                      <th className="px-5 py-3 font-bold">{b.referralHead.referrer}</th>
                      <th className="px-5 py-3 font-bold">{b.referralHead.friend}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {b.referralRows.map((r) => (
                      <tr key={r.buy} className="border-b border-border last:border-0">
                        <td className="px-5 py-3 font-medium text-sumi">{r.buy}</td>
                        <td className="px-5 py-3 font-bold text-sakura">{r.referrer}</td>
                        <td className="px-5 py-3 text-muted-foreground">{r.friend}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="space-y-2 px-6 py-5">
                {b.referralRules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sakura" /> {rule}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Reveal>

        {/* How paying works + terms */}
        <Reveal delay={120}>
          <div className="mx-auto mt-16 max-w-4xl">
            <h2 className="mb-5 text-center font-serif text-2xl font-black text-sumi">{b.payTitle}</h2>
            <ol className="mb-10 grid gap-3">
              {b.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-sumi shadow-card">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sakura font-mono text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>

            <h2 className="mb-5 text-center font-serif text-2xl font-black text-sumi">{b.termsTitle}</h2>
            <Card className="border-border bg-card p-6 shadow-card md:p-8">
              <ul className="space-y-3">
                {b.terms.map((term) => (
                  <li key={term} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sakura" /> {term}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">{b.legal}</p>
            </Card>
            <div className="mt-8 text-center">
              <Button asChild variant="outline" className="border-sumi/20">
                <a href="#buy-wizard">
                  <ShoppingBag className="mr-1 h-4 w-4" /> {b.nav}
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="relative z-10 border-t-[3px] border-ink bg-ink py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 text-center text-xs text-white/70">
          <SocialLinks variant="iconsLight" />
          <LanguageSwitcher variant="footer" />
          <div>© {new Date().getFullYear()} {t.footer}</div>
        </div>
      </footer>
    </div>
  );
};

export default Buy;
