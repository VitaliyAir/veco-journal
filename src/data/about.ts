import type { Localized } from '../types';

/** Заголовок лендинга: кто и с каким опытом.
 *  Неразрывные дефисы в составных словах и неразрывные пробелы после предлогов,
 *  иначе браузер рвёт «фулстек-проектами» и вешает предлог в конец строки. */
export const headlineSub: Localized = {
  ru: '17+ лет в\u00a0бэкенд‑разработке, с\u00a0фулстек‑проектами и\u00a0DevOps‑практиками',
  en: '17+ years in backend development, with full-stack projects and DevOps practice',
};

/** Что из этого следует для заказчика — 1–2 строки под заголовком. */
export const positioning: Localized = {
  ru: 'В последнее время усиливаю этот стек AI‑Driven Engineering — и\u00a0в\u00a0связке этого достаточно, чтобы закрывать задачи, которые обычно стоят перед\u00a0небольшой IT‑командой.',
  en: 'Lately I have been strengthening this stack with AI-Driven Engineering — together that is enough to cover the work a small IT team usually faces.',
};

/** Дневник инструментария: как менялся подход от чата до команды агентов. */
export const diaryLead: Localized = {
  ru: 'Портфолио — это дневник того, как зрел мой AI-инструментарий.',
  en: 'The portfolio is a diary of how my AI tooling matured.',
};

export const diary: { title: Localized; body: Localized }[] = [
  {
    title: { ru: 'Вайбкодинг в публичном LLM-чате', en: 'Vibe-coding in a public LLM chat' },
    body: {
      ru: 'Уже этого хватило для первых продуктов: визуализации научных моделей в астрономии и детских игр на чистых HTML и JS с Browser Tools и localStorage.',
      en: 'That alone was enough for the first products: scientific model visualisations in astronomy and kids\' games in plain HTML and JS with Browser Tools and localStorage.',
    },
  },
  {
    title: { ru: 'Skills в Claude', en: 'Skills in Claude' },
    body: {
      ru: 'Добавляю роли-скиллы — и скорость растёт: продукт на PostgreSQL, .NET API и React/Angular собирается за 2–3 дня. Здесь же проявился главный минус подхода: код генерируется быстрее, чем успевает ревьювиться, и контроль над качеством начинает ускользать.',
      en: 'Adding skill-roles speeds things up: a product on PostgreSQL, .NET API and React/Angular comes together in 2–3 days. That is also where the main weakness showed: code is generated faster than it can be reviewed, and quality control starts to slip.',
    },
  },
  {
    title: { ru: 'DeepSeek Harness — управляемая команда агентов', en: 'DeepSeek Harness — a directed team of agents' },
    body: {
      ru: 'После блокировки аккаунта в Claude пересел на DeepSeek — и не жалею: в создании ролей он Claude не уступает. Теперь это не один ассистент, а команда: TeamLead-оркестратор собирает статус-срезы, BA формирует роадмап и аналитику, Architect нарезает её на спринты, несколько линейных исполнителей пишут код.\n\nСтатус-отчёты держат руку на пульсе — контроль над качеством возвращается туда, где код пишется вовремя.',
      en: 'After my Claude account was blocked I moved to DeepSeek — no regrets: at building roles it does not give Claude an inch. It is no longer one assistant but a team: a TeamLead orchestrator collects status snapshots, a BA shapes the roadmap and analytics, an Architect cuts it into sprints, several line developers write code.\n\nStatus reports keep a finger on the pulse — quality control comes back to where code is written on time.',
    },
  },
];

/** Закрывающая строка дневника: почему нет открытой регистрации. */
export const diaryNote: Localized = {
  ru: 'Продукты закрывали мои личные задачи, поэтому пока без открытой регистрации — покажу на демо, по заявке.',
  en: 'These products solved my own problems, so for now there is no open signup — I will show everything in a demo on request.',
};

/** Три вещи, за которыми приходят: заменяют абзац «Специализация». */
export const canDo: { title: Localized; body: Localized }[] = [
  {
    title: { ru: 'Архитектура с нуля', en: 'Architecture from scratch' },
    body: {
      ru: 'Модель данных, API, границы сервисов. Начинаю с вопроса «что здесь должно происходить», а не с выбора фреймворка.',
      en: 'Data model, API, service boundaries. I start from "what should happen here", not from picking a framework.',
    },
  },
  {
    title: { ru: 'Enterprise B2B', en: 'Enterprise B2B' },
    body: {
      ru: 'Требования собираю у бизнес-заказчиков и сам перевожу их в модель и API. Работал и в распределённых командах, и один за весь бэкенд.',
      en: 'I gather requirements from business stakeholders and turn them into a model and an API. Worked in distributed teams and alone owning the whole backend.',
    },
  },
  {
    title: { ru: 'Легаси → поддерживаемый код', en: 'Legacy → maintainable code' },
    body: {
      ru: 'Переписываю по частям, не останавливая продукт: сначала тесты вокруг узкого места, потом замена.',
      en: 'I rewrite piece by piece without stopping the product: tests around the hot spot first, then replacement.',
    },
  },
];

/** Стек — чипами: абзац через запятую не читается. */
export const stack: string[] = [
  'C#', '.NET 8/9', 'ASP.NET Core', 'PostgreSQL', 'MS SQL', 'EF Core',
  'React', 'Angular', 'Docker', 'Keycloak', 'RabbitMQ', 'SignalR', 'MediatR (CQRS)',
];

export const languages: Localized = {
  ru: 'Английский — B2, французский — A2',
  en: 'English — B2, French — A2',
};

/** Строка «Сейчас» — чем занят в последнее время. */
export const now: Localized = {
  ru: 'Изучаю запуск LLM-моделей на десктопе и методы усиления RAG. Отдельное внимание — изоляции и безопасности данных: как надёжно хранить и контролировать доступ к контексту в локальных и гибридных сценариях.',
  en: 'I am studying how to run LLM models on a desktop and ways to strengthen RAG. Separate attention — data isolation and security: how to store context reliably and control access to it in local and hybrid scenarios.',
};

/** Closing block: the author is currently open to work, with a direct contact. */
export const openToOffers: {
  title: Localized;
  cases: Localized[];
  contactLabel: Localized;
  telegram: { handle: string; url: string };
  profiles: { label: Localized; url: string }[];
} = {
  title: { ru: 'Открыт к предложениям', en: 'Open to offers' },
  cases: [
    {
      ru: 'Есть бизнес и нужна консультация или приложение под ваши требования — помогу с оценкой, архитектурой и разработкой.',
      en: 'You have a business and need advice, or an application built to your requirements — I can help with scoping, architecture and delivery.',
    },
    {
      ru: 'Вы ищете Senior-специалиста в IT-компанию на проект с .NET-стеком — сейчас открыт для вакансий. Напишите в Telegram, профили также есть на HH.ru и Хабр Карьере.',
      en: 'You are hiring a senior specialist for a .NET project — I am currently open to offers. Message me on Telegram; my profiles are also on HH.ru and Habr Career.',
    },
  ],
  contactLabel: { ru: 'Написать в Telegram', en: 'Message me on Telegram' },
  telegram: { handle: '@awitalii', url: 'https://t.me/awitalii' },
  profiles: [
    {
      label: { ru: 'Резюме на HH.ru', en: 'Resume on HH.ru' },
      url: 'https://spb.hh.ru/resume/9953303bff0110c8690039ed1f4138566f4c54',
    },
  ],
};
