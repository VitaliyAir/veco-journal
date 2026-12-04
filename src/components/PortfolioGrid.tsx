import { useState } from 'react';
import { useLang } from '../i18n/LangContext';
import { portfolio } from '../data/portfolio';
import { site } from '../data/site';
import type { PortfolioItem } from '../types';
import PageHeader from './PageHeader';

const TgIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
    fill="currentColor" aria-hidden="true" focusable="false" style={{ flexShrink: 0 }}>
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-2.05 9.657c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.48 14.697l-2.95-.924c-.642-.2-.655-.642.136-.953l11.527-4.447c.537-.194 1.006.131.37.875z"/>
  </svg>
);

/** Короткий анонс для плитки: полный текст — на странице проекта. */
function short(text: string, max = 120) {
  const flat = text.replace(/\s*\n\s*/g, ' ').trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max);
  const at = cut.lastIndexOf(' ');
  return `${(at > 60 ? cut.slice(0, at) : cut).trimEnd()}…`;
}

function ProjectPage({ item, onBack }: { item: PortfolioItem; onBack: () => void }) {
  const { lang, t } = useLang();

  return (
    <div className="project-page">
      <button className="article-back" onClick={onBack}>
        ← {t('all_projects')}
      </button>

      <div className="project-head">
        <span className="tile-tag">{item.tag[lang]}</span>
        <h2 className="project-title">{item.name}</h2>
        <p className="project-lead">{item.desc[lang]}</p>
      </div>

      <div className="project-actions">
        <a className="about-btn about-btn--primary" href={site.contact.url} target="_blank" rel="noopener noreferrer">
          <TgIcon /> {t('write_author')}
        </a>
        {item.url && (
          <a className="about-btn about-btn--ghost" href={item.url} target="_blank" rel="noopener noreferrer">
            {t('website_label')}
          </a>
        )}
        <a className="about-btn about-btn--ghost" href={item.github} target="_blank" rel="noopener noreferrer">
          {t('github_label')}
        </a>
        {item.guideUrl && (
          <a className="about-btn about-btn--ghost" href={item.guideUrl} target="_blank" rel="noopener noreferrer">
            {t('guide_button')}
          </a>
        )}
      </div>

      {item.apiOnly && <p className="project-note">{t('api_only')}</p>}
      {!item.url && !item.apiOnly && <p className="project-note">{t('not_hosted')}</p>}

      {item.diagram && (
        <div className="project-diagram" dangerouslySetInnerHTML={{ __html: item.diagram(lang) }} />
      )}

      {item.guideSections?.length && (
        <section className="project-guide">
          <h3 className="project-section-title">{t('guide_label')}</h3>
          {item.guideSections.map(s => (
            <div className="project-guide-block" key={s.title.en}>
              <h4>{s.title[lang]}</h4>
              <p>{s.body[lang]}</p>
              {s.image && (
                <figure className="project-shot">
                  <img src={s.image.src} alt={s.image.caption[lang]} loading="lazy" />
                  <figcaption>{s.image.caption[lang]}</figcaption>
                </figure>
              )}
            </div>
          ))}
        </section>
      )}

      {item.descSections?.length ? (
        <section className="project-story">
          {item.descSections.map(s => (
            <div className="project-story-block" key={s.title.en}>
              <h3>{s.title[lang]}</h3>
              {s.body[lang].split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
            </div>
          ))}
        </section>
      ) : null}

      <div className="project-facts">
        <div className="project-fact">
          <span className="fact-label">{t('stack_label')}</span>
          <span className="chips">
            {item.stack.map(s => <span className="chip" key={s}>{s}</span>)}
          </span>
        </div>
        {item.deps?.length ? (
          <div className="project-fact">
            <span className="fact-label">{t('depends_on')}:</span>
            <span className="chips">
              {item.deps.map(d => <span className="chip chip--soft" key={d}>{d}</span>)}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function PortfolioGrid() {
  const { lang, t } = useLang();
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  if (selected) return <ProjectPage item={selected} onBack={() => setSelected(null)} />;

  return (
    <>
      <PageHeader page="portfolio" />
      <div className="portfolio-grid">
        {portfolio.map(p => (
          <article className="tile" key={p.name}>
            <span className="tile-tag">{p.tag[lang]}</span>
            <h3 className="tile-name">{p.name}</h3>
            {p.diagram && (
              <div className="tile-diagram" dangerouslySetInnerHTML={{ __html: p.diagram(lang) }} />
            )}
            <p className="tile-desc">{short(p.desc[lang])}</p>
            <div className="tile-stack">
              {p.stack.slice(0, 4).map(s => <span className="badge" key={s}>{s}</span>)}
              {p.stack.length > 4 && <span className="badge badge--more">+{p.stack.length - 4}</span>}
            </div>
            <div className="tile-footer">
              <button className="tile-more" onClick={() => setSelected(p)}>
                {t('details_label')} →
              </button>
              {p.url
                ? <a className="tile-link" href={p.url} target="_blank" rel="noopener">{t('website_label')}</a>
                : <span className="tile-not-hosted">{p.apiOnly ? t('api_only') : t('not_hosted')}</span>}
              <a className="tile-link" href={p.github} target="_blank" rel="noopener">{t('github_label')}</a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
