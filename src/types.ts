export type Lang = 'ru' | 'en';

/** A value given in every supported language. */
export type Localized<T = string> = Record<Lang, T>;

/** Sections of the site, in navigation order. About is the landing page. */
export type TabId = 'about' | 'portfolio' | 'articles';

/** Sections that render a page heading (Notes now starts straight with its list). */
export type PageId = 'portfolio';

export interface DescSection {
  title: Localized;
  body: Localized;
  /** Optional screenshot shown under the text. */
  image?: { src: string; caption: Localized };
}

export interface PortfolioItem {
  tag: Localized;
  name: string;
  desc: Localized;
  stack: string[];
  github: string;
  url: string;
  diagram?: (lang: Lang) => string;
  descSections?: DescSection[];
  /** Short blocks lifted from the product's user guide (shown on the project page). */
  guideSections?: DescSection[];
  deps?: string[];
  apiOnly?: boolean;
  /** Show on the About landing as selected work. */
  featured?: boolean;
  /** Static user-guide page (public/guides/<slug>), opened in a new tab. */
  guideUrl?: string;
}

/** Static SVG illustration rendered with `<object type="image/svg+xml">`. */
export interface ArticleEmbed {
  /** Relative to the site root (`base`). */
  src: string;
  title: Localized;
  height?: number;
  /** Optional button shown right under this illustration. */
  link?: { text: Localized; url: Localized };
}

export interface ArticleSection {
  heading?: Localized;
  paragraphs?: Localized<string[]>;
  list?: { text: Localized; link: { text: Localized; url: string } }[];
  /** Term/description pairs, e.g. the maturity criteria. */
  definitions?: { term: Localized; text: Localized }[];
  /** `url` is localized: an English reader may need a different document than a Russian one. */
  link?: { text: Localized; url: Localized };
  /** Illustration placed inside the article. */
  image?: { src: string; caption: Localized };
  /**
   * Clickable square tiles: the screenshot fills the tile, the title is overlaid at the bottom,
   * the whole tile opens `href` (a playable demo).
   */
  tiles?: ArticleTile[];
  /**
   * Illustration(s) shown in the section. An array renders them side by side,
   * the first one wider.
   */
  object?: ArticleEmbed | ArticleEmbed[];
  /**
   * Two-column layout: the `object` illustration on the left,
   * the heading and the rest of the section on the right.
   */
  split?: boolean;
  /** Center the heading (short uppercase title above a full-width diagram). */
  centered?: boolean;
}

export interface Article {
  slug: string;
  date: Date;
  tag: Localized;
  title: Localized;
  lead: Localized;
  sections: ArticleSection[];
}

/** Square clickable tile in an article: a screenshot plus the name, opens the demo. */
export interface ArticleTile {
  /** Relative to the site root (`base`), e.g. 'games/ZeroX.html'. */
  href: string;
  /** Screenshot, relative to the site root (`base`). */
  src: string;
  title: Localized;
  /** One line under the title — the genre or how to play. */
  caption?: Localized;
}
