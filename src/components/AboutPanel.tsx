import { useLang } from '../i18n/LangContext';
import {
  canDo, diary, diaryLead, diaryNote, headline, headlineSub, languages, now,
  openToOffers, positioning, stack,
} from '../data/about';
import { portfolio } from '../data/portfolio';
import { articles } from '../data/articles';
import type { Lang, TabId } from '../types';

function TelegramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M21.94 4.6 18.9 19.2c-.23 1.02-.84 1.27-1.7.79l-4.7-3.46-2.27 2.18c-.25.25-.46.46-.94.46l.34-4.8 8.72-7.88c.38-.34-.08-.53-.59-.19L6.98 13.1 2.3 11.64c-1.02-.32-1.04-1.02.21-1.51L20.6 3.1c.85-.31 1.59.2 1.34 1.5Z" />
    </svg>
  );
}

function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

interface AboutPanelProps {
  /** Switch to another section of the site. */
  onNavigate: (tab: TabId) => void;
}

export default function AboutPanel({ onNavigate }: AboutPanelProps) {
  const { lang, t } = useLang();
  const featured = portfolio.filter(p => p.featured);
  const latest = [...articles]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 3);
  const resume = openToOffers.profiles[0];

  return (
    <div className="about-page">
      <header className="about-hero">
        <h1 className="about-title">
          <span className="about-title-lead">{headline[lang]}</span>
          <span className="about-title-sub">{headlineSub[lang]}</span>
        </h1>
        <p className="about-lead">{positioning[lang]}</p>
        <div className="about-actions">
          <a
            className="about-btn about-btn--primary"
            href={openToOffers.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <TelegramIcon />
            {openToOffers.contactLabel[lang]}
          </a>
          {resume && (
            <a
              className="about-btn about-btn--ghost"
              href={resume.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {resume.label[lang]}
            </a>
          )}
          <button className="about-btn about-btn--link" onClick={() => onNavigate('portfolio')}>
            {t('about_see_work')} →
          </button>
        </div>
      </header>

      <section className="about-section">
        <h2 className="about-section-title">{t('about_what')}</h2>
        <div className="can-grid">
          {canDo.map(item => (
            <article className="can-card" key={item.title.en}>
              <h3>{item.title[lang]}</h3>
              <p>{item.body[lang]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2 className="about-section-title">{t('about_stack')}</h2>
        <div className="chips">
          {stack.map(tech => <span className="chip" key={tech}>{tech}</span>)}
        </div>
        <p className="about-note">{t('about_languages')}: {languages[lang]}</p>
      </section>

      <section className="about-section">
        <h2 className="about-section-title">{t('about_now')}</h2>
        <div className="now-line">
          <p>{now[lang]}</p>
        </div>
      </section>

      <section className="about-section">
        <h2 className="about-section-title">{t('about_diary')}</h2>
        <p className="diary-lead">{diaryLead[lang]}</p>
        <ol className="diary">
          {diary.map((step, i) => (
            <li key={step.title.en} className={i === diary.length - 1 ? 'is-now' : undefined}>
              <div className="diary-body">
                <h3>{step.title[lang]}</h3>
                {step.body[lang].split('\n\n').map((para, j) => <p key={j}>{para}</p>)}
              </div>
            </li>
          ))}
        </ol>
        <p className="diary-note">{diaryNote[lang]}</p>
      </section>

      {featured.length > 0 && (
        <section className="about-section">
          <h2 className="about-section-title">{t('about_featured')}</h2>
          <div className="featured-grid">
            {featured.map(p => (
              <button
                type="button"
                className="featured-card"
                key={p.name}
                onClick={() => onNavigate('portfolio')}
              >
                <span className="featured-tag">{p.tag[lang]}</span>
                <span className="featured-name">{p.name}</span>
                <span className="featured-desc">{p.desc[lang]}</span>
                <span className="featured-more">{t('about_see_work')} →</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {latest.length > 0 && (
        <section className="about-section">
          <h2 className="about-section-title">{t('about_latest')}</h2>
          <div className="latest-list">
            {latest.map(a => (
              <button
                type="button"
                className="latest-item"
                key={a.slug}
                onClick={() => onNavigate('articles')}
              >
                <span className="latest-date">{formatDate(a.date, lang)}</span>
                <span className="latest-title">{a.title[lang]}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="about-btn about-btn--link latest-more"
            onClick={() => onNavigate('articles')}
          >
            {t('about_all_notes')} →
          </button>
        </section>
      )}

      <section className="about-open">
        <h3>{openToOffers.title[lang]}</h3>
        <ul>
          {openToOffers.cases.map((text, i) => <li key={i}>{text[lang]}</li>)}
        </ul>
        <div className="contact-actions">
          <a
            className="tg-link"
            href={openToOffers.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <TelegramIcon />
            <span>{openToOffers.contactLabel[lang]}: {openToOffers.telegram.handle}</span>
          </a>
          {openToOffers.profiles.map((profile) => (
            <a
              key={profile.url}
              className="profile-link"
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.label[lang]}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
