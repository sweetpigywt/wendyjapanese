import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Gift, ShoppingBag, Users } from "lucide-react";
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

const Buy = () => {
  const { t } = useI18n();
  const b = t.buy;

  type Method = {
    key: keyof typeof t.payments.methods;
    accent: string;
    qr: string;
    link?: string;
  };

  const methods: Method[] = [
    { key: "paypal", accent: "from-[#003087] to-[#0070ba]", qr: paypalQr },
    { key: "paypay", accent: "from-[#ff0033] to-[#ff5577]", qr: paypayQr, link: PAYPAY_LINK },
    { key: "wechat", accent: "from-[#07c160] to-[#34d27a]", qr: wechatQr },
    { key: "alipay", accent: "from-[#1677ff] to-[#3ea0ff]", qr: alipayQr },
    { key: "wise", accent: "from-[#163300] to-[#9fe870]", qr: wiseQr },
  ];

  // Packs are the courses from index 3 on — they carry the 6-month validity badge.
  const popularIndex = 4;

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
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs tracking-[0.3em] text-sakura">{b.eyebrow}</p>
            <h1 className="font-serif text-4xl font-black text-sumi md:text-5xl">{b.title}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{b.subtitle}</p>
          </div>
        </Reveal>

        {/* Course cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {b.courses.map((c, i) => (
            <Reveal key={c.name} delay={i * 80}>
              <Card
                className={`relative h-full overflow-hidden border-border bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-soft ${
                  i === popularIndex ? "border-sakura ring-2 ring-sakura/60" : ""
                }`}
              >
                {i === popularIndex && (
                  <span className="absolute right-4 top-4 rounded-full bg-sakura px-3 py-1 text-[11px] font-bold tracking-wider text-white">
                    {b.popular}
                  </span>
                )}
                <div className="relative">
                  <h3 className="font-serif text-xl font-bold text-sumi">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.detail}</p>
                  <p className="mt-4 font-display text-base font-extrabold leading-relaxed text-sumi">{c.price}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {i >= 3 && (
                      <span className="rounded-full border border-sakura/40 bg-sakura/5 px-2.5 py-1 text-[11px] font-bold text-sakura">
                        {b.validity}
                      </span>
                    )}
                    {c.note && <span className="text-xs font-medium text-muted-foreground">{c.note}</span>}
                  </div>
                  {i === 0 ? (
                    <Button asChild className="mt-5 w-full bg-sakura text-primary-foreground hover:bg-sakura/90">
                      <Link to="/booking">{t.nav.trial} <ArrowRight className="ml-1 h-4 w-4" /></Link>
                    </Button>
                  ) : (
                    <Button asChild variant="outline" className="mt-5 w-full border-sumi/20">
                      <a href="#buy-pay">
                        <ShoppingBag className="mr-1 h-4 w-4" /> {b.nav}
                      </a>
                    </Button>
                  )}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Learn together */}
        <Reveal delay={120}>
          <div className="mx-auto mt-16 max-w-4xl">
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

        {/* Payment */}
        <div id="buy-pay" className="scroll-mt-8">
          <Reveal delay={120}>
            <div className="mb-8 mt-16 text-center">
              <p className="mb-3 text-xs tracking-[0.3em] text-sakura">{b.payTitle}</p>
              <p className="mx-auto max-w-xl text-sm text-muted-foreground">{b.paySubtitle}</p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <ol className="mx-auto mb-10 grid max-w-4xl gap-3">
              {b.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-sumi shadow-card">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sakura font-mono text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {methods.map((m, i) => (
              <Reveal key={m.key} delay={i * 90}>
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
                      <img
                        src={m.qr}
                        alt={`${t.payments.methods[m.key]} QR`}
                        loading="lazy"
                        className="h-48 w-48 rounded-md object-contain"
                      />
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
        </div>

        {/* Terms */}
        <Reveal delay={150}>
          <div className="mx-auto mt-16 max-w-4xl">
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
                <Link to="/payments">{t.payments.nav} <ArrowRight className="ml-1 h-4 w-4" /></Link>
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
