"use client";

import { useEffect, useMemo, useState } from "react";
import HeroSection from "./components/HeroSection";
import CountdownSection from "./components/CountdownSection";
import LetterSection from "./components/LetterSection";
import GallerySection from "./components/GallerySection";
import FooterSection from "./components/FooterSection";

const WEDDING_DATE = new Date("2027-11-19T18:00:00");

interface TimelineItem {
  date: string;
  title: string;
  description: string;
  color: string;
}

interface TimelineSection {
  title: string;
  items: TimelineItem[];
}

const STORY_MOMENTS: Record<Lang, TimelineSection[]> = {
  ar: [
    {
      title: "حين التقينا",
      items: [
        {
          date: "سبتمبر 2025",
          title: "في المزرعة",
          description: "اليوم الذي رأيتكِ فيه لأول مرة في المزرعة، شعرت بطاقة إيجابية لا تُصدق. من تلك اللحظة عرفت أنكِ مميزة.",
          color: "#fce4ec",
        },
        {
          date: "نوفمبر 2025",
          title: "التنس على الشاطئ",
          description: "لعبنا التنس على الشاطئ في نوفمبر. كانت فترة ممتعة معاً.",
          color: "#f3e5f5",
        },
      ],
    },
    {
      title: "اقترابنا",
      items: [
        {
          date: "19 نوفمبر 2025",
          title: "اعترافي",
          description: "في 19 نوفمبر، أخبرتكِ بما أشعر. تلك الكلمات غيّرت حياتي إلى الأبد.",
          color: "#e8f5e9",
        },
        {
          date: "بعد 19 نوفمبر",
          title: "مؤسسة السلام",
          description: "بعد أن اعترفتبحبك، استمتعنا بوقتنا معاً نلعب مع الأطفال في مؤسسة السلام. تلك اللحظات كانت فرحاً صافياً.",
          color: "#fff3e0",
        },
      ],
    },
    {
      title: "أبدينا",
      items: [
        {
          date: "19 نوفمبر 2025",
          title: "أبداً معاً",
          description: "اليوم الذي نصبح فيه واحداً. بداية أبديتنا معاً.",
          color: "#e0f7fa",
        },
      ],
    },
  ],
  fr: [
    {
      title: "Nos Premiers Pas",
      items: [
        {
          date: "Septembre 2025",
          title: "À la Ferme",
          description: "Le jour où je t'ai vue à la ferme, j'ai ressenti une énergie positive incroyable. Dès cet instant, j'ai su que tu étais spéciale.",
          color: "#fce4ec",
        },
        {
          date: "Novembre 2025",
          title: "Tennis à la Plage",
          description: "Nous avons joué au tennis à la plage en novembre. C'était un moment tellement amusant ensemble.",
          color: "#f3e5f5",
        },
      ],
    },
    {
      title: "Notre Approfondissement",
      items: [
        {
          date: "19 Novembre 2025",
          title: "Mon Aveu",
          description: "Le 19 novembre, je t'ai dit ce que je ressentais. Ces mots ont changé ma vie pour toujours.",
          color: "#e8f5e9",
        },
        {
          date: "Après le 19 Novembre",
          title: "Fondation Assalam",
          description: "Après que je t'ai avoué mon amour, nous avons passé du temps ensemble à jouer avec les enfants à la fondation Assalam. Ces moments étaient d'une joie pure.",
          color: "#fff3e0",
        },
      ],
    },
    {
      title: "Notre Pour Toujours",
      items: [
        {
          date: "19 Novembre 2025",
          title: "Ensemble à Jamais",
          description: "Le jour où nous ne ferons plus qu'un. Le début de notre éternité ensemble.",
          color: "#e0f7fa",
        },
      ],
    },
  ],
  en: [
    {
      title: "How We Met",
      items: [
        {
          date: "September 2023",
          title: "At the Farm",
          description: "The day I first saw you at the farm, I felt an incredible positive energy. From that moment, I knew you were special.",
          color: "#fce4ec",
        },
        {
          date: "November 2023",
          title: "Beach Tennis",
          description: "We played tennis at the beach in November. It was such a fun time together.",
          color: "#f3e5f5",
        },
      ],
    },
    {
      title: "Growing Closer",
      items: [
        {
          date: "November 19, 2023",
          title: "My Confession",
          description: "On November 19th, I told you how I feel. Those words changed my life forever.",
          color: "#e8f5e9",
        },
        {
          date: "After November 19",
          title: "Assalam Foundation",
          description: "After I confessed my love, we enjoyed our time together playing with kids at Assalam foundation. Those moments were pure joy.",
          color: "#fff3e0",
        },
      ],
    },
    {
      title: "Our Forever",
      items: [
        {
          date: "November 19, 2025",
          title: "Together Forever",
          description: "The day we become one. The beginning of our forever together.",
          color: "#e0f7fa",
        },
      ],
    },
  ],
};

const LOVE_LETTER = {
  ar: `حبيبتي زينب،

كل صباح أستيقظ، أنتِ أول فكرة في ذهني. كل ليلة قبل أن أنام، أنتِ آخر شيء جميل أفكر فيه.

أنتِ سلامي، فرحي، بيتي. عندما أكون معك، كل شيء يبدو صحيحاً في هذا العالم.

أحب كيف تجعلينني أضحك، كيف تفهمينني بدون كلمات، كيف يضيء ابتسامتكِ يومي كله.

لستِ فقط شريكتي - أنتِ صديقتي المقربة، روحي، كل شيء.

أعدكِ بالحب، بالاهتمام، بالوقوف بجانبكِ في كل عاصفة وكل يوم مشمس.

إلى الأبد،
الحسين`,

  fr: `Ma chère Zineb,

Chaque matin quand je me réveille, tu es la première pensée dans mon esprit. Chaque soir avant de dormir, tu es la dernière belle chose à laquelle je pense.

Tu es ma paix, ma joie, mon foyer. Quand je suis avec toi, tout semble juste dans ce monde.

J'aime comment tu me fais rire, comment tu me comprends sans mots, comment ton sourire illumine toute ma journée.

Tu n'es pas seulement ma partenaire - tu es ma meilleure amie, mon âme sœur, tout ce que j'ai.

Je te promets de t'aimer, de te chérir, de rester à tes côtés à travers chaque orage et chaque journée ensoleillée.

Pour toujours,
Elhoussine`,

  en: `My Dearest Zineb,

Every morning when I wake up, you're the first thought in my mind. Every night before I sleep, you're the last beautiful thing I think about.

You are my peace, my joy, my home. When I'm with you, everything feels right in this world.

I love how you make me laugh, how you understand me without words, how your smile lights up my entire day.

You are not just my partner - you are my best friend, my soulmate, my everything.

I promise to love you, to cherish you, to stand by your side through every storm and every sunny day.

Forever yours,
Elhoussine`,
};

const PHOTOS = {
  ar: [
    { id: 1, title: "نحن" },
    { id: 2, title: "الذكريات" },
    { id: 3, title: "الحب" },
    { id: 4, title: "معاً" },
    { id: 5, title: "للأبد" },
    { id: 6, title: "زينب" },
  ],
  fr: [
    { id: 1, title: "Nous" },
    { id: 2, title: "Souvenirs" },
    { id: 3, title: "Amour" },
    { id: 4, title: "Ensemble" },
    { id: 5, title: "Toujours" },
    { id: 6, title: "Zineb" },
  ],
  en: [
    { id: 1, title: "Us" },
    { id: 2, title: "Memories" },
    { id: 3, title: "Love" },
    { id: 4, title: "Together" },
    { id: 5, title: "Forever" },
    { id: 6, title: "Zineb" },
  ],
};

const WEDDING_DATE_DISPLAY = {
  ar: "١٩ نوفمبر ٢٠٢٥",
  fr: "19 Novembre 2025",
  en: "November 19, 2025",
};

type Lang = "ar" | "fr" | "en";

const TRANSLATIONS = {
  ar: {
    heroSubtitle: "حكاية حبنا",
    heroCta: "ابدئي القراءة",
    countdownLabel: "العد التنازلي للزفاف",
    days: "أيام",
    hours: "ساعات",
    minutes: "دقائق",
    seconds: "ثوانٍ",
    loveLetterTitle: "رسالة لحبيبتي",
    ourStory: "قصتنا",
    gallery: "ألبوم الذكريات",
    footer: "أحبكِ إلى الأبد",
    targetDate: "التاريخ: ",
    scrollDown: "مرّري للأسفل",
    yourPhoto: "صورتكِ",
    sectionTitle1: "حين التقينا",
    sectionTitle2: "اقترابنا",
    sectionTitle3: "أبدينا",
  },
  fr: {
    heroSubtitle: "Notre histoire d'amour",
    heroCta: "Commencer",
    countdownLabel: "Compte à rebours",
    days: "Jours",
    hours: "Heures",
    minutes: "Minutes",
    seconds: "Secondes",
    loveLetterTitle: "Ma lettre d'amour",
    ourStory: "Notre histoire",
    gallery: "Nos souvenirs",
    footer: "Je t'aime pour toujours",
    targetDate: "Date: ",
    scrollDown: "Faire défiler",
    yourPhoto: "Votre photo",
    sectionTitle1: "Quand Nous Nous Sommes Rencontrés",
    sectionTitle2: "Notre Approfondissement",
    sectionTitle3: "Notre Pour Toujours",
  },
  en: {
    heroSubtitle: "Our Love Story",
    heroCta: "Read Our Story",
    countdownLabel: "Countdown to Our Wedding",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    loveLetterTitle: "A Love Letter",
    ourStory: "Our Story",
    gallery: "Our Memories",
    footer: "I love you forever",
    targetDate: "Date: ",
    scrollDown: "Scroll Down",
    yourPhoto: "Your Photo",
    sectionTitle1: "How We Met",
    sectionTitle2: "Growing Closer",
    sectionTitle3: "Our Forever",
  },
};


function useCountdown(target: Date) {
  const [now, setNow] = useState(() => (typeof window !== 'undefined' ? new Date() : new Date('2026-01-01')));
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return useMemo(() => {
    const dateToUse = isMounted ? now : new Date('2026-01-01');
    const diff = target.getTime() - dateToUse.getTime();
    const isPast = diff <= 0;
    const abs = Math.abs(diff);
    const totalSeconds = Math.floor(abs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { isPast, days, hours, minutes, seconds };
  }, [now, target, isMounted]);
}

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useState<Lang>("en");
  const countdown = useCountdown(WEDDING_DATE);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.set(".hero-text", { opacity: 0, y: 50 });
      gsap.set(".hero-line", { scaleX: 0 });
      gsap.to(".hero-text", { opacity: 1, y: 0, duration: 1.2, stagger: 0.2, ease: "power3.out" });
      gsap.to(".hero-line", { scaleX: 1, duration: 1.5, ease: "power2.inOut" });



      gsap.fromTo(".countdown-card", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "back.out(1.7)", scrollTrigger: { trigger: ".countdown-section", start: "top 75%" } });

      gsap.utils.toArray<HTMLElement>(".gallery-item").forEach((item, i) => {
        gsap.fromTo(item, { opacity: 0, y: 40, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: i * 0.1, ease: "power3.out", scrollTrigger: { trigger: ".gallery-section", start: "top 70%" } });
      });

      gsap.utils.toArray<HTMLElement>(".letter-line").forEach((line) => {
        gsap.fromTo(line, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: line, start: "top 90%" } });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#faf8f5] text-[#3d2f2b]">
      <div className="fixed top-6 right-6 z-50">
        <div className="flex items-center gap-2 rounded-full border border-[#eadfd8] bg-white/90 px-3 py-2 shadow-lg backdrop-blur">
          {(["ar", "fr", "en"] as Lang[]).map((code) => (
            <button key={code} onClick={() => setLang(code)} className={`rounded-full px-3 py-1 text-xs font-semibold uppercase transition ${lang === code ? "bg-[#e9b9b1] text-[#3d2f2b]" : "text-[#9b7b6f] hover:text-[#3d2f2b]"}`}>{code}</button>
          ))}
        </div>
      </div>

      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-[#f6d8d5]/40 blur-3xl" />
          <div className="absolute right-1/4 top-40 h-60 w-60 rounded-full bg-[#f1e3d3]/50 blur-3xl" />
          <div className="absolute bottom-20 left-1/3 h-80 w-80 rounded-full bg-[#dbe6d5]/40 blur-3xl" />
        </div>
        <div className="relative z-10 text-center">
          <p className="hero-text text-sm uppercase tracking-[0.4em] text-[#b08e80]">Elhoussine & Zineb</p>
          <h1 className="hero-text mt-4 text-5xl font-light italic sm:text-7xl lg:text-8xl">{t.heroSubtitle}</h1>
          <div className="hero-line mx-auto mt-6 h-0.5 w-24 bg-[#e9b9b1]" />
      <Timeline sections={STORY_MOMENTS[lang]} />

          <div className="hero-text mt-12">
            <button onClick={() => document.querySelector(".timeline-section")?.scrollIntoView({ behavior: "smooth" })} className="group rounded-full bg-[#3d2f2b] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#4a3832] hover:scale-105">{t.heroCta} ↓</button>
          </div>
        </div>
        <div className="absolute bottom-10 animate-bounce text-[#9b7b6f]"><span className="text-xs uppercase tracking-widest">{t.scrollDown}</span></div>
      </section>



      <section className="countdown-section relative px-6 py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5] via-[#f7f1ed] to-[#fff8f5]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-light italic text-[#3d2f2b]">{t.countdownLabel}</h2>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {[{ label: t.days, value: countdown.days }, { label: t.hours, value: countdown.hours }, { label: t.minutes, value: countdown.minutes }, { label: t.seconds, value: countdown.seconds }].map((item) => (
              <div key={item.label} className="countdown-card rounded-2xl bg-white p-8 shadow-lg min-w-[120px]">
                <p className="text-4xl font-light text-[#3d2f2b]">{item.value}</p>
                <p className="mt-2 text-xs uppercase tracking-widest text-[#9b7b6f]">{item.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-[#9b7b6f]">{t.targetDate} {WEDDING_DATE.toLocaleDateString()}</p>
        </div>
      </section>

      <section className="relative px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center text-2xl font-light italic text-[#3d2f2b]">{t.loveLetterTitle}</h2>
          <div className="rounded-3xl bg-white p-8 shadow-lg sm:p-12">
            {(LOVE_LETTER[lang] as string).split("\n\n").map((paragraph: string, i: number) => (
              <p key={i} className="letter-line mb-6 text-lg leading-relaxed text-[#6f5a52]">{paragraph}</p>
            ))}
          </div>

        </div>
      </section>

      <section className="gallery-section relative px-6 py-24">
        <div className="absolute inset-0 bg-gradient-to-t from-[#faf8f5] to-transparent" />
        <div className="relative mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-2xl font-light italic text-[#3d2f2b]">{t.gallery}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(PHOTOS[lang] as typeof PHOTOS.en).map((photo) => (
              <div key={photo.id} className="gallery-item overflow-hidden rounded-2xl bg-white shadow-lg">
                <div className="aspect-[4/5] bg-[#f7f1ed]">
                  <div className="flex h-full items-center justify-center text-[#9b7b6f]"><span className="text-sm">{t.yourPhoto}</span></div>

                </div>
                <p className="p-4 text-center text-sm font-medium text-[#3d2f2b]">{photo.title}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <footer className="relative px-6 py-16 text-center">
        <p className="text-lg italic text-[#9b7b6f]">{t.footer}</p>
        <p className="mt-2 text-sm uppercase tracking-widest text-[#b08e80]">Elhoussine ❤️ Zineb</p>
      </footer>
    </div>
  );
}
