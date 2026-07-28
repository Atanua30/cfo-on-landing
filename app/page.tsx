"use client";

import { useEffect, useRef, useState } from "react";

const TELEGRAM_HANDLE = "nsa_find";
const TELEGRAM_WEB = `https://t.me/${TELEGRAM_HANDLE}`;
const TELEGRAM_APP = `tg://resolve?domain=${TELEGRAM_HANDLE}`;

const cases = [
  {
    tag: "Дистрибуция",
    number: "01",
    metric: "Ноль кассовых разрывов",
    title: "Деньги перестали быть сюрпризом",
    text: "Собрали платёжный календарь, настроили недельный план-факт и ввели лимиты. Собственник видит остаток денег на 8 недель вперёд.",
    before: "Решения — по выписке из банка",
    after: "Горизонт денег — 8 недель",
  },
  {
    tag: "IT-сервис",
    number: "02",
    metric: "+18% к марже",
    title: "Нашли прибыль внутри выручки",
    text: "Разложили проекты по юнит-экономике, пересобрали ставки и загрузку команды. Убыточные направления стали видны до конца месяца.",
    before: "Выручка росла, прибыль — нет",
    after: "Каждый проект виден в цифрах",
  },
  {
    tag: "Производство",
    number: "03",
    metric: "4 дня на отчёт",
    title: "Управленческий учёт стал быстрым",
    text: "Связали продажи, закупки и производство в одной модели. Закрытие месяца сократилось, а данные перестали спорить друг с другом.",
    before: "10 дней и пять таблиц",
    after: "Один дашборд для решений",
  },
];

const services = [
  ["01", "Управленческий учёт", "P&L, баланс и движение денег без бухгалтерского тумана."],
  ["02", "Финансовая модель", "Сценарии роста, точка безубыточности и потребность в деньгах."],
  ["03", "Cash-flow контроль", "Платёжный календарь и раннее предупреждение кассовых разрывов."],
  ["04", "Партнёрство с CEO", "Цифры для решений, переговоров с банками и инвесторами."],
];

function TelegramButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const openTelegram = () => {
    const started = Date.now();
    window.location.href = TELEGRAM_APP;
    window.setTimeout(() => {
      if (Date.now() - started < 1800) window.location.href = TELEGRAM_WEB;
    }, 900);
  };

  return (
    <button
      className={`telegram-button ${className}`}
      onClick={openTelegram}
      aria-label="Написать в Telegram"
      type="button"
    >
      <span className="telegram-mark" aria-hidden="true">↗</span>
      <span>{children}</span>
    </button>
  );
}

export default function Home() {
  const [activeCase, setActiveCase] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveCase((current) => (current + 1) % cases.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!videoOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVideoOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [videoOpen]);

  useEffect(() => {
    const updateBackToTop = () => {
      setShowBackToTop(window.scrollY > window.innerHeight * 0.8);
    };

    updateBackToTop();
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    return () => window.removeEventListener("scroll", updateBackToTop);
  }, []);

  const changeCase = (direction: number) => {
    setActiveCase((current) => (current + direction + cases.length) % cases.length);
  };

  const handleCaseKeys = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") changeCase(1);
    if (event.key === "ArrowLeft") changeCase(-1);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="На главную">
          <span className="brand-dot" />
          <span>CFO<span className="brand-accent">.</span>ON</span>
        </a>
        <nav className={menuOpen ? "nav-links nav-links--open" : "nav-links"} aria-label="Навигация">
          <a href="#services" onClick={() => setMenuOpen(false)}>Что решаю</a>
          <a href="#cases" onClick={() => setMenuOpen(false)}>Кейсы</a>
          <a href="#video" onClick={() => setMenuOpen(false)}>Обо мне</a>
        </nav>
        <TelegramButton className="header-telegram">Обсудить задачу</TelegramButton>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow"><span /> Финансы под контролем. Рост — по плану.</div>
          <h1>
            Финансовый<br />
            директор <em>на вашей</em><br />
            стороне
          </h1>
          <p className="hero-lead">
            Превращаю цифры бизнеса в понятные решения: сколько зарабатываем,
            где теряем и какой следующий шаг даст рост.
          </p>
          <div className="hero-actions">
            <TelegramButton>Написать в Telegram</TelegramButton>
            <a className="text-link" href="#cases">Смотреть кейсы <span>↓</span></a>
          </div>
          <div className="hero-proof">
            <div><strong>14 дней</strong><span>на запуск системы</span></div>
            <div><strong>1 экран</strong><span>для ключевых цифр</span></div>
            <div><strong>еженедельно</strong><span>план-факт и решения</span></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <img src="./portrait.webp" alt="Финансовый директор на аутсорсе" />
            <div className="portrait-shade" />
          </div>
          <div className="availability">
            <span className="pulse" />
            <div><strong>Открыта к проектам</strong><small>2 слота на сопровождение</small></div>
          </div>
          <div className="hero-sticker">
            <span>финансы</span>
            <strong>→</strong>
            <span>решения</span>
          </div>
        </div>
        <div className="scroll-cue">листайте <span>↓</span></div>
      </section>

      <section className="trust-strip" aria-label="Ключевые направления">
        <div className="ticker">
          <span>Управленческий учёт</span><i>✦</i>
          <span>Финансовая модель</span><i>✦</i>
          <span>Cash-flow</span><i>✦</i>
          <span>Юнит-экономика</span><i>✦</i>
          <span>Стратегия роста</span><i>✦</i>
          <span>Управленческий учёт</span><i>✦</i>
          <span>Финансовая модель</span><i>✦</i>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <div>
            <span className="section-index">01 / ЧТО РЕШАЮ</span>
            <h2>Финансы, которые<br />работают <em>на бизнес</em></h2>
          </div>
          <p>
            Подключаюсь как полноценный финансовый директор — без найма в штат,
            долгой адаптации и лишней бюрократии.
          </p>
        </div>
        <div className="service-list">
          {services.map(([number, title, text]) => (
            <article className="service-row" key={number}>
              <span className="service-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="statement">
        <div className="statement-orbit orbit-one" />
        <div className="statement-orbit orbit-two" />
        <p>Моя задача — не сделать вам ещё одну таблицу.</p>
        <h2>Моя задача — дать вам<br /><em>контроль и спокойствие.</em></h2>
        <div className="statement-sign">CFO<span>.</span>ON</div>
      </section>

      <section className="cases section" id="cases">
        <div className="section-heading cases-heading">
          <div>
            <span className="section-index">02 / КЕЙСЫ</span>
            <h2>Цифры до.<br /><em>Решения после.</em></h2>
          </div>
          <div className="carousel-controls">
            <button onClick={() => changeCase(-1)} aria-label="Предыдущий кейс">←</button>
            <span>{String(activeCase + 1).padStart(2, "0")} / {String(cases.length).padStart(2, "0")}</span>
            <button onClick={() => changeCase(1)} aria-label="Следующий кейс">→</button>
          </div>
        </div>

        <div
          className="case-carousel"
          ref={carouselRef}
          tabIndex={0}
          onKeyDown={handleCaseKeys}
          aria-label="Карусель кейсов. Используйте стрелки влево и вправо."
        >
          {cases.map((item, index) => (
            <article
              className={`case-card ${index === activeCase ? "case-card--active" : ""}`}
              key={item.number}
              aria-hidden={index !== activeCase}
            >
              <div className="case-topline">
                <span className="case-tag">{item.tag}</span>
                <span className="case-number">{item.number}</span>
              </div>
              <div className="case-content">
                <div>
                  <strong className="case-metric">{item.metric}</strong>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <div className="case-comparison">
                  <div><span>БЫЛО</span><p>{item.before}</p></div>
                  <div className="comparison-arrow">→</div>
                  <div><span>СТАЛО</span><p>{item.after}</p></div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="carousel-dots" aria-label="Выбрать кейс">
          {cases.map((item, index) => (
            <button
              key={item.number}
              className={index === activeCase ? "active" : ""}
              onClick={() => setActiveCase(index)}
              aria-label={`Кейс ${index + 1}`}
              aria-current={index === activeCase}
            />
          ))}
        </div>
        <p className="cases-note">* Показаны типовые сценарии и формат результата. Конкретные цифры зависят от исходных данных бизнеса.</p>
      </section>

      <section className="video-section section" id="video">
        <div className="video-copy">
          <span className="section-index light">03 / ВИДЕОВИЗИТКА</span>
          <h2>Давайте<br /><em>знакомиться</em></h2>
          <p>
            За 60 секунд — о моём подходе, принципах работы и о том,
            почему финансовый директор должен говорить на языке собственника.
          </p>
          <button className="play-link" type="button" onClick={() => setVideoOpen(true)}>
            <span className="play-icon">▶</span>
            <span><strong>Смотреть видео</strong><small>1:04 минуты</small></span>
          </button>
        </div>
        <button className="video-poster" type="button" onClick={() => setVideoOpen(true)} aria-label="Открыть видеовизитку">
          <img src="./portrait.webp" alt="" />
          <span className="video-gradient" />
          <span className="video-play-large">▶</span>
          <span className="video-caption">«Цифры должны помогать<br />принимать решения»</span>
          <span className="video-duration">01:04</span>
        </button>
      </section>

      <section className="process section">
        <div className="section-heading">
          <div>
            <span className="section-index">04 / КАК НАЧАТЬ</span>
            <h2>От первого сообщения<br />до <em>ясной картины</em></h2>
          </div>
        </div>
        <div className="process-grid">
          <article><span>01</span><strong>Знакомимся</strong><p>20 минут в Telegram или Zoom: контекст, задачи, ожидания.</p></article>
          <article><span>02</span><strong>Диагностирую</strong><p>Смотрю цифры и нахожу три главные точки финансового риска.</p></article>
          <article><span>03</span><strong>Собираю систему</strong><p>Настраиваю отчётность, ритм и правила принятия решений.</p></article>
        </div>
      </section>

      <section className="final-cta" id="contact">
        <div className="cta-noise" />
        <div className="final-cta-inner">
          <span className="section-index light">ГОТОВЫ УВИДЕТЬ БИЗНЕС В ЦИФРАХ?</span>
          <h2>Начнём с короткого<br /><em>разговора.</em></h2>
          <p>Напишите, что сейчас больше всего беспокоит в финансах. Отвечу лично и предложу первый шаг.</p>
          <TelegramButton>Написать в Telegram</TelegramButton>
          <small>Обычно отвечаю в течение рабочего дня</small>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-dot" />
          <span>CFO<span className="brand-accent">.</span>ON</span>
        </a>
        <p>Финансовый директор на аутсорсе</p>
        <a href={TELEGRAM_WEB} target="_blank" rel="noreferrer">@{TELEGRAM_HANDLE}</a>
        <span>© {new Date().getFullYear()}</span>
      </footer>

      {showBackToTop && (
        <button
          className="back-to-top"
          type="button"
          aria-label="Вернуться в начало страницы"
          onClick={() => {
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
          }}
        >
          <span className="back-to-top-dot" aria-hidden="true" />
          <span>Начало</span>
        </button>
      )}

      {videoOpen && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label="Видеовизитка" onClick={() => setVideoOpen(false)}>
          <div className="video-modal-card" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setVideoOpen(false)} aria-label="Закрыть">×</button>
            <div className="video-placeholder">
              <img src="./portrait.webp" alt="Финансовый директор" />
              <div>
                <span className="video-ready-badge">ВИДЕОВИЗИТКА</span>
                <h3>Добавьте своё видео — блок уже готов</h3>
                <p>Можно подключить YouTube, VK Видео, Rutube или локальный MP4. Пока посетитель может сразу перейти к разговору.</p>
                <TelegramButton>Обсудить задачу</TelegramButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
