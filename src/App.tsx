import { useEffect, useState } from 'react';
import Header from './components/Header';
import TabNav from './components/TabNav';
import Sidebar from './components/Sidebar';
import ArticlesPanel from './components/ArticlesPanel';
import PortfolioGrid from './components/PortfolioGrid';
import AboutPanel from './components/AboutPanel';
import { portfolio } from './data/portfolio';
import { articles } from './data/articles';
import { useLang } from './i18n/LangContext';
import type { SidebarLink, TabId } from './types';
import { trackVisit } from './visitCounter';

/** Navigation order: about (landing) → portfolio → articles. */
const TABS: TabId[] = ['about', 'portfolio', 'articles'];

const portfolioLinks: SidebarLink[] = portfolio.map(p => ({ name: p.name, url: p.github }));

const SITE_NAME = 'VEco Journal';

export default function App() {
  const { lang, t } = useLang();
  const [tab, setTab] = useState<TabId>(() =>
    articles.some(a => `#${a.slug}` === window.location.hash) ? 'articles' : 'about');

  // Счётчик посещений: один запрос за загрузку страницы (внутри защищено от повторов).
  useEffect(() => {
    trackVisit();
  }, []);

  // Заголовок вкладки следует за разделом — иначе все страницы зовутся одинаково.
  useEffect(() => {
    document.title = `${SITE_NAME} — ${t(`tab_${tab}`)}`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, lang]);

  const changeTab = (t2: TabId) => {
    if (t2 !== 'articles' && window.location.hash)
      history.replaceState(null, '', window.location.pathname + window.location.search);
    setTab(t2);
  };

  return (
    <>
      <Header />
      <TabNav tabs={TABS} active={tab} onChange={changeTab} />
      <div className="tab-panel active" id={`panel-${tab}`} role="tabpanel">
        {tab === 'portfolio' && <Sidebar links={portfolioLinks} />}
        <main className="content">
          {tab === 'about'     && <AboutPanel onNavigate={changeTab} />}
          {tab === 'portfolio' && <PortfolioGrid />}
          {tab === 'articles'  && <ArticlesPanel />}
        </main>
      </div>
    </>
  );
}
