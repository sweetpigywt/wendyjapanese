import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Copy, Check, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/Reveal";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Ticker } from "@/components/Ticker";
import { SocialLinks } from "@/components/SocialLinks";

import { useI18n } from "@/i18n/i18n";
import hanaLogo from "@/assets/hana-logo.png";

type Entry = {
  code: string;
  native: string;
  label: string;
  url: string;
};

const ENTRIES: Entry[] = [
  {
    code: "ja",
    native: "日本語",
    label: "Japanese",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSc5IujUCfQIRw0PMdu7811-0KzBaEj-9jLWgjbAXCP92Sj8Kg/viewform",
  },
  {
    code: "zh",
    native: "中文",
    label: "Chinese",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSd0uJdU_g1v2CnGKpSnMlw93skiiaj5c3YPaNu1zEBKH00tgw/viewform",
  },
  {
    code: "en",
    native: "English",
    label: "English",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdZqi3_xe5k0X6OSDg3KUjWXt80sGzrZUJucsyxoabDpdqkXA/viewform",
  },
  {
    code: "fr",
    native: "Français",
    label: "French",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdc3McGUV-bGqxsyOiRTZeR8cAnSwXt35yUXIJ0STafe8wCwQ/viewform",
  },
];

// Submissions are emailed straight to the teacher via FormSubmit.
// NOTE: the matching Supabase table (trial_bookings) exists, but its live RLS
// policies currently reject anonymous inserts, so email delivery is the
// reliable path until those policies are applied in the Supabase dashboard.
const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/hananihongo@muse.ai";

// Auto-reply sent to the student right after a booking is submitted
// (FormSubmit _autoresponse), worded per site language.
const AUTORESPONSE: Record<string, string> = {
  zh: "您好，我是 Hana 老师，您的免费试听课预约我已经收到啦 ✅ 请您耐心等待，我会在 24 小时内通过您留下的联系方式（微信 / LINE / WhatsApp）或邮箱联系您，确认上课时间。谢谢！—— Hana Nihongo 阿花日语",
  en: "Hello, this is Hana. I've received your free trial lesson booking ✅ Please wait a little — I will contact you within 24 hours via the contact you provided (WeChat / LINE / WhatsApp) or by email to confirm your lesson time. Thank you! — Hana Nihongo",
  ja: "こんにちは、ハナです。無料体験レッスンのご予約を受け付けました ✅ 24時間以内に、ご記入いただいた連絡先（WeChat / LINE / WhatsApp）またはメールでご連絡し、レッスンの日時を確定しますので、少しお待ちください。ありがとうございます！ — Hana Nihongo",
  fr: "Bonjour, c'est Hana. J'ai bien reçu votre réservation de cours d'essai gratuit ✅ Je vous contacterai sous 24 heures via le contact que vous avez indiqué (WeChat / LINE / WhatsApp) ou par e-mail pour confirmer l'heure du cours. Merci de votre patience ! — Hana Nihongo",
};
const WECHAT_ID = "JP_Teacher_Hana";

// Booking window: every day of the week, 09:00–22:00 JST.
// Slot values stay in JST; the dropdown labels convert each slot into the
// visitor's own local timezone with its GMT offset.
const OPEN_MIN = 9 * 60; // 09:00 JST
const CLOSE_MIN = 22 * 60; // 22:00 JST

function slotsFor(dateStr: string): string[] {
  if (!dateStr) return [];
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return [];
  const out: string[] = [];
  for (let m = OPEN_MIN; m + 25 <= CLOSE_MIN; m += 30) {
    const hh = String(Math.floor(m / 60)).padStart(2, "0");
    const mm = String(m % 60).padStart(2, "0");
    out.push(`${hh}:${mm}`);
  }
  return out;
}

// Render one JST slot in the visitor's local timezone, e.g. "19:00 (GMT+8)".
// When the local calendar date differs from the JST date, it is prefixed.
function localSlotLabel(dateStr: string, jstTime: string): string {
  const [y, mo, da] = dateStr.split("-").map(Number);
  const [hh, mi] = jstTime.split(":").map(Number);
  // JST is UTC+9 year-round, so the UTC instant is (JST minutes - 540).
  const instant = new Date(Date.UTC(y, mo - 1, da, 0, hh * 60 + mi - 540));
  const lhh = String(instant.getHours()).padStart(2, "0");
  const lmi = String(instant.getMinutes()).padStart(2, "0");
  const offMin = -instant.getTimezoneOffset();
  const sign = offMin < 0 ? "-" : "+";
  const abs = Math.abs(offMin);
  const offH = Math.floor(abs / 60);
  const offM = abs % 60;
  const gmt = `GMT${sign}${offH}${offM ? `:${String(offM).padStart(2, "0")}` : ""}`;
  const sameDay =
    instant.getFullYear() === y && instant.getMonth() === mo - 1 && instant.getDate() === da;
  const dayPrefix = sameDay ? "" : `${instant.getMonth() + 1}/${instant.getDate()} `;
  return `${dayPrefix}${lhh}:${lmi} (${gmt})`;
}

const Booking = () => {
  const { t, lang } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const slots = useMemo(() => slotsFor(date), [date]);

  const copyWechat = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !date || !time) {
      setError(t.booking.errorRequired);
      return;
    }
    setError(null);
    setSending(true);
    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `[Hana Nihongo] Trial booking — ${name} — ${date} ${time} JST`,
          _template: "table",
          _cc: "wenty_y@hotmail.com",
          _autoresponse: AUTORESPONSE[lang] ?? AUTORESPONSE.en,
          name,
          email,
          contact: contact || "-",
          preferred_date: date,
          preferred_time: `${time} JST / student local: ${localSlotLabel(date, time)}`,
          notes: notes || "-",
          site_language: lang,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      // Conversion tracking: booking submitted successfully (GA4 + Meta Pixel).
      const w = window as unknown as {
        gtag?: (...args: unknown[]) => void;
        fbq?: (...args: unknown[]) => void;
      };
      if (typeof w.gtag === "function") w.gtag("event", "generate_lead");
      if (typeof w.fbq === "function") w.fbq("track", "Lead");
      setSent(true);
    } catch {
      setError(t.booking.errorSubmit);
    } finally {
      setSending(false);
    }
  };

  const mailtoHref = `mailto:hananihongo@muse.ai?subject=${encodeURIComponent(
    `[Hana Nihongo] Trial booking — ${name} — ${date} ${time} JST`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nContact: ${contact}\nPreferred date: ${date}\nPreferred time: ${time} JST\nNotes: ${notes}`,
  )}`;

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
            <Link to="/"><ArrowLeft className="mr-1 h-4 w-4" /> {t.booking.back}</Link>
          </Button>
        </div>
      </header>

      <Ticker />

      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-20 pt-6 md:pt-12">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs tracking-[0.3em] text-sakura">{t.booking.eyebrow}</p>
            <h1 className="font-serif text-4xl font-black text-sumi md:text-5xl">{t.booking.title}</h1>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{t.booking.subtitle}</p>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
              {t.booking.availability}
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <Card className="border-border bg-card p-6 shadow-card md:p-8">
            {sent ? (
              <div className="text-center">
                <p className="font-serif text-2xl font-bold text-sumi">{t.booking.success}</p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {t.booking.successDetail}
                </p>
                <div className="mx-auto mt-6 max-w-md rounded-xl border border-border bg-background p-4 text-left text-sm">
                  <p className="mb-2 font-bold text-sumi">{t.booking.summaryTitle}</p>
                  <p>{t.booking.name}: {name}</p>
                  <p>{t.booking.date}: {date}</p>
                  <p>{t.booking.time}: {time} JST (= {localSlotLabel(date, time)})</p>
                </div>
                <button
                  type="button"
                  onClick={copyWechat}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-sumi transition-colors hover:border-sakura"
                >
                  {t.booking.wechatCopyLabel}
                  {copied ? <Check className="h-4 w-4 text-sakura" /> : <Copy className="h-4 w-4 text-sakura" />}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="bk-name">{t.booking.name} *</Label>
                    <Input id="bk-name" value={name} onChange={(e) => setName(e.target.value)} required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="bk-email">{t.booking.email} *</Label>
                    <Input id="bk-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="bk-contact">{t.booking.contactLabel}</Label>
                  <Input id="bk-contact" value={contact} onChange={(e) => setContact(e.target.value)} placeholder={t.booking.contactPh} />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="bk-date">{t.booking.date} *</Label>
                    <Input
                      id="bk-date"
                      type="date"
                      value={date}
                      onChange={(e) => { setDate(e.target.value); setTime(""); }}
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="bk-time">{t.booking.time} *</Label>
                    <select
                      id="bk-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                      disabled={!date}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="">{date ? "" : t.booking.pickDateFirst}</option>
                      {slots.map((s) => (
                        <option key={s} value={s}>{localSlotLabel(date, s)}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{t.booking.timeHint}</p>
                <div className="grid gap-2">
                  <Label htmlFor="bk-notes">{t.booking.notes}</Label>
                  <Textarea id="bk-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.booking.notesPh} rows={3} />
                </div>
                {error && (
                  <div className="rounded-lg border border-sakura/40 bg-sakura/5 p-3 text-sm text-sumi">
                    <p>{error}</p>
                    <p className="mt-2">
                      <a href={mailtoHref} className="font-medium text-sakura underline">
                        Email: hananihongo@muse.ai
                      </a>
                      {" · "}
                      <button type="button" onClick={copyWechat} className="font-medium text-sakura underline">
                        {t.booking.wechatCopyLabel}
                      </button>
                    </p>
                  </div>
                )}
                <Button type="submit" disabled={sending} className="bg-sakura text-primary-foreground hover:bg-sakura/90">
                  <Send className="mr-2 h-4 w-4" />
                  {sending ? "…" : t.booking.submit}
                </Button>
              </form>
            )}
          </Card>
        </Reveal>

        {lang !== "zh" && (
        <Reveal delay={180}>
          <div className="mt-12">
            <h2 className="mb-4 text-center font-serif text-xl font-bold text-sumi">{t.booking.backupTitle}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {ENTRIES.map((e) => (
                <Card
                  key={e.code}
                  className="flex items-center justify-between gap-4 border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-sakura hover:shadow-soft"
                >
                  <div>
                    <div className="font-serif text-lg font-bold text-sumi">{e.native}</div>
                    <div className="mt-1 text-xs tracking-wider text-muted-foreground">{e.label}</div>
                  </div>
                  <Button asChild variant="outline" className="border-sumi/20">
                    <a href={e.url} target="_blank" rel="noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" /> {t.booking.openForm}
                    </a>
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </Reveal>
        )}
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

export default Booking;
