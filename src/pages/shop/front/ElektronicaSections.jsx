// Homepage-secties in de stijl Elektronica (alleen als het thema een Elektronica-variant gebruikt). Geen grote foto
// met kaartje: de home opent met een keuzehulp in drie stappen met het resultaat in de pagina, daarna toplijsten per
// categorie (Snel naar een categorie), de aanbieding van de dag (Uitgelichte producten) en productrijen als lijst met
// specificaties. Verder: openingsbeeld, tekst met beeld, afdelingen, voordelen, merken, veelgestelde vragen en de
// nieuwsbrief in deze stijl. Zelfde instellingen als altijd (theme.js cleanSection): de winkelier wisselt van stijl
// zonder iets opnieuw in te vullen.

import React, { useContext, useId, useRef, useState } from 'react';
import { fotoSoort } from './fotoSoort';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ThemeLink } from './ShopChrome';
import { safeImg, linkHref } from './themeKit';
import { ShopLook, aantalProducten } from './proKit';
import { withSeasonUsp } from '../levering';
import { useAutoImage, linkSource, useTopBrands, useTopCategories, useBrandPages, brandLink, useLoad, useSourceProducts, sourceUrl, sourceLink } from './storeData';
import { productImg } from './proKit';
import { productPath } from '../productPath';
import { combineFilters, keuzehulpUrl, keuzehulpStarted, keuzehulpFinished } from './catalogusKit';
import { keySpecs, rankByWish, dealOfDay, specText, imgProps } from './elektronicaKit';
import { useElekDetails } from './elektronicaData';
import { ElektronicaProductGrid, ElekRow, CompareBox, Price, stockLine } from './ElektronicaCards';
import { nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel
import { Vanaf } from './geld';

const nav = (go, to) => (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); };
import { useShopMarketing, InterestChoice } from '../marketing/ShopMarketing';
import { shopSlug } from '../checkout/ui';

// ── Openingsbeeld ────────────────────────────────────────────────────────────
const HEIGHT = { small: 'min(46vw, 420px)', medium: 'min(52vw, 560px)', large: 'min(60vw, 680px)' };
export function ElekHero({ s, root, go, first }) {
  const img = safeImg(s.image);
  const H = first ? 'h1' : 'h2';
  return (
    <section className="shop-elek-hero" data-align={s.align === 'center' ? 'center' : 'left'} data-noimg={img ? undefined : '1'}>
      {img && <div className="shop-elek-hero-media" style={{ '--elek-hero-h': HEIGHT[s.height] || HEIGHT.medium }}>
        <img {...imgProps(img, 1280)} sizes="100vw" alt={s.image_alt || ''} width="1600" height="900" fetchpriority={first ? 'high' : undefined} loading={first ? 'eager' : 'lazy'} />
      </div>}
      {(s.title || s.text || s.button_label) && (
        <div className="shop-elek-hero-panel">
          {s.title && <H>{s.title}</H>}
          {s.text && <p>{s.text}</p>}
          {s.button_label && linkHref(s.button_link) && <ThemeLink link={s.button_link} root={root} go={go} className="shop-elek-btn">{s.button_label}</ThemeLink>}
        </div>
      )}
    </section>
  );
}

// ── Tekst met beeld ──────────────────────────────────────────────────────────
// Foto en tekst naast elkaar op een effen vlak; op een telefoon de foto boven de tekst. Tekst met witregels blijft staan.
export function ElekTextImage({ s, root, go }) {
  const img = safeImg(s.image);
  if (!img && !s.title && !s.text) return null;
  return (
    <section className="shop-elek-block">
      <div className="shop-elek-ti" data-pos={s.image_position === 'right' ? 'right' : 'left'} data-noimg={img ? undefined : '1'}>
        {img && <div className="shop-elek-ti-media"><img {...imgProps(img, 720)} sizes="(max-width: 760px) 100vw, 720px" alt={s.image_alt || ''} width="1200" height="900" loading="lazy" /></div>}
        <div className="shop-elek-ti-text">
          {s.title && <h2>{s.title}</h2>}
          {s.text && <p>{s.text}</p>}
          {s.button_label && linkHref(s.link) && <ThemeLink link={s.link} root={root} go={go} className="shop-elek-btn">{s.button_label}</ThemeLink>}
        </div>
      </div>
    </section>
  );
}

// ── Afdelingen ───────────────────────────────────────────────────────────────
function DeptTile({ api, tile, root, go }) {
  const own = safeImg(tile.image);
  const auto = useAutoImage(api, linkSource(tile.link), !own);
  const img = own || auto;
  return (
    <ThemeLink link={tile.link} root={root} go={go} className="shop-elek-tile">
      <span className="shop-elek-tile-plate">{img && <img {...imgProps(img, 240)} alt={own ? (tile.image_alt || '') : ''} width="240" height="240" loading="lazy" />}</span>
      <span className="shop-elek-tile-name">{tile.label}</span>
      {tile.count != null && <span className="shop-elek-mono shop-elek-tile-count">{aantalProducten(tile.count)}</span>}
    </ThemeLink>
  );
}
export function ElekCategoryTiles({ api, s, root, go }) {
  const auto = s.mode === 'auto';
  const cats = useTopCategories(api, Math.max(2, Math.min(6, Number(s.limit) || 6)), auto);
  const tiles = auto ? cats.map((c) => ({ label: c.name, count: c.count ?? null, link: { type: 'category', value: c.path } })) : (s.tiles || []).filter((t) => t?.label && linkHref(t.link));
  const id = useId();
  if (!tiles.length) return null;
  return (
    <section className="shop-elek-block" aria-labelledby={s.title ? id : undefined} aria-label={s.title ? undefined : tNL("Categorieën")}>
      {s.title && <div className="shop-elek-blockhead"><h2 id={id} className="shop-title">{s.title}</h2></div>}
      <div className="shop-elek-tiles" style={{ '--elek-tiles': Math.min(6, tiles.length) }}>
        {tiles.map((t, i) => <DeptTile key={`${t.label}-${i}`} api={api} tile={t} root={root} go={go} />)}
      </div>
    </section>
  );
}

// ── Voordelen ────────────────────────────────────────────────────────────────
export function ElekUspBar({ s }) {
  const { info } = useContext(ShopLook) || {};
  const items = withSeasonUsp(s.items, info).filter((x) => x?.text);
  if (!items.length) return null;
  return (
    <section className="shop-elek-usps" aria-label={tNL("Voordelen")}>
      <ul style={{ '--elek-usps': Math.min(4, items.length) }}>
        {items.map((it, i) => <li key={i}><b>{it.text}</b>{it.detail && <span>{it.detail}</span>}</li>)}
      </ul>
    </section>
  );
}

// ── Merken ───────────────────────────────────────────────────────────────────
export function ElekBrands({ api, s, root, go }) {
  const auto = s.mode !== 'manual';
  const top = useTopBrands(api, Math.max(3, Math.min(12, Number(s.limit) || 8)), auto);
  const pages = useBrandPages(api);
  const brands = auto ? top.map((name) => ({ name })) : (s.brands || []).filter((b) => b?.name);
  const id = useId();
  if (!brands.length) return null;
  return (
    <section className="shop-elek-block" aria-labelledby={s.title ? id : undefined} aria-label={s.title ? undefined : tNL("Merken")}>
      {s.title && <div className="shop-elek-blockhead"><h2 id={id} className="shop-title">{s.title}</h2><ThemeLink link={{ type: 'brands' }} root={root} go={go} className="shop-elek-textlink">{tNL("Alle merken")}</ThemeLink></div>}
      <ul className="shop-elek-brands">
        {brands.map((b) => {
          const logo = safeImg(b.image);
          return (
            <li key={b.name}>
              <ThemeLink link={brandLink(b.name, pages)} root={root} go={go}>
                {logo ? <img {...imgProps(logo, 120)} alt={b.name} width="120" height="40" loading="lazy" /> : <span>{b.name}</span>}
              </ThemeLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ── Veelgestelde vragen ──────────────────────────────────────────────────────
export function ElekFaq({ s, root, go }) {
  const id = useId();
  const items = (s.items || []).filter((x) => x?.question && x?.answer);
  if (!items.length) return null;
  return (
    <section className="shop-elek-block shop-elek-faq" aria-labelledby={id}>
      <div className="shop-elek-faq-intro">
        {s.eyebrow && <p className="shop-elek-mono">{s.eyebrow}</p>}
        <h2 id={id} className="shop-title">{s.title || tNL("Veelgestelde vragen")}</h2>
        {s.text && <p>{s.text}</p>}
        {s.link_label && linkHref(s.link) && <ThemeLink link={s.link} root={root} go={go} className="shop-elek-textlink">{s.link_label}</ThemeLink>}
      </div>
      <div className="shop-elek-faq-list">
        {items.map((x, i) => (
          <details key={i}>
            <summary>{x.question}</summary>
            <p>{x.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

// ── Nieuwsbrief ──────────────────────────────────────────────────────────────
export function ElekNewsletter({ api, s, cfg }) {
  const [mail, setMail] = useState(''); const [consent, setConsent] = useState(false); const [msg, setMsg] = useState(null); const [err, setErr] = useState(false);
  const mk = useShopMarketing(api, shopSlug()); const [interests, setInterests] = useState([]);
  const id = useId();
  if (!cfg?.newsletter) return null; // de toestemmingstekst komt uit Widgets > Nieuwsbrief
  const submit = async (e) => {
    e.preventDefault(); setMsg(null); setErr(false);
    try { const d = await api('/newsletter', { method: 'POST', body: { email: mail, consent, source: 'homepage', ...(interests.length ? { interests } : {}) } }); setMsg(d.message); setMail(''); setConsent(false); }
    catch (x) { setErr(true); setMsg(x.message); }
  };
  return (
    <section className="shop-elek-news" aria-labelledby={id}>
      <div className="shop-elek-news-in">
        <div>
          <h2 id={id} className="shop-title">{s.title || tNL("Blijf op de hoogte")}</h2>
          {s.text && <p>{s.text}</p>}
        </div>
        <form onSubmit={submit}>
          <div className="shop-elek-news-row">
            <label><span className="shop-sr-only">{tNL("E-mailadres")}</span>
              <input type="email" required autoComplete="email" value={mail} onChange={(e) => setMail(e.target.value)} placeholder={tNL("Je e-mailadres")} /></label>
            <button type="submit" className="shop-elek-btn">{tNL("Aanmelden")}</button>
          </div>
          <InterestChoice cfg={mk} value={interests} onChange={setInterests} />
          <label className="shop-elek-consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />{cfg.newsletter.consent_text}</label>
          {msg && <p role={err ? 'alert' : 'status'}>{msg}</p>}
        </form>
      </div>
    </section>
  );
}

// ── Keuzehulp ────────────────────────────────────────────────────────────────
// Drie stappen in de pagina (geen venster): soort, budget, wat het zwaarst weegt. Elk antwoord zet dezelfde filters
// als de gewone keuzehulp (theme.js cleanKeuzehulp). Categorie en prijs zijn harde filters; een antwoord met het
// kenmerk sterk_in is een voorkeur: die sluit niets uit maar zet de producten die erin sterk zijn bovenaan. Uitkomst:
// de beste match groot, twee andere eronder, met waarom, en een link naar alle resultaten. Meten zoals altijd.
const hardFilters = (f) => ({ ...f, attr: f.attr && f.attr.key !== 'sterk_in' ? f.attr : null });
const wishesOf = (answers) => (answers || []).map((a) => a?.filters?.attr).filter((x) => x?.key === 'sterk_in' && x.value).map((x) => String(x.value).toLowerCase());
export function productsUrl(f, limit = 24) {
  const p = new URLSearchParams({ limit: String(limit), sort: 'popular' });
  if (f.categories?.[0]) p.set('categories', f.categories[0]);
  if (f.brands?.length) p.set('brands', f.brands.join('|'));
  if (f.min_price != null) p.set('min_price', String(f.min_price));
  if (f.max_price != null) p.set('max_price', String(f.max_price));
  if (f.sale) p.set('sale', 'true');
  if (f.attr) { p.set('attr_key', f.attr.key); p.set('attr_value', f.attr.value); }
  return `/products?${p}`;
}

function KhResult({ api, go, root, money, compare, answers, quiz, restart }) {
  const f = hardFilters(combineFilters(answers));
  const url = productsUrl(f, 24);
  const [d, ready] = useLoad(api, `elek-kh|${url}`, () => api(url));
  const items = Array.isArray(d?.products) ? d.products : [];
  const details = useElekDetails(api, items.map((p) => p.ref));
  const wants = wishesOf(answers);
  const ranked = rankByWish(items, details, wants);
  const labelOf = (w) => answers.find((a) => String(a?.filters?.attr?.value || '').toLowerCase() === w)?.label || w;
  const all = keuzehulpUrl(f, quiz);
  if (!ready) return <p className="shop-elek-kh-wait" role="status">{tNL("Even zoeken…")}</p>;
  if (!ranked.length) {
    return (
      <div className="shop-elek-kh-none" role="status">
        <p>{tNL("Hier past nu niets bij. Kies een ander budget of bekijk alles in deze categorie.")}</p>
        <div className="shop-elek-kh-actions">
          <button type="button" className="shop-elek-btn" onClick={restart}>{tNL("Opnieuw kiezen")}</button>
          {f.categories?.[0] && <a className="shop-elek-textlink" href={`${root}/?categorie=${encodeURIComponent(f.categories[0])}`} onClick={nav(go, `/?categorie=${encodeURIComponent(f.categories[0])}`)}>{tNL("Alles in deze categorie")}</a>}
        </div>
      </div>
    );
  }
  const [best, ...rest] = ranked;
  const why = (hits) => hits.map(labelOf);
  const bestSpecs = keySpecs(details[best.p.ref]?.attributes, 4);
  const to = productPath(best.p);
  return (
    <div className="shop-elek-kh-result" aria-live="polite">
      <article className="shop-elek-kh-best">
        <a className="shop-elek-kh-best-media" href={`${root}${to}`} onClick={nav(go, to)} tabIndex={-1} aria-hidden="true">
          {productImg(best.p.image) && <img {...imgProps(best.p.image, 320)} alt="" width="320" height="320" />}
        </a>
        <div className="shop-elek-kh-best-text">
          <p className="shop-elek-kh-label">{tNL("Beste match")}</p>
          {best.p.brand && <span className="shop-elek-row-brand">{best.p.brand}</span>}
          <h3><a href={`${root}${to}`} onClick={nav(go, to)}>{best.p.title}</a></h3>
          {best.hits.length > 0 && <p className="shop-elek-kh-why">{tNLt`Sterk in: ${why(best.hits).join(', ')}`}</p>}
          {bestSpecs.length > 0 && <dl className="shop-elek-kh-specs">{bestSpecs.map((x) => <div key={x.key}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl>}
          <div className="shop-elek-kh-buy">
            <Price p={best.p} money={money} />
            <a className="shop-elek-btn" href={`${root}${to}`} onClick={nav(go, to)}>{tNL("Bekijk dit product")}</a>
            <CompareBox p={best.p} compare={compare} />
          </div>
        </div>
      </article>
      {rest.length > 0 && (
        <div className="shop-elek-kh-more">
          <p className="shop-elek-kh-label">{tNL("Ook een goede keuze")}</p>
          <div className="shop-elek-rows">
            {rest.slice(0, 2).map(({ p }, i) => <ElekRow key={p.ref} p={p} i={i} go={go} root={root} money={money} compare={compare} detail={details[p.ref]} />)}
          </div>
        </div>
      )}
      <div className="shop-elek-kh-actions">
        <a className="shop-elek-textlink" href={`${root}${all}`} onClick={nav(go, all)}>{tNLt`Alle ${d?.total ?? items.length} resultaten`}</a>
        <button type="button" className="shop-elek-linkbtn" onClick={restart}>{tNL("Opnieuw kiezen")}</button>
      </div>
    </div>
  );
}

export function ElekKeuzehulp({ s, api, go, root }) {
  const look = useContext(ShopLook) || {};
  const money = look.money || ((n) => String(n));
  const compare = look.winkel?.compare || null;
  const qs = (s.questions || []).filter((q) => q?.question && (q.answers || []).length);
  const quiz = s.id || null;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const id = useId();
  const head = useRef(null);
  if (!qs.length) return null;
  const done = step >= qs.length;
  const from = () => { try { return window.location.pathname + window.location.search; } catch { return '/'; } };
  const choose = (a) => {
    if (step === 0 && quiz) keuzehulpStarted(api, quiz, from());
    const next = [...answers.slice(0, step), a];
    setAnswers(next);
    if (step + 1 >= qs.length && quiz) keuzehulpFinished(api, quiz);
    setStep(step + 1);
    head.current?.focus({ preventScroll: true });
  };
  const restart = () => { setAnswers([]); setStep(0); head.current?.focus({ preventScroll: true }); };
  const q = qs[step];
  return (
    <section className="shop-elek-kh" aria-labelledby={id}>
      <div className="shop-elek-kh-head">
        <h2 id={id} className="shop-title">{s.title || tNL("Keuzehulp")}</h2>
        {s.intro && <p>{s.intro}</p>}
      </div>
      <ol className="shop-elek-kh-steps" aria-label={tNL("Stappen")}>
        {qs.map((x, i) => (
          <li key={i} data-state={i < step ? 'done' : i === step ? 'now' : 'next'} aria-current={i === step ? 'step' : undefined}>
            {i < step ? (
              <button type="button" onClick={() => setStep(i)} aria-label={tNLt`Terug naar stap ${i + 1}: ${x.question}`}>
                <span className="shop-elek-kh-n">{i + 1}</span><span className="shop-elek-kh-pick">{answers[i]?.label || x.question}</span>
              </button>
            ) : <span><span className="shop-elek-kh-n">{i + 1}</span><span className="shop-elek-kh-pick">{x.help || x.question}</span></span>}
          </li>
        ))}
        <li data-state={done ? 'now' : 'next'} aria-current={done ? 'step' : undefined}><span><span className="shop-elek-kh-n">{qs.length + 1}</span><span className="shop-elek-kh-pick">{tNL("Resultaat")}</span></span></li>
      </ol>
      <div className="shop-elek-kh-body" ref={head} tabIndex={-1}>
        {!done && (
          <fieldset className="shop-elek-kh-q">
            <legend>{q.question}</legend>
            <div className="shop-elek-kh-answers" data-n={q.answers.length}>
              {q.answers.map((a, i) => (
                <button key={`${step}-${i}`} type="button" aria-pressed={answers[step]?.label === a.label} onClick={() => choose(a)}>{a.label}</button>
              ))}
            </div>
            <div className="shop-elek-kh-nav">
              {step > 0 && <button type="button" className="shop-elek-linkbtn" onClick={() => setStep(step - 1)}>{tNL("Vorige vraag")}</button>}
              {q.optional && <button type="button" className="shop-elek-linkbtn" onClick={() => choose({ label: tNL("Maakt niet uit"), filters: {} })}>{tNL("Sla over")}</button>}
              <span className="shop-elek-kh-count">{tNLt`Vraag ${step + 1} van ${qs.length}`}</span>
            </div>
          </fieldset>
        )}
        {done && <KhResult api={api} go={go} root={root} money={money} compare={compare} answers={answers} quiz={quiz} restart={restart} />}
      </div>
    </section>
  );
}

// ── Toplijsten ───────────────────────────────────────────────────────────────
// Sectie "Snel naar een categorie" in deze stijl: per categorie de drie populairste producten (volgorde van de winkel,
// sort=popular), met plaats 1, 2 en 3. Op een groot scherm de categorieën naast elkaar, op een telefoon als tabs.
function TopList({ api, item, root, go, money, active, base }) {
  const src = linkSource(item.link);
  const url = src?.type === 'category' ? `/products?limit=3&sort=popular&categories=${encodeURIComponent(src.value)}` : (src ? `${sourceUrl(src, 3)}&sort=popular` : null);
  const [d] = useLoad(api, url ? `elek-top|${url}` : null, () => api(url));
  const items = Array.isArray(d?.products) ? d.products : [];
  const details = useElekDetails(api, items.map((p) => p.ref));
  return (
    <div className="shop-elek-top-col" data-active={active ? '1' : '0'} role="tabpanel" id={`${base}-p${item.key}`} aria-labelledby={`${base}-t${item.key}`}>
      <div className="shop-elek-top-colhead">
        <h3>{item.label}</h3>
        {linkHref(item.link) && <ThemeLink link={item.link} root={root} go={go} className="shop-elek-textlink">{tNL("Alles")}</ThemeLink>}
      </div>
      <ol>
        {items.map((p, i) => {
          const to = productPath(p);
          const ks = keySpecs(details[p.ref]?.attributes, 4).filter((x) => String(x.value).length <= 16).slice(0, 2);
          return (
            <li key={p.ref}>
              <span className="shop-elek-rank" aria-hidden="true">{i + 1}</span>
              <span className="shop-elek-top-img">{productImg(p.image) && <img onLoad={nieuw() ? fotoSoort : undefined} {...imgProps(p.image, 72)} alt="" loading="lazy" width="72" height="72" />}</span>
              <span className="shop-elek-top-text">
                <a href={`${root}${to}`} onClick={nav(go, to)}><span className="shop-sr-only">{tNLt`Plaats ${i + 1}: `}</span>{p.title}</a>
                {ks.length > 0 && <span className="shop-elek-top-specs">{ks.map((x) => <span key={x.key}>{specText(x)}</span>)}</span>}
              </span>
              <span className="shop-elek-top-price"><Vanaf p={p} />{money(p.price)}</span>
            </li>
          );
        })}
        {!items.length && [0, 1, 2].map((i) => <li key={i} className="shop-elek-top-empty" aria-hidden="true"><span className="shop-elek-rank">{i + 1}</span></li>)}
      </ol>
    </div>
  );
}
/**
 * Nieuwe vorm: een donkere band over de volle breedte. Links groot de foto van het product dat je aanwijst, met zijn
 * plaats, rechts de vijf populairste van de gekozen categorie. Op een telefoon staat de foto van nummer 1 bovenaan.
 */
function TopStage({ api, items, title, id, base, cur, setCur, keyNav, root, go, money }) {
  const item = items[cur];
  const src = linkSource(item.link);
  const url = src?.type === 'category' ? `/products?limit=5&sort=popular&categories=${encodeURIComponent(src.value)}` : (src ? `${sourceUrl(src, 5)}&sort=popular` : null);
  const [d] = useLoad(api, url ? `elek-top|${url}` : null, () => api(url));
  const list = Array.isArray(d?.products) ? d.products.slice(0, 5) : [];
  const details = useElekDetails(api, list.map((p) => p.ref));
  const [wijs, setWijs] = useState(0);
  const at = wijs < list.length ? wijs : 0;
  const big = list[at];
  const foto = big && productImg(big.image);
  const kies1 = (i) => { setCur(i); setWijs(0); };
  return (
    <section className="shop-elek-podium" aria-labelledby={id}>
      <div className="shop-elek-podium-foto" aria-hidden="true">
        {foto && <img key={big.ref} onLoad={fotoSoort} {...imgProps(foto, 760)} sizes="(max-width: 999px) 100vw, 55vw" alt="" loading="lazy" />}
        {big && <span className="shop-elek-podium-nr">{at + 1}</span>}
      </div>
      <div className="shop-elek-podium-text">
        <h2 id={id} className="shop-title">{title}</h2>
        <p className="shop-elek-note">{tNL("Op volgorde van populariteit in deze winkel")}</p>
        <div className="shop-elek-podium-tabs" role="tablist" aria-label={title} onKeyDown={keyNav}>
          {items.map((x, i) => (
            <button key={x.key} type="button" role="tab" id={`${base}-t${x.key}`} aria-selected={i === cur} aria-controls={`${base}-p`}
              tabIndex={i === cur ? 0 : -1} onClick={() => kies1(i)}>{x.label}</button>
          ))}
        </div>
        <div role="tabpanel" id={`${base}-p`} aria-labelledby={`${base}-t${item.key}`}>
          <ol>
            {list.map((p, i) => {
              const to = productPath(p);
              const ks = keySpecs(details[p.ref]?.attributes, 4).filter((x) => String(x.value).length <= 20).slice(0, 2);
              return (
                <li key={p.ref} data-on={i === at ? '1' : undefined} onMouseEnter={() => setWijs(i)} onFocus={() => setWijs(i)}>
                  <span className="shop-elek-rank" aria-hidden="true">{i + 1}</span>
                  <span className="shop-elek-podium-naam">
                    <a href={`${root}${to}`} onClick={nav(go, to)}><span className="shop-sr-only">{tNLt`Plaats ${i + 1}: `}</span>{p.title}</a>
                    {ks.length > 0 && <span className="shop-elek-top-specs">{ks.map((x) => <span key={x.key}>{specText(x)}</span>)}</span>}
                  </span>
                  <span className="shop-elek-top-price"><Vanaf p={p} />{money(p.price)}</span>
                </li>
              );
            })}
            {!list.length && [0, 1, 2, 3, 4].map((i) => <li key={i} aria-hidden="true"><span className="shop-elek-rank">{i + 1}</span></li>)}
          </ol>
          {linkHref(item.link) && <ThemeLink link={item.link} root={root} go={go} className="shop-elek-textlink">{tNL("Alles bekijken")}<span className="shop-sr-only"> {item.label}</span></ThemeLink>}
        </div>
      </div>
    </section>
  );
}
export function ElekTopLists({ api, s, root, go }) {
  const look = useContext(ShopLook) || {};
  const money = look.money || ((n) => String(n));
  const auto = s.mode !== 'manual';
  const cats = useTopCategories(api, Math.max(2, Math.min(4, Number(s.limit) || 4)), auto);
  const items = (auto ? cats.map((c) => ({ label: c.name, link: { type: 'category', value: c.path } })) : (s.items || []))
    .filter((x) => x?.label && x.link).slice(0, 4).map((x, i) => ({ ...x, key: i }));
  const [cur, setCur] = useState(0);
  const id = useId();
  const base = `elek-top${id.replace(/[^a-z0-9]/gi, '')}`;
  if (!items.length) return null;
  const keyNav = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (cur + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
    setCur(n);
    document.getElementById(`${base}-t${n}`)?.focus();
  };
  if (nieuw()) return <TopStage {...{ api, items, id, base, cur, setCur, keyNav, root, go, money }} title={s.title || tNL("Toplijsten")} />;
  return (
    <section className="shop-elek-block shop-elek-top" aria-labelledby={id}>
      <div className="shop-elek-blockhead">
        <h2 id={id} className="shop-title">{s.title || tNL("Toplijsten")}</h2>
        <p className="shop-elek-note">{tNL("Op volgorde van populariteit in deze winkel")}</p>
      </div>
      <div className="shop-elek-top-tabs" role="tablist" aria-label={s.title || tNL("Toplijsten")} onKeyDown={keyNav}>
        {items.map((x, i) => (
          <button key={x.key} type="button" role="tab" id={`${base}-t${x.key}`} aria-selected={i === cur} aria-controls={`${base}-p${x.key}`}
            tabIndex={i === cur ? 0 : -1} onClick={() => setCur(i)}>{x.label}</button>
        ))}
      </div>
      <div className="shop-elek-top-cols" style={{ '--elek-top': items.length }}>
        {items.map((x, i) => <TopList key={x.key} api={api} item={x} root={root} go={go} money={money} active={i === cur} base={base} />)}
      </div>
    </section>
  );
}

// ── Aanbieding van de dag ────────────────────────────────────────────────────
// Sectie "Uitgelichte producten" in deze stijl: één product uit de bron (standaard de aanbiedingen), elke dag een
// ander, voor iedereen hetzelfde. Geen aftelklok: de prijs zelf verandert er niet door.
export function ElekDeal({ api, s, root, go }) {
  const look = useContext(ShopLook) || {};
  const money = look.money || ((n) => String(n));
  const compare = look.winkel?.compare || null;
  const [items, ready] = useSourceProducts(api, s.source || { type: 'list', value: 'sale' }, Math.max(1, Math.min(8, Number(s.limit) || 8)));
  const p = dealOfDay(items);
  const details = useElekDetails(api, p ? [p.ref] : []);
  const id = useId();
  if (ready && !p) return null;
  const d = p ? details[p.ref] : null;
  const ks = keySpecs(d?.attributes, 4);
  const pct = p && Number(p.list_price) > Number(p.price) ? Math.round((1 - Number(p.price) / Number(p.list_price)) * 100) : 0;
  const to = p ? productPath(p) : '/';
  const when = p ? stockLine(p, d?.delivery) : null;
  return (
    <section className="shop-elek-block shop-elek-deal" aria-labelledby={id}>
      <div className="shop-elek-deal-in" data-loading={p ? undefined : '1'}>
        <div className="shop-elek-deal-media">{p && productImg(p.image) && <img {...imgProps(p.image, 480)} alt="" loading="lazy" width="480" height="480" />}</div>
        <div className="shop-elek-deal-text">
          <h2 id={id} className="shop-elek-deal-kicker">{s.title || tNL("Aanbieding van de dag")}</h2>
          {p && <>
            {p.brand && <span className="shop-elek-row-brand">{p.brand}</span>}
            <p className="shop-elek-deal-title"><a href={`${root}${to}`} onClick={nav(go, to)}>{p.title}</a></p>
            {ks.length > 0 && <dl className="shop-elek-kh-specs">{ks.map((x) => <div key={x.key}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl>}
          </>}
        </div>
        {p && (
          <div className="shop-elek-deal-buy">
            <div className="shop-elek-deal-price">
              <span className={`shop-elek-bigprice${pct ? ' shop-elek-amount--sale' : ''}`}><Vanaf p={p} />{money(p.price)}</span>
              {pct > 0 && <span className="shop-elek-deal-was"><s><span className="shop-sr-only">{tNL("Oude prijs")} </span>{money(p.list_price)}</s> <span>{tNLt`${pct}% korting`}</span></span>}
            </div>
            <span className="shop-elek-stock" data-state={when.st}><span className="shop-elek-led" aria-hidden="true" /><span>{when.label}{when.when && <span className="shop-elek-when">{when.when}</span>}</span></span>
            <a className="shop-elek-btn" href={`${root}${to}`} onClick={nav(go, to)}>{tNL("Naar het product")}</a>
            <CompareBox p={p} compare={compare} />
            <p className="shop-elek-note">{tNL("Morgen staat hier een ander product.")}</p>
          </div>
        )}
      </div>
    </section>
  );
}

// ── Productlijst ─────────────────────────────────────────────────────────────
// Sectie "Productrij" in deze stijl: geen carrousel maar lijstregels met specificaties (ElektronicaProductGrid).
export function ElekProductList({ api, s, root, go }) {
  const limit = Math.max(2, Math.min(8, Number(s.limit) || 6));
  const [items, ready] = useSourceProducts(api, s.source, limit);
  const id = useId();
  if (ready && !items.length) return null;
  return (
    <section className="shop-elek-block shop-elek-list" aria-labelledby={s.title ? id : undefined} aria-label={s.title ? undefined : tNL("Producten")}>
      {s.title && (
        <div className="shop-elek-blockhead">
          <h2 id={id} className="shop-title">{s.title}</h2>
          {s.show_link !== false && <ThemeLink link={sourceLink(s.source)} root={root} go={go} className="shop-elek-textlink">{tNL("Alles bekijken")}</ThemeLink>}
        </div>
      )}
      <ElektronicaProductGrid items={items} go={go} headingLevel="h3" />
    </section>
  );
}

/**
 * Sectie in de stijl Elektronica, of undefined als deze stijl die soort niet zelf tekent (dan de gewone weergave).
 * Alleen aanroepen als het thema Elektronica gebruikt (usesElektronica).
 */
export function renderElektronicaSection(sec, i, { api, root, go, wcfg, first = false }) {
  const s = sec.settings || {};
  const k = sec.id || `${sec.type}-${i}`;
  switch (sec.type) {
    case 'hero': return <ElekHero key={k} s={s} root={root} go={go} first={first} />;
    case 'keuzehulp': return <ElekKeuzehulp key={k} s={s} api={api} go={go} root={root} />;
    case 'category_finder': return <ElekTopLists key={k} api={api} s={s} root={root} go={go} />;
    case 'spotlight': return <ElekDeal key={k} api={api} s={s} root={root} go={go} />;
    // Uitgelicht met een merk of categorie ernaast (proKit.groupHeroSections): hier gewoon onder elkaar.
    case '__pro_hero': return <React.Fragment key={k}>{[sec.main, ...(sec.aside || [])].map((x, j) => renderElektronicaSection(x, `${i}-${j}`, { api, root, go, wcfg }))}</React.Fragment>;
    case 'product_carousel': return <ElekProductList key={k} api={api} s={s} root={root} go={go} />;
    case 'category_tiles': return <ElekCategoryTiles key={k} api={api} s={s} root={root} go={go} />;
    case 'usp_bar': return s.items?.length ? <ElekUspBar key={k} s={s} /> : null;
    case 'text_image': return <ElekTextImage key={k} s={s} root={root} go={go} />;
    case 'brand_tiles': return <ElekBrands key={k} api={api} s={s} root={root} go={go} />;
    case 'faq': return <ElekFaq key={k} s={s} root={root} go={go} />;
    case 'newsletter': return <ElekNewsletter key={k} api={api} s={s} cfg={wcfg} />;
    default: return undefined;
  }
}
