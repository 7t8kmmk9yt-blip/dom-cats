import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  Ban,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Droplets,
  FileText,
  HeartPulse,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
  ZoomIn,
} from "lucide-react";

/* ─────────────────────────── helpers ─────────────────────────── */

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (window.location.search.includes("snapshot")) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

/* ─────────────────────────── data ─────────────────────────── */

const modules = [
  {
    n: "01",
    tag: "Диагностика",
    title: "Метка или промах?",
    short: "Понять, что именно происходит, за один вечер",
    desc: "Метка и промах выглядят похоже, но лечатся по-разному. В модуле — таблица признаков, проверка ультрафиолетом и первые шаги, которые подходят обоим случаям.",
    bullets: ["Таблица «метка / промах»", "УФ-фонарь и карта пятен", "План первого вечера"],
    img: "./preview/m1.jpg",
  },
  {
    n: "02",
    tag: "Здоровье",
    title: "Сначала здоровье",
    short: "Исключить боль до любых экспериментов со средой",
    desc: "Цистит, МКБ и закупорка уретры часто выглядят как «поведение». Светофор симптомов покажет, когда ехать сегодня, когда ждать 48 часов, а когда просто наблюдать.",
    bullets: ["Светофор симптомов", "Что собрать к визиту", "Красные флаги"],
    img: "./preview/m2.jpg",
  },
  {
    n: "03",
    tag: "Лоток",
    title: "Лоток, в который хочется вернуться",
    short: "Пять параметров и план квартиры",
    desc: "Размер, тип, наполнитель, место и чистота — пять рычагов, которые чаще всего решают проблему. С чертежом правильного лотка и схемой расстановки в квартире.",
    bullets: ["Чертёж с размерами", "Правило N + 1", "Частые ошибки"],
    img: "./preview/m3.jpg",
  },
  {
    n: "04",
    tag: "Территория",
    title: "Территория без стресса",
    short: "Дать кошке опоры, а не победить её",
    desc: "Метка — часто сигнал «мне тревожно за мою территорию». Разбираем пять ресурсов, игру-охоту, феромоны и то, как убрать конфликты между кошками.",
    bullets: ["Схема пяти ресурсов", "Игра-охота за 10 минут", "Аудит территории"],
    img: "./preview/m4.jpg",
  },
  {
    n: "05",
    tag: "План",
    title: "План на 21 день",
    short: "Три фазы и понятные критерии прогресса",
    desc: "Не «переучить любой ценой», а эксперимент: одно изменение за раз, дневник наблюдений и точка решения на 14-й день. С графиком ожидаемой динамики.",
    bullets: ["Фазы 1–3, 4–14 и 15–21", "Критерии прогресса", "Три ошибки плана"],
    img: "./preview/m5.jpg",
  },
  {
    n: "06",
    tag: "Уборка",
    title: "Убрать запах",
    short: "Четыре шага, которые действительно работают",
    desc: "Пока в доме остаются следы, кошка читает их как приглашение. Протокол уборки по поверхностям, ферментные средства и список того, что нельзя делать.",
    bullets: ["Протокол из 4 шагов", "Таблица поверхностей", "Как мыть лоток"],
    img: "./preview/m6.jpg",
  },
  {
    n: "07",
    tag: "Профилактика",
    title: "Профилактика и специалист",
    short: "Заметить раньше, чем привычка закрепится",
    desc: "Календарь привычек, красные флаги, вопросы врачу и план на случай переезда, ремонта или нового питомца. Чтобы не начинать всё с нуля.",
    bullets: ["Календарь привычек", "Когда звать специалиста", "План после рецидива"],
    img: "./preview/m7.jpg",
  },
];

const gallery = [
  { src: "./preview/cover.jpg", caption: "Обложка гайда", tall: true },
  { src: "./preview/m1.jpg", caption: "Модуль 1 · разворот" },
  { src: "./preview/m3.jpg", caption: "Модуль 3 · пять параметров лотка" },
  { src: "./preview/m4.jpg", caption: "Модуль 4 · пять ресурсов" },
  { src: "./preview/progress.jpg", caption: "Модуль 5 · динамика прогресса" },
  { src: "./preview/diary.jpg", caption: "Рабочая тетрадь · дневник" },
  { src: "./preview/rules.jpg", caption: "Десять правил" },
];

const faq = [
  {
    q: "Это про поведение или про здоровье?",
    a: "Про оба, и это принципиально. Модуль 2 помогает исключить болезнь до того, как вы начнёте менять лотки и наполнители. Если есть красные флаги — задержка мочи, кровь, боль — гайд сначала отправит вас к врачу.",
  },
  {
    q: "Сколько ждать результата?",
    a: "Первые изменения обычно видны на второй неделе, устойчивый результат — через 6–8 недель. 21 день в плане — это не финиш, а первая честная проверка гипотез. Быстрые обещания «за три дня» здесь не работают.",
  },
  {
    q: "Подойдёт ли для нескольких кошек?",
    a: "Да. Правило N + 1, расстановка лотков, ресурсы и конфликты между кошками разобраны отдельно. В доме с двумя и более кошками это часто главная причина меток.",
  },
  {
    q: "У кошки цистит. Мне можно читать?",
    a: "Да, но начинайте с врача. Гайд не лечит и не заменяет осмотр. Он помогает подготовиться к визиту, собрать анамнез и не усугубить стресс, пока идёт лечение.",
  },
  {
    q: "Нужно ли кастрировать кота?",
    a: "Кастрация снижает вероятность мечения, но не гарантирует результат: около 10% кастрированных котов продолжают метить. Поэтому в гайде она рассматривается как один из факторов, а не как единственное решение.",
  },
  {
    q: "А если ничего не изменится?",
    a: "На 14-й день есть точка решения: вернуться к здоровью, проверить среду или подключить ветеринарного поведенческого специалиста. В модуле 7 — вопросы, которые стоит задать на консультации.",
  },
  {
    q: "Как я получу файл?",
    a: "После подтверждения заявки пришлём PDF на почту или в Telegram. Файл открывается на телефоне, планшете и компьютере, рабочую тетрадь можно распечатать.",
  },
  {
    q: "Кому гайд не подойдёт?",
    a: "Тем, кто ищет «таблетку» или способ наказать кошку. Метод строится на изменениях среды и наблюдении: это требует нескольких недель внимания, зато не разрушает доверие.",
  },
];

/* ─────────────────────────── small components ─────────────────────────── */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terra">
      <span className="h-px w-8 bg-terra/60" />
      {children}
    </div>
  );
}

function CheckLine({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[15px] leading-relaxed text-graphite">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/15 text-sage">
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
      {children}
    </li>
  );
}

/* ─────────────────────────── page ─────────────────────────── */

export default function Home() {
  useReveal();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || lightbox !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, lightbox]);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const stepLightbox = useCallback((dir: number) => {
    setLightbox((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length));
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, closeLightbox, stepLightbox]);


  const nav = [
    { id: "problem", label: "Проблема" },
    { id: "modules", label: "Содержание" },
    { id: "look", label: "Внутри" },
    { id: "pricing", label: "Тарифы" },
    { id: "faq", label: "Вопросы" },
  ];

  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* ── Header ─────────────────────────────────────────────── */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "border-b border-hairline/70 bg-cream/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="container-wide flex h-[72px] items-center justify-between gap-6">
          <a href="#top" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-cream transition-transform group-hover:-rotate-6">
              <span className="font-display text-lg">Т</span>
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[17px]">Дом без кошачьего запаха</span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-muted">практические гайды</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-[13.5px] font-medium text-graphite transition-colors hover:text-terra"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo("pricing")}
              className="hidden rounded-full bg-terra px-5 py-2.5 text-[13px] font-bold text-paper transition-all hover:bg-[#9d4730] hover:shadow-lg sm:inline-flex"
            >
              Забрать гайд
            </button>
            <button
              aria-label="Меню"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-paper lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile menu ────────────────────────────────────────── */}
      <div
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-0 z-[60] transition-opacity duration-300 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        <div
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-paper p-6 shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-xl">Дом без кошачьего запаха</span>
            <button
              aria-label="Закрыть меню"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-1">
            {nav.map((item, i) => (
              <button
                key={item.id}
                onClick={() => {
                  setMenuOpen(false);
                  setTimeout(() => scrollTo(item.id), 150);
                }}
                className="flex items-center justify-between border-b border-hairline/70 py-4 text-left text-lg font-medium"
              >
                {item.label}
                <span className="font-display text-sm text-terra">0{i + 1}</span>
              </button>
            ))}
          </nav>
          <button
            onClick={() => {
              setMenuOpen(false);
              setTimeout(() => scrollTo("pricing"), 150);
            }}
            className="mt-auto w-full rounded-full bg-terra px-5 py-4 text-sm font-bold text-paper"
          >
            Купить гайд — 590 ₽
          </button>
          <p className="mt-3 text-center text-[11px] text-muted">PDF · 32 страницы · 7 модулей</p>
        </div>
      </div>

      <main id="top">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="grain relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
          <div className="pointer-events-none absolute -right-24 top-24 h-[420px] w-[420px] rounded-full bg-sage-light/50 blur-3xl" />
          <div className="pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-terra-light/40 blur-3xl" />
          <div className="container-wide relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="reveal">
              <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-paper/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-graphite">
                <Sparkles className="h-3.5 w-3.5 text-terra" />
                PDF · 32 страницы · 7 модулей
              </div>
              <h1 className="mt-6 font-display text-[40px] leading-[1.04] sm:text-[54px] lg:text-[62px]">
                Кошка метит в доме.
                <br />
                <span className="text-terra">Это не месть.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-graphite">
                Пошаговый план на 21 день, который возвращает кошке спокойствие, а дому — ощущение чистоты.
                Без наказаний, без «переучить любой ценой» и без обещаний чуда за три дня.
              </p>
              <ul className="mt-7 space-y-3">
                <CheckLine>7 модулей и 9 инфографик: от диагностики до профилактики</CheckLine>
                <CheckLine>Рабочая тетрадь: дневник, чек-лист лотка, карта квартиры, трекер</CheckLine>
                <CheckLine>Только клинические рекомендации AAFP/ISFM, FelineVMA, AAHA и Cornell</CheckLine>
              </ul>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  onClick={() => scrollTo("pricing")}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-terra px-7 py-4 text-[15px] font-bold text-paper shadow-lg shadow-terra/20 transition-all hover:-translate-y-0.5 hover:bg-[#9d4730] hover:shadow-xl"
                >
                  Купить гайд — 590 ₽
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => scrollTo("modules")}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-paper/60 px-7 py-4 text-[15px] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-paper"
                >
                  Смотреть содержание
                </button>
              </div>
              <p className="mt-4 flex items-center gap-2 text-[12px] text-muted">
                <ShieldCheck className="h-4 w-4 text-sage" />
                Файл приходит сразу после подтверждения заявки
              </p>
            </div>

            <div className="reveal relative mx-auto w-full max-w-[480px]" style={{ transitionDelay: "120ms" }}>
              <div className="absolute inset-x-8 top-10 h-[80%] rounded-[40px] bg-sage/15 blur-2xl" />
              <div className="relative mx-auto w-[82%] rotate-[-3deg] transition-transform duration-500 hover:rotate-0">
                <img
                  src="./preview/cover.jpg"
                  alt="Обложка гайда «Кошка метит в доме»"
                  className="shadow-book w-full rounded-[6px] border border-white/50"
                  width={900}
                  height={1273}
                />
              </div>

              <div className="absolute -bottom-8 left-0 hidden w-[172px] -rotate-2 rounded-2xl border border-hairline bg-paper p-4 shadow-card sm:block">
                <div className="font-display text-3xl text-terra">10%</div>
                <p className="mt-1 text-[11px] leading-snug text-muted">
                  кастрированных котов продолжают метить — и это не приговор
                </p>
              </div>
              <div className="absolute -right-2 bottom-4 hidden w-[168px] rotate-2 rounded-2xl border border-hairline bg-ink p-4 text-cream shadow-card sm:block">
                <div className="font-display text-2xl">N + 1</div>
                <p className="mt-1 text-[11px] leading-snug text-cream/70">лотков в доме с несколькими кошками</p>
              </div>
              <div className="absolute -top-5 right-6 flex h-[86px] w-[86px] rotate-6 items-center justify-center rounded-full border border-terra/30 bg-cream text-center shadow-card">
                <div>
                  <div className="font-display text-2xl leading-none text-terra">21</div>
                  <div className="mt-1 text-[9px] uppercase tracking-[0.16em] text-muted">день плана</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Marquee ──────────────────────────────────────────── */}
        <div className="marquee border-y border-ink/10 bg-ink py-3 text-cream">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {["Метка", "Промах", "Здоровье", "Лоток", "Территория", "План 21 день", "Запах", "Профилактика"].map(
                  (w) => (
                    <span key={w} className="flex items-center">
                      <span className="px-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-cream/80">
                        {w}
                      </span>
                      <span className="text-terra-light">✳</span>
                    </span>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Problem ──────────────────────────────────────────── */}
        <section id="problem" className="scroll-mt-24 bg-paper py-20 md:py-28">
          <div className="container-wide">
            <div className="reveal max-w-3xl">
              <Eyebrow>Знакомо?</Eyebrow>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-[44px]">
                Вы не плохой хозяин.
                <br />
                Просто кошке тревожно.
              </h2>
              <p className="mt-5 text-[16.5px] leading-relaxed text-graphite">
                Запах возвращается даже после генеральной уборки. Лоток стоит нетронутым, а любимый угол дивана —
                нет. Вы пробовали ругать, закрывать, менять наполнитель. Стало только тише — и хуже.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Droplets,
                  title: "Запах возвращается",
                  text: "Обычное моющее убирает то, что чувствуем мы. Кристаллы мочевой кислоты остаются — и кошка читает их как «здесь можно».",
                },
                {
                  icon: Ban,
                  title: "Наказание не работает",
                  text: "Крик и «ткнуть носом» не убирают причину. Кошка начинает метить скрытно — за диваном, под кроватью, в шкафу.",
                },
                {
                  icon: Stethoscope,
                  title: "Лоток игнорируют",
                  text: "Слишком маленький, слишком грязный, слишком закрытый или стоит рядом с едой. Пять параметров решают больше, чем уговоры.",
                },
                {
                  icon: HeartPulse,
                  title: "Страшно за здоровье",
                  text: "Цистит и закупорка уретры маскируются под «поведение». В гайде есть светофор: когда ехать сегодня, а когда наблюдать.",
                },
              ].map((card, i) => (
                <div
                  key={card.title}
                  className="reveal group rounded-3xl border border-hairline/80 bg-cream/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sage/40 hover:bg-cream hover:shadow-card"
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-sage shadow-sm transition-colors group-hover:bg-sage group-hover:text-paper">
                    <card.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-[16px] font-bold">{card.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{card.text}</p>
                </div>
              ))}
            </div>

            <div className="reveal mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-sage/20 bg-sage/10 px-6 py-5 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-[14.5px] leading-relaxed text-graphite">
                <span className="font-bold text-ink">Проблема не в характере кошки — и не в вас.</span> Чаще всего её
                решают среда, здоровье и наблюдение. Гайд — это маршрут, а не набор лайфхаков.
              </p>
              <button
                onClick={() => scrollTo("modules")}
                className="inline-flex shrink-0 items-center gap-2 text-[13px] font-bold text-terra transition-all hover:gap-3"
              >
                Посмотреть маршрут <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* ── Diagnosis split ─────────────────────────────────── */}
        <section className="bg-cream py-20 md:py-28">
          <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
            <div className="reveal">
              <Eyebrow>Модуль 01</Eyebrow>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-[44px]">
                Метка или промах?
                <br />
                От этого зависит всё.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-graphite">
                Метка — это сообщение: «территория занята», «здесь чужой кот», «мне тревожно». Промах — попытка
                сходить туда, где не больно и не страшно. Лечатся они по-разному, а первые шаги совпадают: убрать
                запах, зафиксировать факты, проверить здоровье.
              </p>
              <ul className="mt-6 space-y-3">
                <CheckLine>Таблица признаков: поверхность, поза, объём, высота</CheckLine>
                <CheckLine>Как поймать момент без круглосуточного дежурства</CheckLine>
                <CheckLine>План первого вечера — шесть конкретных действий</CheckLine>
              </ul>
              <button
                onClick={() => scrollTo("modules")}
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-[13.5px] font-bold transition-colors hover:border-terra hover:text-terra"
              >
                Открыть модуль <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div
              className="reveal rounded-[28px] border border-hairline bg-paper p-2 shadow-card"
              style={{ transitionDelay: "100ms" }}
            >
              <div className="overflow-hidden rounded-[22px] border border-hairline/70">
                <div className="grid grid-cols-[1.1fr_1fr_1fr] bg-ink text-cream">
                  <div className="px-4 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-cream/50">
                    Признак
                  </div>
                  <div className="px-4 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-terra-light">
                    Метка
                  </div>
                  <div className="px-4 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-sage-light">
                    Промах
                  </div>
                </div>
                {[
                  ["Поверхность", "Стена, дверь, угол дивана", "Пол, кровать, ковёр, ванна"],
                  ["Поза", "Стоит, хвост поднят и вибрирует", "Сидит на корточках, как в лотке"],
                  ["Объём", "Несколько капель, 1–5 мл", "Полноценная лужа, 20–100 мл"],
                  ["Высота", "Обычно 20–60 см от пола", "На уровне пола"],
                  ["Повторяемость", "Одни и те же точки, обновляет", "Разные места или одно «любимое»"],
                ].map((row, i) => (
                  <div
                    key={row[0]}
                    className={`grid grid-cols-[1.1fr_1fr_1fr] border-t border-hairline/70 ${
                      i % 2 === 0 ? "bg-cream/50" : "bg-paper"
                    }`}
                  >
                    <div className="px-4 py-3.5 text-[11.5px] font-bold text-ink">{row[0]}</div>
                    <div className="px-4 py-3.5 text-[11.5px] leading-snug text-graphite">{row[1]}</div>
                    <div className="px-4 py-3.5 text-[11.5px] leading-snug text-graphite">{row[2]}</div>
                  </div>
                ))}
              </div>
              <p className="px-4 py-3 text-[11px] leading-relaxed text-muted">
                Бывают смешанные случаи: сначала цистит, потом привычка к новому месту. Тогда план совмещает
                модули 2 и 3.
              </p>
            </div>
          </div>
        </section>

        {/* ── Punishment dark ──────────────────────────────────── */}
        <section className="grain relative overflow-hidden bg-ink py-20 text-cream md:py-28">
          <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full border border-cream/10" />
          <div className="pointer-events-none absolute -bottom-40 -left-24 h-[460px] w-[460px] rounded-full border border-cream/10" />
          <div className="container-wide relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="reveal">
              <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terra-light">
                <span className="h-px w-8 bg-terra-light/60" />
                Почему наказание не работает
              </div>
              <blockquote className="mt-6 font-display text-[28px] leading-[1.2] sm:text-[36px] md:text-[44px]">
                «Наказание не убирает тревогу.
                <br />
                Оно учит кошку прятать её».
              </blockquote>
              <p className="mt-7 max-w-xl text-[15.5px] leading-relaxed text-cream/70">
                Кошка не связывает ваш крик с лужей, которую сделала два часа назад. Зато связывает с вами. Метки
                уходят за диван и под кровать, а доверие — туда же. Поэтому в гайде нет ни одного совета «ткнуть
                носом» или «закрыть в лотке».
              </p>
            </div>
            <div className="reveal grid gap-4" style={{ transitionDelay: "120ms" }}>
              {[
                ["01", "Страх усиливает метки", "Тревога — топливо для мечения. Наказание добавляет её, а не убирает."],
                ["02", "Вы теряете контроль", "Скрытые метки труднее найти: вы перестаёте видеть, что происходит."],
                ["03", "Доверие сложнее вернуть", "Кошка начинает избегать рук. Работа со средой идёт медленнее."],
              ].map(([n, t, d]) => (
                <div key={n} className="flex gap-5 rounded-2xl border border-cream/10 bg-cream/[0.04] p-5">
                  <span className="font-display text-xl text-terra-light">{n}</span>
                  <div>
                    <div className="text-[14.5px] font-bold">{t}</div>
                    <div className="mt-1 text-[13px] leading-relaxed text-cream/60">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Modules accordion ───────────────────────────────── */}
        <section id="modules" className="scroll-mt-24 bg-paper py-20 md:py-28">
          <div className="container-wide">
            <div className="reveal max-w-3xl">
              <Eyebrow>Содержание</Eyebrow>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-[44px]">
                Семь модулей — один маршрут
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-graphite">
                Не главы для чтения подряд, а последовательность: понять тип поведения, исключить болезнь, собрать
                среду и только потом запускать план. Нажмите на модуль, чтобы заглянуть внутрь.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-[26px] border border-hairline bg-cream/50">
              {modules.map((m, i) => {
                const open = openModule === i;
                return (
                  <div key={m.n} className={`border-b border-hairline/80 last:border-b-0 ${open ? "bg-paper" : ""}`}>
                    <button
                      onClick={() => setOpenModule(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left transition-colors hover:bg-paper/70 md:px-7"
                    >
                      <span className={`font-display text-[22px] leading-none ${open ? "text-terra" : "text-ink/35"}`}>
                        {m.n}
                      </span>
                      <span className="flex-1">
                        <span className="block text-[16px] font-bold md:text-[18px]">{m.title}</span>
                        <span className="mt-0.5 block text-[12.5px] text-muted">{m.short}</span>
                      </span>
                      <span className="hidden rounded-full border border-hairline px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-muted sm:block">
                        {m.tag}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${
                          open ? "rotate-180 text-terra" : ""
                        }`}
                      />
                    </button>
                    <div className={`acc-grid ${open ? "open" : ""}`}>
                      <div className="acc-inner">
                        <div className="grid items-center gap-6 px-5 pb-7 pt-1 md:grid-cols-[1fr_250px] md:px-7 md:pl-[62px]">
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                              Что внутри
                            </div>
                            <p className="mt-2 text-[14px] leading-relaxed text-graphite">{m.desc}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {m.bullets.map((b) => (
                                <span
                                  key={b}
                                  className="rounded-full bg-sage/10 px-3 py-1.5 text-[11.5px] font-semibold text-sage"
                                >
                                  {b}
                                </span>
                              ))}
                            </div>
                            <div className="mt-5 flex items-center gap-2 text-[12px] text-muted">
                              <FileText className="h-3.5 w-3.5" />
                              Разворот модуля · 2–3 страницы PDF
                            </div>
                          </div>
                          <button
                            onClick={() => setLightbox(gallery.findIndex((g) => g.src === m.img))}
                            className="group relative overflow-hidden rounded-xl border border-hairline bg-paper"
                          >
                            <img
                              src={m.img}
                              alt={`Страница: ${m.title}`}
                              loading="lazy"
                              className="h-[240px] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors group-hover:bg-ink/30">
                              <ZoomIn className="h-6 w-6 text-paper opacity-0 transition-opacity group-hover:opacity-100" />
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="reveal mt-8 grid items-center gap-6 overflow-hidden rounded-[26px] bg-sage p-6 text-cream sm:grid-cols-[1fr_180px] md:p-8">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-cream/60">
                  Бонус внутри
                </div>
                <h3 className="mt-2 font-display text-2xl md:text-[30px]">Рабочая тетрадь</h3>
                <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-cream/80">
                  Дневник наблюдений на 7 дней, чек-лист настройки лотка, карта квартиры и трекер 21 дня.
                  Распечатайте или заполняйте с телефона — главное, чтобы записи были регулярными.
                </p>
                <button
                  onClick={() => setLightbox(gallery.findIndex((g) => g.src === "./preview/diary.jpg"))}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-[12.5px] font-bold text-ink transition-transform hover:-translate-y-0.5"
                >
                  Посмотреть дневник <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                onClick={() => setLightbox(gallery.findIndex((g) => g.src === "./preview/diary.jpg"))}
                className="hidden overflow-hidden rounded-xl border border-cream/20 sm:block"
              >
                <img src="./preview/diary.jpg" alt="Дневник наблюдений" loading="lazy" className="w-full" />
              </button>
            </div>
          </div>
        </section>

        {/* ── Gallery ──────────────────────────────────────────── */}
        <section id="look" className="scroll-mt-24 bg-cream py-20 md:py-28">
          <div className="container-wide">
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <Eyebrow>Загляните внутрь</Eyebrow>
                <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-[44px]">
                  Дизайн, который хочется читать
                </h2>
                <p className="mt-5 text-[16px] leading-relaxed text-graphite">
                  Тёплая палитра, крупная типографика и инфографика на каждый модуль: чертёж лотка, светофор
                  симптомов, схема ресурсов, график прогресса. Не «стена текста», а рабочая книга.
                </p>
              </div>
              <div className="hidden items-center gap-2 text-[12px] text-muted md:flex">
                <ZoomIn className="h-4 w-4" /> Нажмите на страницу, чтобы увеличить
              </div>
            </div>

            <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:-mx-2 md:px-2">
              {gallery.map((g, i) => (
                <button
                  key={g.src}
                  onClick={() => setLightbox(i)}
                  className="group relative w-[220px] shrink-0 snap-start overflow-hidden rounded-2xl border border-hairline bg-paper text-left shadow-card transition-transform duration-300 hover:-translate-y-1 md:w-[250px]"
                >
                  <img
                    src={g.src}
                    alt={g.caption}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="flex items-center justify-between gap-2 border-t border-hairline/70 bg-paper px-3.5 py-3 text-[11.5px] font-semibold text-graphite">
                    {g.caption}
                    <ZoomIn className="h-3.5 w-3.5 shrink-0 text-muted" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Results ──────────────────────────────────────────── */}
        <section className="bg-paper py-20 md:py-28">
          <div className="container-wide">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div className="reveal">
                <Eyebrow>Результат</Eyebrow>
                <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
                  Что изменится через 21 день
                </h2>
                <p className="mt-5 text-[15.5px] leading-relaxed text-graphite">
                  Не «идеальная кошка», а понятный дом: чище, спокойнее и предсказуемее. Вы будете знать, что
                  делать при первом пятне, а не искать советы по форумам в панике.
                </p>
                <ul className="mt-6 space-y-3">
                  <CheckLine>Поймёте, метка это или промах, и перестанете лечить не то</CheckLine>
                  <CheckLine>Соберёте лоток, к которому хочется возвращаться</CheckLine>
                  <CheckLine>Получите план на 21 день и критерии, по которым видно прогресс</CheckLine>
                  <CheckLine>Научитесь убирать запах так, чтобы он не возвращался</CheckLine>
                </ul>
              </div>

              <div className="reveal grid grid-cols-2 gap-4 self-start" style={{ transitionDelay: "100ms" }}>
                {[
                  ["7", "модулей: от диагностики до профилактики"],
                  ["9", "инфографик: схемы, чертежи, светофоры"],
                  ["21", "день пошагового плана с точкой решения"],
                  ["32", "страницы, которые можно читать с телефона"],
                ].map(([n, t]) => (
                  <div key={n} className="rounded-3xl border border-hairline bg-cream/60 p-6">
                    <div className="font-display text-4xl text-terra">{n}</div>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{t}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal mt-14 grid gap-4 rounded-[26px] border border-hairline bg-cream/50 p-6 sm:grid-cols-2 md:p-8">
              <div>
                <h3 className="text-[15px] font-bold uppercase tracking-[0.12em] text-sage">Подойдёт</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-graphite">
                  Владельцам квартирных кошек — одной или нескольких, — если метки появились после переезда,
                  ремонта, нового питомца или «ни с того ни с сего».
                </p>
              </div>
              <div>
                <h3 className="text-[15px] font-bold uppercase tracking-[0.12em] text-terra">Не заменит</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-graphite">
                  Осмотр врача при острой задержке мочи и работу поведенческого специалиста в тяжёлых случаях.
                  Гайд помогает подготовиться к обоим.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Pricing ──────────────────────────────────────────── */}
        <section id="pricing" className="grain scroll-mt-24 bg-ink py-20 text-cream md:py-28">
          <div className="container-wide">
            <div className="reveal mx-auto max-w-2xl text-center">
              <div className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-terra-light">
                <span className="h-px w-8 bg-terra-light/60" />
                Стоимость
                <span className="h-px w-8 bg-terra-light/60" />
              </div>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-[46px]">
                Практический PDF-гайд
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-cream/70">
                Один понятный формат: 32 страницы с пошаговым планом, инфографикой и рабочей тетрадью.
              </p>
            </div>

            <div className="mx-auto mt-12 max-w-xl">
              {/* Guide */}
              <div className="reveal flex flex-col rounded-[28px] bg-paper p-7 text-ink md:p-9">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">Гайд</div>
                    <h3 className="mt-2 font-display text-2xl">PDF-гайд</h3>
                  </div>
                  <BookOpen className="h-7 w-7 text-sage" />
                </div>
                <div className="mt-6 flex items-end gap-2">
                  <span className="font-display text-5xl">590 ₽</span>
                  <span className="pb-1 text-[12px] text-muted">доступ к PDF</span>
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-graphite">
                  Для тех, кто хочет разобраться самостоятельно: понять причину, собрать лоток и пройти план.
                </p>
                <ul className="mt-6 space-y-3 border-t border-hairline pt-6">
                  {[
                    "32 страницы, 7 модулей",
                    "9 инфографик и таблиц",
                    "План на 21 день",
                    "Список источников и красные флаги",
                    "Читается с телефона и планшета",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[13.5px]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" strokeWidth={3} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => window.open("./guide.pdf", "_blank", "noopener,noreferrer")}
                  className="mt-8 w-full rounded-full bg-terra px-6 py-4 text-[14px] font-bold text-paper transition-transform hover:-translate-y-0.5 hover:bg-[#9d4730] hover:shadow-lg"
                >
                  Купить гайд — 590 ₽
                </button>
              </div>

            </div>

            <p className="mt-8 text-center text-[12px] text-cream/50">
              PDF открывается сразу · можно читать с телефона и распечатать рабочую тетрадь
            </p>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────── */}
        <section id="faq" className="scroll-mt-24 bg-cream py-20 md:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="reveal">
              <Eyebrow>Вопросы</Eyebrow>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-[44px]">
                Коротко о важном
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-graphite">
                Если остались сомнения — напишите нам. Отвечаем на вопросы о содержании, формате и том, подойдёт
                ли гайд вашей ситуации.
              </p>
              <button
                onClick={() => scrollTo("pricing")}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-[13px] font-bold transition-colors hover:border-sage hover:text-sage"
              >
                <MessageCircle className="h-4 w-4" /> Перейти к покупке
              </button>
            </div>

            <div
              className="reveal overflow-hidden rounded-[24px] border border-hairline bg-paper"
              style={{ transitionDelay: "80ms" }}
            >
              {faq.map((item, i) => {
                const open = openFaq === i;
                return (
                  <div key={item.q} className="border-b border-hairline/80 last:border-b-0">
                    <button
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left md:px-7"
                    >
                      <span className={`text-[10px] font-bold ${open ? "text-terra" : "text-muted"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-[14.5px] font-bold leading-snug">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-300 ${
                          open ? "rotate-180 text-terra" : ""
                        }`}
                      />
                    </button>
                    <div className={`acc-grid ${open ? "open" : ""}`}>
                      <div className="acc-inner">
                        <p className="px-5 pb-5 pl-[46px] text-[13.5px] leading-relaxed text-graphite md:px-7 md:pl-[62px]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      </main>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-ink pb-24 pt-14 text-cream/70 sm:pb-10">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-10 border-b border-cream/10 pb-10 md:flex-row">
            <div className="max-w-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-ink">
                  <span className="font-display text-lg">Т</span>
                </span>
                <span className="font-display text-xl text-cream">Дом без кошачьего запаха</span>
              </div>
              <p className="mt-4 text-[12.5px] leading-relaxed">
                Практические гайды о кошках, доме и спокойствии. Без мифов, наказаний и «магических» советов.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10 text-[12.5px] sm:grid-cols-3">
              <div>
                <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/40">Гайд</div>
                <div className="flex flex-col gap-2">
                  <button onClick={() => scrollTo("modules")} className="text-left hover:text-cream">
                    Содержание
                  </button>
                  <button onClick={() => scrollTo("look")} className="text-left hover:text-cream">
                    Страницы
                  </button>
                  <button onClick={() => scrollTo("pricing")} className="text-left hover:text-cream">
                    Стоимость
                  </button>
                </div>
              </div>
              <div>
                <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/40">Помощь</div>
                <div className="flex flex-col gap-2">
                  <button onClick={() => scrollTo("faq")} className="text-left hover:text-cream">
                    Вопросы
                  </button>
                  <button onClick={() => scrollTo("pricing")} className="text-left hover:text-cream">
                    Купить гайд
                  </button>
                  <a href="./guide.pdf" download className="hover:text-cream">
                    PDF-гайд
                  </a>
                  <a
                    href="https://anketa.prodamus.ru/api/questionnaire/v1/offer/get-pdf?questionnaire_uid=a542b379bd1efd06bca1e92f580e4cad"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-cream"
                  >
                    Публичная оферта
                  </a>
                </div>
              </div>
              <div>
                <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/40">Источники</div>
                <div className="flex flex-col gap-2">
                  <a
                    href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11148882/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-cream"
                  >
                    AAFP/ISFM, 2014
                  </a>
                  <a
                    href="https://catvets.com/wp-content/uploads/2025/02/FelineVMA-House-Soiling_Web.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-cream"
                  >
                    FelineVMA, 2025
                  </a>
                  <a
                    href="https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-behavior-problems-house-soiling"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-cream"
                  >
                    Cornell FHC
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-b border-cream/10 py-5 text-[11px] leading-relaxed text-cream/50">
            <div>Исаев Андрей Константинович</div>
            <div>ИНН 583517592272</div>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-6 text-[10.5px] text-cream/40 md:flex-row">
            <span>© 2026 «Дом без кошачьего запаха». Все права защищены.</span>
            <span className="max-w-2xl md:text-right">
              Материал носит информационный характер и не заменяет консультацию ветеринара. При острой задержке
              мочи — немедленно в клинику.
            </span>
          </div>
        </div>
      </footer>

      {/* ── Mobile sticky CTA ──────────────────────────────────── */}
      <div
        aria-hidden={!(scrolled && !menuOpen && lightbox === null)}
        inert={!(scrolled && !menuOpen && lightbox === null)}
        className={`fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-paper/95 p-2.5 pl-4 shadow-2xl backdrop-blur transition-transform duration-300 sm:hidden ${
          scrolled && !menuOpen && lightbox === null ? "translate-y-0" : "translate-y-24"
        }`}
      >
        <div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-muted">PDF-гайд</div>
          <div className="font-display text-lg leading-tight">590 ₽</div>
        </div>
        <button
          onClick={() => scrollTo("pricing")}
          className="rounded-full bg-terra px-5 py-3 text-[12.5px] font-bold text-paper"
        >
          Купить
        </button>
      </div>

      {/* ── Lightbox ───────────────────────────────────────────── */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-ink p-4 md:p-8"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between text-cream">
            <span className="text-[12px] uppercase tracking-[0.18em] text-cream/60">
              {gallery[lightbox].caption}
            </span>
            <button
              onClick={closeLightbox}
              aria-label="Закрыть"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 hover:bg-cream/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center overflow-hidden py-4">
            <button
              onClick={() => stepLightbox(-1)}
              aria-label="Предыдущая страница"
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-ink/70 text-cream backdrop-blur transition-colors hover:bg-ink/90 md:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <img
              src={gallery[lightbox].src}
              alt={gallery[lightbox].caption}
              className="max-h-full max-w-[92vw] rounded-md shadow-2xl md:max-w-[70vw]"
            />
            <button
              onClick={() => stepLightbox(1)}
              aria-label="Следующая страница"
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-ink/70 text-cream backdrop-blur transition-colors hover:bg-ink/90 md:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="flex items-center justify-center gap-3 text-[11px] text-cream/50">
            <span>
              {lightbox + 1} / {gallery.length}
            </span>
            <span className="hidden sm:inline">· используйте стрелки на клавиатуре</span>
          </div>
        </div>
      )}
    </div>
  );
}
