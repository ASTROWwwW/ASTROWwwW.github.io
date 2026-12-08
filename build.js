/* Génère les pages statiques du portfolio à partir de content/site.js.
 *
 *   node build.js
 *
 * Les fichiers .html à la racine sont produits par ce script : les modifier à
 * la main fonctionne, mais la prochaine génération les écrasera. Le contenu se
 * modifie dans content/site.js. */
'use strict';

const fs = require('fs');
const path = require('path');
const { site, facts, skills, values, projects, openSource, about, contact } = require('./content/site.js');

const ROOT = __dirname;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* Dimensions réelles des JPEG, pour réserver la place et éviter les sauts de mise en page. */
const sizeCache = {};
function imgSize(rel) {
  if (sizeCache[rel]) return sizeCache[rel];
  let out = null;
  try {
    const buf = fs.readFileSync(path.join(ROOT, rel));
    for (let i = 2; i < buf.length - 9;) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        out = { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
        break;
      }
      i += 2 + len;
    }
  } catch (e) { /* image absente : on sort sans dimensions */ }
  sizeCache[rel] = out;
  return out;
}

const HALF = '(max-width: 860px) 100vw, 530px';
const FULL = '(max-width: 1140px) 100vw, 1060px';

function img(src, alt, cls, { eager, sizes = HALF } = {}) {
  const s = imgSize(src);
  if (!s) throw new Error(`Image introuvable ou illisible : ${src}`);
  const base = src.replace(/\.jpg$/, '');
  const variants = (s.w > 720 ? [[`${base}-720.webp`, 720]] : []).concat([[`${base}.webp`, s.w]]);
  for (const [file] of variants) {
    if (!fs.existsSync(path.join(ROOT, file))) throw new Error(`Variante WebP absente : ${file}`);
  }
  const srcset = variants.map(([file, w]) => `${esc(file)} ${w}w`).join(', ');
  const load = eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"';
  return `<img class="${cls}" src="${esc(base)}.webp" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt)}" width="${s.w}" height="${s.h}"${load}>`;
}

const NAV = [
  { href: 'index.html', label: 'Accueil' },
  { href: 'projets.html', label: 'Travaux' },
  { href: 'a-propos.html', label: 'À propos' },
  { href: 'contact.html', label: 'Contact' },
];

const SPRITE = `<svg class="sprite" aria-hidden="true" focusable="false">
  <symbol id="i-dc" viewBox="0 0 71 55" fill="currentColor"><path d="M60.1 4.9A58.5 58.5 0 0 0 45.65.42a.22.22 0 0 0-.23.1 40.8 40.8 0 0 0-1.8 3.7 54 54 0 0 0-16.24 0 37.4 37.4 0 0 0-1.82-3.7.23.23 0 0 0-.24-.1A58.3 58.3 0 0 0 10.88 4.9a.2.2 0 0 0-.1.08C1.58 18.73-.94 32.14.29 45.39c0 .07.04.13.09.17a58.8 58.8 0 0 0 17.73 8.96c.09.03.19 0 .24-.08a42 42 0 0 0 3.63-5.9.22.22 0 0 0-.12-.31 38.7 38.7 0 0 1-5.54-2.64.23.23 0 0 1-.02-.38q.56-.42 1.1-.86a.22.22 0 0 1 .23-.03 41.9 41.9 0 0 0 35.69 0 .22.22 0 0 1 .23.03q.53.44 1.1.86a.23.23 0 0 1-.02.38 36.3 36.3 0 0 1-5.54 2.63.22.22 0 0 0-.12.32 47 47 0 0 0 3.62 5.9c.06.08.16.11.25.08a58.6 58.6 0 0 0 17.75-8.96.22.22 0 0 0 .09-.17c1.48-15.32-2.48-28.62-10.5-40.41a.18.18 0 0 0-.09-.09M23.73 37.33c-3.5 0-6.38-3.21-6.38-7.16s2.83-7.15 6.38-7.15c3.58 0 6.43 3.24 6.38 7.15 0 3.95-2.83 7.16-6.38 7.16m23.59 0c-3.5 0-6.38-3.21-6.38-7.16s2.83-7.15 6.38-7.15c3.58 0 6.43 3.24 6.38 7.15 0 3.95-2.8 7.16-6.38 7.16"/></symbol>
  <symbol id="i-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-ext" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></symbol>
  <symbol id="i-gh" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5"/></symbol>
</svg>`;

function header(active) {
  const links = (cls) => NAV.map((n) =>
    `<a href="${n.href}"${n.href === active ? ' class="is-active" aria-current="page"' : ''}>${n.label}</a>`).join('\n        ');
  return `<header class="hdr">
  <div class="wrap hdr__bar">
    <a class="brand" href="index.html" aria-label="${esc(site.name)}, accueil">
      <span class="brand__mark" aria-hidden="true">A</span>
      <span class="brand__text">${esc(site.name)}</span>
    </a>
    <nav class="nav" aria-label="Navigation principale">
        ${links()}
    </nav>
    <a class="btn btn--ghost btn--sm hdr__cta" href="${site.discord}" target="_blank" rel="noopener">
      <svg class="ico ico--dc" aria-hidden="true"><use href="#i-dc"/></svg>
      Discord
    </a>
    <button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="nav-mobile">
      <span aria-hidden="true"></span>
    </button>
  </div>
  <div class="nav-mobile" id="nav-mobile">
    <div class="wrap nav-mobile__inner">
        ${links()}
      <a href="${site.discord}" target="_blank" rel="noopener">Discord</a>
    </div>
  </div>
</header>`;
}

const footer = `<footer class="ftr">
  <div class="wrap ftr__bar">
    <span class="ftr__id">${esc(site.name)} · ${esc(site.role)}</span>
    <nav class="ftr__links" aria-label="Liens de pied de page">
      <a href="projets.html">Travaux</a>
      <a href="a-propos.html">À propos</a>
      <a href="contact.html">Contact</a>
      <a href="${site.discord}" target="_blank" rel="noopener">Discord</a>
      <a href="${site.github}" target="_blank" rel="noopener">GitHub</a>
    </nav>
    <span class="ftr__year" data-year>2026</span>
  </div>
</footer>`;

function page({ file, title, description, active, main, noindex }) {
  const url = `${site.domain}/${file === 'index.html' ? '' : file}`;
  const seo = noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">`;
  const person = file === 'index.html'
    ? `\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: site.role, url: `${site.domain}/`, sameAs: [site.github, site.store] }).replace(/</g, '\\u003c')}</script>`
    : '';
  let html = `<!DOCTYPE html>
<html lang="fr" class="js">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; form-action 'none'; base-uri 'none'; frame-src 'none'; object-src 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0a0912">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:image" content="${site.domain}/public/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${seo}${person}
<link rel="icon" href="public/favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/figtree-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<noscript><link rel="stylesheet" href="noscript.css"></noscript>
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<div class="aura" aria-hidden="true"><span></span><span></span><span></span></div>
${SPRITE}
${header(active)}
<main id="contenu">
${main}
</main>
${footer}
<script src="main.js" defer></script>
</body>
</html>
`;
  if (file === '404.html') html = html.replace(/ (href|src)="(?!https?:|mailto:|#|\/)/g, ' $1="/');
  fs.writeFileSync(path.join(ROOT, file), html, 'utf8');
  return file;
}

/* ------------------------------------------------------------------ blocs */

function ctaBlock(title, body) {
  return `  <section class="band">
    <div class="wrap">
      <div class="cta reveal">
        <div class="cta__text">
          <h2 class="cta__title">${title}</h2>
          <p class="cta__desc">${body}</p>
        </div>
        <div class="cta__actions">
          <a class="btn btn--primary" href="${site.discord}" target="_blank" rel="noopener">
            <svg class="ico ico--dc" aria-hidden="true"><use href="#i-dc"/></svg>
            Rejoindre le Discord
          </a>
          <a class="btn btn--outline" href="contact.html">Autres moyens de me joindre</a>
        </div>
      </div>
    </div>
  </section>`;
}

function workCard(p, i, aboveFold) {
  const cover = p.cover
    ? `<div class="wcard__shot">${img(p.cover, p.coverAlt || `${p.name} — aperçu`, 'wcard__img', { eager: aboveFold })}</div>`
    : '';
  return `        <a class="wcard${aboveFold ? '' : ' reveal'}" href="projet-${p.slug}.html"${i ? ` data-delay="${i * 80}"` : ''}>
${cover}
          <div class="wcard__body">
            <div class="wcard__meta"><span class="tag">${esc(p.tag)}</span><span class="dot" aria-hidden="true"></span><span>${esc(p.kind)}</span></div>
            <h3 class="wcard__title">${esc(p.name)}</h3>
            <p class="wcard__desc">${esc(p.summary)}</p>
            <span class="wcard__more">Voir le projet <svg class="ico ico--16" aria-hidden="true"><use href="#i-arr"/></svg></span>
          </div>
        </a>`;
}

function workRow(p, i) {
  return `        <a class="wrow reveal" href="projet-${p.slug}.html"${i ? ` data-delay="${i * 60}"` : ''}>
          <span class="wrow__head">
            <span class="wrow__name">${esc(p.name)}</span>
            <span class="wrow__kind">${esc(p.kind)}</span>
          </span>
          <span class="wrow__desc">${esc(p.summary)}</span>
          <span class="wrow__end"><span class="tag">${esc(p.tag)}</span><svg class="ico ico--18 wrow__go" aria-hidden="true"><use href="#i-arr"/></svg></span>
        </a>`;
}

/* ----------------------------------------------------------------- pages */

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

function buildIndex() {
  const main = `  <section class="hero">
    <div class="wrap hero__grid">
      <div class="hero__main">
        <p class="eyebrow">${esc(site.role)} · Créateur d'Agent Store</p>
        <h1 class="hero__name">${esc(site.name)}</h1>
        <p class="hero__lead">
          Je construis des bases de serveur, des interfaces en jeu et des outils pour FiveM.
          Du socle qui tient la charge le soir de l'ouverture jusqu'au dernier menu que le joueur ouvre.
        </p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="projets.html">Voir mes travaux</a>
          <a class="btn btn--outline" href="contact.html">Me contacter</a>
        </div>
      </div>
      <aside class="idcard" aria-label="En bref">
        <dl class="idcard__list">
          <div><dt>Statut</dt><dd><span class="status"><span class="status__dot" aria-hidden="true"></span>Disponible pour de nouveaux projets</span></dd></div>
          <div><dt>Spécialité</dt><dd>${esc(site.discipline)}</dd></div>
          <div><dt>Écosystème</dt><dd>ESX, ressources ox, NUI</dd></div>
          <div><dt>Réponse</dt><dd>Dans la journée, en général</dd></div>
        </dl>
        <div class="idcard__links">
          <a href="${site.discord}" target="_blank" rel="noopener"><svg class="ico ico--dc" aria-hidden="true"><use href="#i-dc"/></svg>Discord</a>
          <a href="${site.github}" target="_blank" rel="noopener"><svg class="ico ico--16" aria-hidden="true"><use href="#i-gh"/></svg>GitHub</a>
        </div>
      </aside>
    </div>
  </section>

  <section class="band band--tight">
    <div class="wrap">
      <div class="facts">
${facts.map((f, i) => `        <div class="fact reveal"${i ? ` data-delay="${i * 70}"` : ''}>
          <div class="fact__value">${esc(f.value)}</div>
          <div class="fact__label">${esc(f.label)}</div>
        </div>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <div class="shead">
        <h2 class="shead__title">Sélection de travaux</h2>
        <a class="shead__link" href="projets.html">Tout voir <svg class="ico ico--16" aria-hidden="true"><use href="#i-arr"/></svg></a>
      </div>
      <div class="wgrid">
${featured.map((p, i) => workCard(p, i)).join('\n')}
      </div>
      <div class="wrows">
${rest.slice(0, 3).map(workRow).join('\n')}
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <div class="shead">
        <h2 class="shead__title">Ce que je pratique</h2>
      </div>
      <div class="stack">
${skills.map((s, i) => `        <div class="stack__col reveal"${i ? ` data-delay="${i * 80}"` : ''}>
          <h3>${esc(s.title)}</h3>
          <ul>${s.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>`).join('\n')}
      </div>
    </div>
  </section>

${ctaBlock('Un serveur à ouvrir, un système à construire ?', 'Le Discord reste le chemin le plus court. Décris ton besoin, je réponds dans la journée.')}`;

  return page({
    file: 'index.html',
    title: `${site.name} · ${site.role}`,
    description: `Portfolio d'${site.name}, ${site.role} : bases de serveur, interfaces en jeu et outils. Contributeur du framework ESX.`,
    active: 'index.html',
    main,
  });
}

function buildWork() {
  const main = `  <section class="phero">
    <div class="wrap">
      <p class="eyebrow">Travaux</p>
      <h1 class="phero__title">${projects.length} projets, du socle serveur à l'outil interne.</h1>
      <p class="phero__lead">
        Chacun est né d'un blocage réel, sur mon serveur ou sur celui de quelqu'un que j'accompagnais.
        Certains sont vendus sur Agent Store, les autres sont mes terrains d'essai.
      </p>
    </div>
  </section>

  <section class="band band--top">
    <div class="wrap">
      <h2 class="sr-only">Tous les projets</h2>
      <div class="wgrid">
${featured.map((p, i) => workCard(p, i, true)).join('\n')}
      </div>
      <div class="wrows">
${rest.map(workRow).join('\n')}
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <div class="shead">
        <h2 class="shead__title">Open source</h2>
      </div>
      <p class="prose prose--narrow reveal">${esc(openSource.body)}</p>
      <div class="links">
${openSource.links.map((l, i) => `        <a class="lrow reveal" href="${l.href}" target="_blank" rel="noopener"${i ? ` data-delay="${i * 60}"` : ''}>
          <span><span class="lrow__name">${esc(l.name)}</span><span class="lrow__meta">${esc(l.meta)}</span></span>
          <svg class="ico ico--20 lrow__arrow" aria-hidden="true"><use href="#i-ext"/></svg>
        </a>`).join('\n')}
      </div>
    </div>
  </section>

${ctaBlock('Il te manque encore quelque chose ?', 'Si aucun de ces projets ne colle, c\'est peut-être le prochain.')}`;

  return page({
    file: 'projets.html',
    title: `Travaux · ${site.name}`,
    description: 'Bases de serveur, systèmes d\'interfaces, protection de scripts et outils : les projets FiveM d\'Astrow, en détail.',
    active: 'projets.html',
    main,
  });
}

function buildProject(p, index) {
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];

  const sections = p.sections.map((s) => `      <section class="case__section reveal">
        <h2 class="case__h2">${esc(s.title)}</h2>
${(s.body || []).map((b) => `        <p>${esc(b)}</p>`).join('\n')}
${s.list ? `        <ul class="case__list">${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      </section>`).join('\n');

  /* La couverture est déjà affichée en haut de page : on ne la répète pas. */
  const shots = (p.gallery || []).filter((g) => g.src !== p.cover);
  const gallery = shots.length ? `  <section class="band">
    <div class="wrap">
      <div class="shead">
        <h2 class="shead__title">En images</h2>
      </div>
${p.galleryNote ? `      <p class="gallery__note">${esc(p.galleryNote)}</p>` : ''}
      <div class="gallery">
${shots.map((g, i) => `        <figure class="shot reveal"${i ? ` data-delay="${Math.min(i, 3) * 60}"` : ''}>
          ${img(g.src, g.caption, 'shot__img', { sizes: i ? HALF : FULL })}
          <figcaption>${esc(g.caption)}</figcaption>
        </figure>`).join('\n')}
      </div>
    </div>
  </section>` : '';

  const cover = p.cover ? `  <div class="wrap">
    <figure class="case__cover">${img(p.cover, p.coverAlt || `${p.name} — aperçu`, 'case__cover-img', { eager: true, sizes: FULL })}</figure>
  </div>` : '';

  const main = `  <section class="phero phero--case">
    <div class="wrap">
      <p class="crumb"><a href="projets.html">Travaux</a><span aria-hidden="true">/</span><span>${esc(p.name)}</span></p>
      <h1 class="phero__title">${esc(p.name)}</h1>
      <p class="phero__lead">${esc(p.lead)}</p>
    </div>
  </section>

${cover}

  <section class="band band--top">
    <div class="wrap case">
      <div class="case__body">
${sections}
      </div>
      <aside class="case__meta reveal" aria-label="Informations">
        <dl>
          <div><dt>Type</dt><dd>${esc(p.kind)}</dd></div>
          <div><dt>Catégorie</dt><dd>${esc(p.tag)}</dd></div>
          <div><dt>Rôle</dt><dd>${esc(p.role)}</dd></div>
          <div><dt>État</dt><dd>${esc(p.status)}</dd></div>
          <div><dt>Stack</dt><dd>${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</dd></div>
        </dl>
        <a class="btn btn--outline btn--full" href="${site.discord}" target="_blank" rel="noopener">En parler sur Discord</a>
      </aside>
    </div>
  </section>

${gallery}

  <section class="band">
    <div class="wrap pager">
      <a class="pager__item pager__item--prev" href="projet-${prev.slug}.html">
        <span class="pager__label">Précédent</span>
        <span class="pager__name">${esc(prev.name)}</span>
      </a>
      <a class="pager__item pager__item--next" href="projet-${next.slug}.html">
        <span class="pager__label">Suivant</span>
        <span class="pager__name">${esc(next.name)}</span>
      </a>
    </div>
  </section>`;

  return page({
    file: `projet-${p.slug}.html`,
    title: `${p.name} · ${site.name}`,
    description: p.summary,
    active: 'projets.html',
    main,
  });
}

function buildAbout() {
  const main = `  <section class="phero">
    <div class="wrap">
      <p class="eyebrow">À propos</p>
      <h1 class="phero__title">Je joue sur les serveurs que je construis.</h1>
      <p class="phero__lead">${esc(about.lead)}</p>
    </div>
  </section>

  <section class="band band--top">
    <div class="wrap">
      <div class="prose reveal">
${about.paragraphs.map((t) => `        <p>${esc(t)}</p>`).join('\n')}
      </div>
      <h2 class="sr-only">Ma façon de travailler</h2>
      <div class="values">
${values.map((v, i) => `        <div class="value reveal"${i ? ` data-delay="${i * 80}"` : ''}>
          <h3>${esc(v.title)}</h3>
          <p>${esc(v.body)}</p>
        </div>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <div class="shead"><h2 class="shead__title">Ce que je pratique</h2></div>
      <div class="stack">
${skills.map((s, i) => `        <div class="stack__col reveal"${i ? ` data-delay="${i * 80}"` : ''}>
          <h3>${esc(s.title)}</h3>
          <ul>${s.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <div class="shead"><h2 class="shead__title">Open source</h2></div>
      <p class="prose prose--narrow reveal">${esc(openSource.body)}</p>
      <div class="links">
${openSource.links.map((l, i) => `        <a class="lrow reveal" href="${l.href}" target="_blank" rel="noopener"${i ? ` data-delay="${i * 60}"` : ''}>
          <span><span class="lrow__name">${esc(l.name)}</span><span class="lrow__meta">${esc(l.meta)}</span></span>
          <svg class="ico ico--20 lrow__arrow" aria-hidden="true"><use href="#i-ext"/></svg>
        </a>`).join('\n')}
      </div>
    </div>
  </section>

${ctaBlock('On en parle ?', 'Le Discord, c\'est là que je suis le plus souvent. Sorties, mises à jour, entraide.')}`;

  return page({
    file: 'a-propos.html',
    title: `À propos · ${site.name}`,
    description: 'Astrow, développeur FiveM. Créateur d\'Agent Store, contributeur du framework ESX.',
    active: 'a-propos.html',
    main,
  });
}

function buildContact() {
  const main = `  <section class="phero">
    <div class="wrap">
      <p class="eyebrow">Contact</p>
      <h1 class="phero__title">Parle-moi de ton serveur.</h1>
      <p class="phero__lead">${esc(contact.lead)}</p>
      <p class="status status--block"><span class="status__dot" aria-hidden="true"></span>Disponible pour de nouveaux projets</p>
    </div>
  </section>

  <section class="band band--top">
    <div class="wrap">
      <div class="links">
${contact.channels.map((c, i) => `        <a class="lrow${c.primary ? ' lrow--primary' : ''} reveal" href="${c.href}"${c.external ? ' target="_blank" rel="noopener"' : ''}${i ? ` data-delay="${i * 60}"` : ''}>
          <span><span class="lrow__name">${esc(c.name)}</span><span class="lrow__meta">${esc(c.meta)}</span></span>
          <svg class="ico ico--20 lrow__arrow" aria-hidden="true"><use href="#i-${c.external ? 'ext' : 'arr'}"/></svg>
        </a>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <div class="shead">
        <h2 class="shead__title">Trois infos utiles</h2>
      </div>
      <p class="prose prose--narrow reveal">Avec ça, je peux te répondre précisément dès le premier message.</p>
      <div class="values">
${contact.brief.map((b, i) => `        <div class="value reveal"${i ? ` data-delay="${i * 80}"` : ''}>
          <h3>${esc(b.title)}</h3>
          <p>${esc(b.body)}</p>
        </div>`).join('\n')}
      </div>
    </div>
  </section>`;

  return page({
    file: 'contact.html',
    title: `Contact · ${site.name}`,
    description: 'Discord, email ou GitHub : les moyens de joindre Astrow, développeur FiveM.',
    active: 'contact.html',
    main,
  });
}

function buildNotFound() {
  return page({
    file: '404.html',
    title: `Page introuvable · ${site.name}`,
    description: 'Cette page n\'existe pas ou a été déplacée.',
    noindex: true,
    main: `  <section class="phero band">
    <div class="wrap">
      <p class="eyebrow">Erreur 404</p>
      <h1 class="phero__title">Cette page n'existe pas.</h1>
      <p class="phero__lead">Elle a pu être déplacée ou renommée.</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="index.html">Retour à l'accueil</a>
        <a class="btn btn--outline" href="projets.html">Voir mes travaux</a>
      </div>
    </div>
  </section>`,
  });
}

const written = [buildIndex(), buildWork(), buildAbout(), buildContact(), ...projects.map(buildProject)];
const urls = written.map((f) => `  <url><loc>${site.domain}/${f === 'index.html' ? '' : f}</loc></url>`).join('\n');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, 'utf8');
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`, 'utf8');
written.push(buildNotFound());
console.log(`${written.length} pages générées :\n  ${written.join('\n  ')}`);
