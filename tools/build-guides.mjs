#!/usr/bin/env node
/**
 * Собирает страницы пользовательских гайдов для портфолио.
 *
 * Источник — markdown-гайды из репозиториев продуктов; результат — самодостаточные
 * HTML-страницы с картинками в public/guides/<slug>/. Скрипт запускается вручную
 * (его нет в `npm run build`: на CI исходных папок продуктов не существует).
 *
 *   node tools/build-guides.mjs
 *
 * Повторный запуск полностью перезаписывает public/guides/<slug>/.
 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, rmSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const OUT_ROOT = join(ROOT, 'public', 'guides');

const GUIDES = [
  {
    slug: 'vgplanner',
    title: 'VGoalsPlanner',
    subtitle: 'Руководство пользователя',
    source: 'D:/Family/Developer/VGoalsPlanner/docs/userguide/UserGuide.md',
  },
  {
    slug: 'vlinks',
    title: 'VLinks',
    subtitle: 'Руководство пользователя',
    source: 'D:/Family/Developer/VLinks/docs/userguide/UserGuide.md',
  },
];

const SITE_URL = '../..';

// ── markdown → html ───────────────────────────────────────────────────────────

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function inline(text) {
  let out = escapeHtml(text);
  // `code`
  out = out.replace(/`([^`]+)`/g, (_, code) => `<code>${code}</code>`);
  // **bold**
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // *em* / _em_
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  out = out.replace(/(^|[\s(])_([^_\n]+)_/g, '$1<em>$2</em>');
  // [text](url)
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
  return out;
}

/** Строки GFM-таблицы → html. */
function renderTable(rows) {
  const cells = (row) => row.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const head = cells(rows[0]);
  const body = rows.slice(2).map(cells);
  const th = head.map((c) => `<th>${inline(c)}</th>`).join('');
  const trs = body
    .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
    .join('\n');
  return `<div class="table-wrap"><table>\n<thead><tr>${th}</tr></thead>\n<tbody>\n${trs}\n</tbody>\n</table></div>`;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  const isTableStart = (n) => /^\|/.test(lines[n] ?? '') && /^\|\s*-/.test(lines[n + 1] ?? '');

  while (i < lines.length) {
    const line = lines[i];

    // пустая строка
    if (line.trim() === '') {
      i += 1;
      continue;
    }

    // блок кода
    if (/^```/.test(line)) {
      const buf = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i])) {
        buf.push(lines[i]);
        i += 1;
      }
      i += 1;
      out.push(`<pre><code>${escapeHtml(buf.join('\n'))}</code></pre>`);
      continue;
    }

    // сырой HTML-блок (например, таблица-разворот с картинкой)
    if (/^<([a-z]+)/i.test(line)) {
      const tag = line.match(/^<([a-z]+)/i)[1].toLowerCase();
      const buf = [];
      // собираем до закрывающего тега того же элемента (таблицы в гайдах закрываются на своей строке)
      while (i < lines.length) {
        buf.push(lines[i]);
        if (new RegExp(`</${tag}>`, 'i').test(lines[i])) {
          i += 1;
          break;
        }
        i += 1;
      }
      out.push(buf.join('\n').replace(/<img /g, '<img loading="lazy" '));
      continue;
    }

    // заголовки
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const id = heading[2]
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, '-')
        .replace(/^-|-$/g, '');
      out.push(`<h${level} id="${id}">${inline(heading[2])}</h${level}>`);
      i += 1;
      continue;
    }

    // горизонтальная линия
    if (/^---+$/.test(line.trim())) {
      out.push('<hr>');
      i += 1;
      continue;
    }

    // таблица
    if (isTableStart(i)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) {
        rows.push(lines[i]);
        i += 1;
      }
      out.push(renderTable(rows));
      continue;
    }

    // цитата
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      out.push(`<blockquote><p>${inline(buf.join(' '))}</p></blockquote>`);
      continue;
    }

    // картинка отдельной строкой
    const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/);
    if (image) {
      out.push(
        `<figure><img src="${image[2]}" alt="${escapeHtml(image[1])}" loading="lazy">` +
          (image[1] ? `<figcaption>${inline(image[1])}</figcaption>` : '') +
          '</figure>',
      );
      i += 1;
      continue;
    }

    // списки
    if (/^[-*]\s+/.test(line)) {
      const buf = [];
      while (i < lines.length && (/^[-*]\s+/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
        buf.push(lines[i]);
        i += 1;
      }
      const items = buf
        .join('\n')
        .split(/\n(?=[-*]\s)/)
        .map((chunk) => chunk.replace(/^[-*]\s+/, '').replace(/\n\s+/g, ' ').trim());
      out.push(`<ul>\n${items.map((t) => `<li>${inline(t)}</li>`).join('\n')}\n</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const buf = [];
      while (i < lines.length && (/^\d+\.\s+/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
        buf.push(lines[i]);
        i += 1;
      }
      const items = buf
        .join('\n')
        .split(/\n(?=\d+\.\s)/)
        .map((chunk) => chunk.replace(/^\d+\.\s+/, '').replace(/\n\s+/g, ' ').trim());
      out.push(`<ol>\n${items.map((t) => `<li>${inline(t)}</li>`).join('\n')}\n</ol>`);
      continue;
    }

    // абзац
    const buf = [];
    while (i < lines.length && lines[i].trim() !== '' && !/^(#{1,6}\s|```|<|\||>|\d+\.\s|[-*]\s|---)/.test(lines[i])) {
      buf.push(lines[i]);
      i += 1;
    }
    if (buf.length > 0) {
      out.push(`<p>${inline(buf.join(' '))}</p>`);
    } else {
      // страховка от зацикливания
      out.push(`<p>${inline(lines[i])}</p>`);
      i += 1;
    }
  }

  return out.join('\n');
}

// ── страница ─────────────────────────────────────────────────────────────────

function page({ title, subtitle, html, base }) {
  return `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} — ${subtitle}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600;700&display=swap">
<style>
  :root{
    --bg:#F5F4F1; --surface:#FFFFFF; --fg:#1C1B19; --muted:#5E5B53;
    --border:#DDD9D0; --accent:#2D5A3D; --soft:#EBF2ED;
    --font-d:'Playfair Display',Georgia,serif; --font-u:Inter,system-ui,sans-serif;
  }
  @media (prefers-color-scheme: dark) {
    :root{ --bg:#131311; --surface:#1D1C1A; --fg:#E8E5DF; --muted:#928F86;
           --border:#2C2B27; --accent:#4A9060; --soft:#182A1E; }
  }
  *{ box-sizing:border-box }
  body{ margin:0; background:var(--bg); color:var(--fg); font-family:var(--font-u);
        font-size:16px; line-height:1.68; -webkit-font-smoothing:antialiased }
  .topbar{ position:sticky; top:0; z-index:5; display:flex; align-items:center; gap:18px;
           padding:14px max(24px, env(safe-area-inset-left)); background:var(--bg);
           border-bottom:1px solid var(--border) }
  .topbar a{ color:var(--accent); text-decoration:none; font-size:.9rem; font-weight:600 }
  .topbar a:hover{ text-decoration:underline }
  .topbar .sep{ color:var(--border) }
  .topbar .hero{ color:var(--muted); font-size:.9rem }
  main{ max-width:860px; margin:0 auto; padding:40px 24px 80px }
  h1{ font-family:var(--font-d); font-size:clamp(1.8rem,4vw,2.4rem); line-height:1.15;
      margin:0 0 28px; letter-spacing:-.01em }
  h2{ font-family:var(--font-d); font-size:clamp(1.25rem,2.4vw,1.55rem); line-height:1.25;
      margin:34px 0 12px }
  h3{ font-size:1.05rem; margin:26px 0 10px }
  p{ margin:0 0 14px }
  ul,ol{ margin:0 0 16px; padding-left:1.3em }
  li{ margin-bottom:6px }
  a{ color:var(--accent) }
  hr{ border:none; border-top:1px solid var(--border); margin:30px 0 6px }
  code{ background:var(--soft); padding:1px 5px; border-radius:4px; font-size:.9em }
  pre{ background:var(--surface); border:1px solid var(--border); border-radius:10px;
       padding:16px 18px; overflow:auto; margin:0 0 18px }
  pre code{ background:none; padding:0; font-size:.86rem; line-height:1.55 }
  blockquote{ margin:0 0 18px; padding:10px 16px; border-left:3px solid var(--accent);
              background:var(--soft); border-radius:0 8px 8px 0 }
  blockquote p{ margin:0 }
  figure{ margin:18px 0 22px }
  figure img{ display:block; width:100%; height:auto; border:1px solid var(--border);
              border-radius:10px; background:var(--surface) }
  figcaption{ margin-top:8px; font-size:.82rem; color:var(--muted); line-height:1.5 }
  img{ max-width:100%; height:auto }
  table{ border-collapse:collapse; width:100%; font-size:.9rem }
  .table-wrap{ overflow-x:auto; margin:0 0 20px }
  th,td{ border:1px solid var(--border); padding:8px 10px; text-align:left; vertical-align:top }
  th{ background:var(--soft); font-weight:600 }
  /* таблицы-развороты из гайдов: картинка слева, список справа */
  table td img{ margin:0 }
  @media (max-width:720px){
    /* Таблицы данных на телефоне превращаются в карточки: три колонки не влезают. */
    table, thead, tbody, tr, th, td{ display:block; width:auto !important }
    thead{ display:none }
    tr{ border:1px solid var(--border); border-radius:10px; padding:10px 12px; margin-bottom:12px }
    td{ border:none; padding:2px 0 }
    td:first-child{ font-weight:600 }
    tr td:empty{ display:none }
    .table-wrap{ overflow:visible }
    /* ASCII-схемы в гайдах не влезают по ширине — переносим строки вместо обрезки */
    pre{ white-space:pre-wrap; word-break:break-word }
  }
  footer{ max-width:860px; margin:0 auto; padding:0 24px 60px; color:var(--muted); font-size:.82rem }
</style>
</head>
<body>
<div class="topbar">
  <a href="${base}/">VEco·Journal</a>
  <span class="sep">/</span>
  <span class="hero">${title} — ${subtitle}</span>
</div>
<main>
${html}
</main>
<footer>Документ из репозитория продукта ${title}. Снят на демо-стенде; данные тестовые.</footer>
</body>
</html>
`;
}

// ── сборка ───────────────────────────────────────────────────────────────────

let total = 0;
for (const guide of GUIDES) {
  if (!existsSync(guide.source)) {
    console.log(`! ${guide.slug}: нет файла ${guide.source} — пропуск`);
    continue;
  }
  const srcDir = dirname(guide.source);
  const outDir = join(OUT_ROOT, guide.slug);
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(join(outDir, 'images'), { recursive: true });

  const md = readFileSync(guide.source, 'utf8');
  const html = markdownToHtml(md);

  // копируем только те картинки, на которые есть ссылки
  const refs = [...new Set([...html.matchAll(/(?:src|href)="((?:\.\/)?images\/[^"]+)"/g)].map((m) => m[1]))];
  let copied = 0;
  let bytes = 0;
  for (const ref of refs) {
    const rel = ref.replace(/^\.\//, '');
    const from = join(srcDir, rel);
    if (!existsSync(from)) {
      console.log(`  ! ${guide.slug}: нет картинки ${rel}`);
      continue;
    }
    copyFileSync(from, join(outDir, rel));
    copied += 1;
    bytes += statSync(from).size;
  }

  writeFileSync(join(outDir, 'index.html'), page({
    title: guide.title,
    subtitle: guide.subtitle,
    html,
    base: SITE_URL,
  }), 'utf8');

  const sizeMb = (bytes / 1024 / 1024).toFixed(2);
  console.log(`${guide.slug}: ${refs.length} ссылок на картинки, скопировано ${copied}, ${sizeMb} МБ`);
  total += copied;
}
console.log(`готово: ${total} картинок в ${OUT_ROOT}`);
