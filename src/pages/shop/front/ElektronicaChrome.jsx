// Kop, categorieboom, categoriekop en footer in de stijl Elektronica (layout.header/footer/category_header = 'elektronica').
// Zoeken is de hoofdzaak: geen voordelenstrook en geen menubalk. De kop is één vaste regel met een breed zoekveld
// (suggesties met drie specificaties, levertijd en prijs per product), Vergelijken, Account en Winkelwagen. Op een
// groot scherm (vanaf 1200 px) staat links een vaste zijbalk met het logo en de categorieboom; kleiner opent de knop
// Categorieën dezelfde boom in een sheet die van onderen opkomt; bij scrollen blijft dan alleen de zoekrij staan.
// Aantallen en de api komen uit ShopLook.winkel
// (ShopPage). ThemeLink komt als prop binnen (Link) zodat dit bestand ShopChrome niet hoeft te importeren.
// Opmaak: front/elektronicaCss.js.

import { BASE_PATH } from '../../../config.js';
import React, { useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { linkHref, safeImg, nodeSlug } from './themeKit';
import { ProIcon } from './ProIcons';
import { ShopLook, aantalProducten } from './proKit';
import { useNarrow } from '../ShopCatalog';
import { returnCheckText, deliveryText } from '../levering';
import { productPath } from '../productPath';
import { keySpecs, specText, imgProps } from './elektronicaKit';
import { useElekDetails } from './elektronicaData';
import { nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel
import { Vanaf } from './geld';

const MONO_CSS = `${BASE_PATH}/fonts/plex-mono/plex-mono.css`;
/** Vorige vorm: IBM Plex Mono (zelf gehost, OFL) voor merk, specificaties en kleine labels. */
function useElektronicaFont(aan) {
  useEffect(() => {
    if (!aan || document.querySelector('link[data-shop-font="elektronica-mono"]')) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = MONO_CSS; l.setAttribute('data-shop-font', 'elektronica-mono');
    document.head.appendChild(l);
  }, [aan]);
}

const nav = (go, to, after) => (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); after?.(); go(to); };

// ── Aankondiging ─────────────────────────────────────────────────────────────
/** Smalle balk: alle berichten naast elkaar op een groot scherm, alleen het eerste op een telefoon. Staat stil. */
export function ElektronicaAnnouncement({ an, root, go, Link, onHide = null }) {
  const msgs = [{ text: an.text, link: an.link }, ...(an.more || [])].filter((m) => m?.text).slice(0, 3);
  if (!msgs.length) return null;
  return (
    <div role="region" aria-label={tNL("Aankondiging")} className="shop-elek-ann" style={{ background: an.background, color: an.color }}>
      <ul>
        {msgs.map((m, i) => (
          <li key={i} className={i ? 'shop-desktop-only' : undefined}>
            {m.link && linkHref(m.link) ? <Link link={m.link} root={root} go={go} style={{ color: 'inherit' }}>{m.text}</Link> : m.text}
          </li>
        ))}
      </ul>
      {onHide && <button type="button" onClick={onHide} aria-label={tNL("Aankondiging sluiten")} style={{ color: an.color }}><ProIcon name="close" size={14} /></button>}
    </div>
  );
}

// ── Kop ──────────────────────────────────────────────────────────────────────
function Count({ n }) {
  return n > 0 ? <span className="shop-elek-count" aria-hidden="true">{n > 99 ? '99+' : n}</span> : null;
}
function HeadButton({ to, label, icon, count = 0, root, go, className = '', children = null }) {
  return (
    <a href={`${root}${to}`} onClick={nav(go, to)} className={`shop-elek-hbtn ${className}`} aria-label={count > 0 ? `${label} (${count})` : label}>
      <span className="shop-elek-hbtn-icon">{children || <ProIcon name={icon} size={20} />}<Count n={count} /></span>
      <span className="shop-elek-hbtn-label">{label}</span>
    </a>
  );
}
// Eigen vergelijk-pictogram: twee kolommen naast elkaar.
const CompareIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="3.5" y="4" width="7" height="16" rx="1" /><rect x="13.5" y="4" width="7" height="16" rx="1" /><path d="M5.5 8h3M15.5 8h3M5.5 11h3M15.5 11h3" />
  </svg>
);
const TreeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" focusable="false">
    <path d="M4 6h16M4 12h10M4 18h13" />
  </svg>
);

/** Afdelingen uit het menu (categorieën met soorten) en de losse links (Aanbiedingen, pagina's). */
const splitMenu = (menu) => {
  const depts = (menu || []).filter((m) => m.mega || (m.children || []).length);
  return { depts, loose: (menu || []).filter((m) => !depts.includes(m)) };
};
const here = (root) => { try { return `${window.location.pathname.slice(root.length) || '/'}${window.location.search}`; } catch { return '/'; } };
const isIn = (link, cur) => { const h = linkHref(link); return !!h && h !== '/' && (cur === h || cur.startsWith(`${h}/`) || cur.startsWith(`${h}?`)); };

/** Categorieboom: afdelingen met hun soorten; de afdeling waar je nu bent staat open. */
export function CategoryTree({ menu, root, go, Link, onPick = null, idPrefix = 'rail' }) {
  const { depts, loose } = splitMenu(menu);
  const cur = here(root);
  const openOf = () => depts.find((d) => isIn(d.link, cur) || (d.children || []).some((k) => isIn(k.link, cur)))?.id || null;
  const [open, setOpen] = useState(openOf);
  useEffect(() => { const o = openOf(); if (o) setOpen(o); }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <nav className="shop-elek-tree" aria-label={tNL("Categorieën")}>
      <ul>
        {depts.map((d) => {
          const on = open === d.id;
          const kids = d.children || [];
          const panel = `${idPrefix}-${String(d.id).replace(/[^a-z0-9-]/gi, '')}`;
          return (
            <li key={d.id} data-open={on ? '1' : undefined} data-here={cur === linkHref(d.link) ? '1' : undefined}>
              <div className="shop-elek-tree-row">
                <Link link={d.link} root={root} go={go} onClick={onPick || undefined} className="shop-elek-tree-dept">{d.label}</Link>
                {kids.length > 0 && (
                  <button type="button" className="shop-elek-tree-toggle" aria-expanded={on} aria-controls={panel} onClick={() => setOpen(on ? null : d.id)}
                    aria-label={on ? tNLt`${d.label} inklappen` : tNLt`${d.label} uitklappen`}><ProIcon name="down" size={14} /></button>
                )}
              </div>
              {kids.length > 0 && (
                <ul id={panel} hidden={!on}>
                  {kids.map((k) => (
                    <li key={k.id || k.label} data-here={isIn(k.link, cur) ? '1' : undefined}>
                      <Link link={k.link} root={root} go={go} onClick={onPick || undefined}>{k.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      {loose.length > 0 && (
        <ul className="shop-elek-tree-loose">
          {loose.map((it) => (
            <li key={it.id || it.label}>
              {it.link ? <Link link={it.link} root={root} go={go} onClick={onPick || undefined} className={it.highlight ? 'shop-elek-sale' : undefined}>{it.label}</Link> : <span>{it.label}</span>}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

/** Sheet van onderen met de categorieboom (telefoon en tablet). Sluit met Escape, de knop of een tik ernaast. */
function CategorySheet({ menu, root, go, Link, close, accountLabel }) {
  const box = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    box.current?.querySelector('button, a')?.focus();
    const key = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab' || !box.current) return;
      const f = [...box.current.querySelectorAll('a[href], button:not([disabled])')].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    document.addEventListener('keydown', key);
    const html = document.documentElement; const was = html.style.overflow; html.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', key); html.style.overflow = was; prev?.focus?.(); };
  }, [close]);
  return (
    <div className="shop-elek-sheet-wrap">
      <button type="button" className="shop-elek-sheet-back" aria-label={tNL("Categorieën sluiten")} tabIndex={-1} onClick={close} />
      <div className="shop-elek-sheet" role="dialog" aria-modal="true" aria-labelledby="shop-elek-sheet-h" ref={box}>
        <div className="shop-elek-sheet-head">
          <span className="shop-elek-sheet-grip" aria-hidden="true" />
          <h2 id="shop-elek-sheet-h">{tNL("Categorieën")}</h2>
          <button type="button" onClick={close} aria-label={tNL("Sluiten")}><ProIcon name="close" size={20} /></button>
        </div>
        <div className="shop-elek-sheet-body">
          <CategoryTree menu={menu} root={root} go={go} Link={Link} onPick={close} idPrefix="sheet" />
          <div className="shop-elek-sheet-links">
            <a href={`${root}/account`} onClick={nav(go, '/account', close)}>{accountLabel || tNL("Inloggen")}</a>
            <a href={`${root}/verlanglijst`} onClick={nav(go, '/verlanglijst', close)}>{tNL("Favorieten")}</a>
            <a href={`${root}/bestelling`} onClick={nav(go, '/bestelling', close)}>{tNL("Bestelling volgen")}</a>
            <a href={`${root}/contact`} onClick={nav(go, '/contact', close)}>{tNL("Klantenservice")}</a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Zoeken ───────────────────────────────────────────────────────────────────
/**
 * Zoekveld met suggesties: zoektermen, merken en categorieën als regels, producten met foto, drie specificaties,
 * levertijd en prijs. Pijltjes omhoog en omlaag lopen door de suggesties, Escape sluit.
 */
export function ElekSearch({ api, go, money }) {
  const [q, setQ] = useState('');
  const [s, setS] = useState(null);
  const [act, setAct] = useState(-1);
  const wrap = useRef(null);
  const id = useId();
  const smal = useNarrow('(max-width: 560px)');
  useEffect(() => {
    if (!api || q.trim().length < 2) { setS(null); return undefined; }
    let alive = true;
    const t = setTimeout(() => api(`/suggest?q=${encodeURIComponent(q.trim())}`).then((d) => { if (alive) { setS(d); setAct(-1); } }).catch(() => {}), 180);
    return () => { alive = false; clearTimeout(t); };
  }, [api, q]);
  useEffect(() => {
    if (!s) return undefined;
    const out = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setS(null); };
    document.addEventListener('pointerdown', out);
    return () => document.removeEventListener('pointerdown', out);
  }, [s]);
  const products = (s?.products || []).slice(0, 5);
  const details = useElekDetails(api, products.map((p) => p.ref));
  const pick = (to) => { setS(null); setQ(''); go(to); };
  const options = s ? [
    ...(s.corrected_query ? [{ k: `c-${s.corrected_query}`, to: `/?q=${encodeURIComponent(s.corrected_query)}`, node: <span>{tNL("Bedoel je")} <b>{s.corrected_query}</b></span> }] : []),
    ...(s.queries || []).slice(0, 3).map((x) => ({ k: `q-${x}`, to: `/?q=${encodeURIComponent(x)}`, node: <span><ProIcon name="search" size={14} />{x}</span> })),
    ...(s.categories || []).slice(0, 3).map((c) => ({ k: `k-${c}`, to: `/?categorie=${encodeURIComponent(c)}`, node: <span><span className="shop-elek-sugg-kind">{tNL("Categorie")}</span>{String(c).split('>').pop().trim()}</span> })),
    ...(s.brands || []).slice(0, 2).map((b) => ({ k: `b-${b}`, to: `/?merk=${encodeURIComponent(b)}`, node: <span><span className="shop-elek-sugg-kind">{tNL("Merk")}</span>{b}</span> })),
    ...products.map((p) => {
      const d = details[p.ref];
      const ks = keySpecs(d?.attributes, 3);
      const when = deliveryText(d?.delivery);
      return { k: `p-${p.ref}`, to: productPath(p), product: true, node: (
        <span className="shop-elek-sugg-prod">
          <span className="shop-elek-sugg-img">{p.image && <img {...imgProps(p.image, 48)} alt="" width="48" height="48" />}</span>
          <span className="shop-elek-sugg-text">
            <span className="shop-elek-sugg-title">{p.title}</span>
            {ks.length > 0 && <span className="shop-elek-sugg-specs">{ks.map((x) => <span key={x.key}>{specText(x)}</span>)}</span>}
            {when && <span className="shop-elek-sugg-when">{when}</span>}
          </span>
          {p.price != null && <span className="shop-elek-sugg-price"><Vanaf p={p} />{money(p.price)}</span>}
        </span>
      ) };
    }),
    ...(s.total > products.length ? [{ k: 'all', to: `/?q=${encodeURIComponent(q.trim())}`, node: <b>{tNLt`Alle ${s.total} resultaten`}</b> }] : []),
  ] : [];
  const key = (e) => {
    if (!options.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setAct((a) => (a + 1) % options.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAct((a) => (a <= 0 ? options.length - 1 : a - 1)); }
    else if (e.key === 'Escape') { setS(null); }
    else if (e.key === 'Enter' && act >= 0) { e.preventDefault(); pick(options[act].to); }
  };
  const open = options.length > 0;
  return (
    <form role="search" className="shop-elek-search" ref={wrap} onSubmit={(e) => { e.preventDefault(); if (q.trim()) pick(`/?q=${encodeURIComponent(q.trim())}`); }}>
      <ProIcon name="search" size={19} />
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} aria-label={tNL("Zoeken")}
        placeholder={(nieuw() ? smal ? tNL("Zoek een product") : tNL("Zoek op product, merk of specificatie") : tNL("Zoek op product, merk of specificatie"))} role="combobox" aria-expanded={open} aria-controls={`${id}-list`} aria-autocomplete="list"
        aria-activedescendant={act >= 0 && open ? `${id}-o${act}` : undefined} enterKeyHint="search" autoComplete="off" />
      <button type="submit" className="shop-elek-search-go">{tNL("Zoeken")}</button>
      {open && (
        <ul className="shop-elek-sugg" role="listbox" id={`${id}-list`} aria-label={tNL("Suggesties")}>
          {options.map((o, i) => (
            <li key={o.k} id={`${id}-o${i}`} role="option" aria-selected={i === act} data-product={o.product ? '1' : undefined}
              onPointerDown={(e) => e.preventDefault()} onClick={() => pick(o.to)}>{o.node}</li>
          ))}
        </ul>
      )}
    </form>
  );
}

/**
 * Kop in de stijl Elektronica. Aantallen { compare, wishCount, cartCount, accountLabel } en api uit ShopLook.winkel.
 * menu: useMenuItems. search (het gewone zoekveld) wordt niet gebruikt: deze stijl heeft een eigen zoekveld.
 */
export function ElektronicaHeader({ theme, shop, root, go, menu, Link }) {
  useElektronicaFont(!nieuw());
  const look = useContext(ShopLook) || {};
  const counts = look.winkel || {};
  const [sheet, setSheet] = useState(false);
  const close = useCallback(() => setSheet(false), []);
  const logo = safeImg(theme.brand?.logo);
  const nCompare = counts.compare?.refs?.length || 0;
  const brand = (cls) => (
    <a href={root || '/'} onClick={nav(go, '/', close)} className={`shop-elek-brand ${cls}`}>
      {logo && <img data-shop-logo {...imgProps(logo, 240)} alt={theme.brand.logo_alt || shop.name} height={Number(theme.brand.logo_height) || 32} style={{ height: Number(theme.brand.logo_height) || 32 }} />}
      {(!logo || theme.brand.show_name) && <span>{shop.name}</span>}
    </a>
  );
  return (
    <>
      <aside className="shop-elek-rail" aria-label={tNL("Categorieën")}>
        {brand('shop-elek-brand--rail')}
        <CategoryTree menu={menu} root={root} go={go} Link={Link} />
        <div className="shop-elek-rail-service">
          <a href={`${root}/bestelling`} onClick={nav(go, '/bestelling')}>{tNL("Bestelling volgen")}</a>
          <a href={`${root}/retourneren`} onClick={nav(go, '/retourneren')}>{tNL("Retourneren")}</a>
          <a href={`${root}/contact`} onClick={nav(go, '/contact')}>{tNL("Klantenservice")}</a>
        </div>
      </aside>
      <header className="shop-elek-header" data-sticky={theme.layout?.sticky_header === false ? undefined : '1'}>
        <div className="shop-elek-headrow">
          {brand('shop-elek-brand--top')}
          <nav aria-label={tNL("Mijn winkel")} className="shop-elek-hbtns">
            <HeadButton to="/vergelijken" label={tNL("Vergelijken")} count={nCompare} root={root} go={go} className={nCompare ? '' : 'shop-elek-hide-sm'}><CompareIcon /></HeadButton>
            <HeadButton to="/verlanglijst" label={tNL("Favorieten")} icon="heart" count={counts.wishCount || 0} root={root} go={go} className="shop-elek-hide-md" />
            <HeadButton to="/account" label={counts.accountLabel || tNL("Inloggen")} icon="user" root={root} go={go} />
            <HeadButton to="/winkelwagen" label={tNL("Winkelwagen")} icon="bag" count={counts.cartCount || 0} root={root} go={go} />
          </nav>
        </div>
        <div className="shop-elek-searchrow">
          {(menu || []).length > 0 && (
            <button type="button" className="shop-elek-catbtn" aria-haspopup="dialog" aria-expanded={sheet} onClick={() => setSheet(true)}>
              <TreeIcon /><span>{tNL("Categorieën")}</span>
            </button>
          )}
          <ElekSearch api={counts.api} go={go} money={look.money || ((n) => String(n))} />
        </div>
      </header>
      {sheet && <CategorySheet menu={menu} root={root} go={go} Link={Link} close={close} accountLabel={counts.accountLabel} />}
    </>
  );
}

// ── Categoriekop (categoriepagina) ───────────────────────────────────────────
/**
 * Kruimelpad, titel met aantal en de subcategorieën als vakken met aantallen. Zelfde gegevens als de gewone
 * categorienavigatie (trail uit de categorieboom); title: de paginatitel (categoryTitle in ShopPage).
 */
export function ElektronicaCategoryNav({ trail, kids, title, showTitle, showTrail = true, go, root = '' }) {
  const node = trail ? trail[trail.length - 1] : null;
  if (!node && !kids.length) return null;
  const href = (n) => `${root}/categorie/${nodeSlug(n)}`;
  const open = (n) => nav(go, `/categorie/${nodeSlug(n)}`);
  return (
    <div className="shop-elek-cathead">
      {trail && showTrail && (
        <nav aria-label={tNL("Kruimelpad")} className="shop-elek-crumbs">
          <a href={`${root}/producten`} onClick={nav(go, '/producten')}>{tNL("Alle producten")}</a>
          {trail.map((n, i) => (
            <React.Fragment key={n.path}>
              <span aria-hidden="true">/</span>
              {i === trail.length - 1 ? <span aria-current="page">{n.name}</span> : <a href={href(n)} onClick={open(n)}>{n.name}</a>}
            </React.Fragment>
          ))}
        </nav>
      )}
      {node && showTitle && (
        <div className="shop-elek-cattitle">
          <h1>{title}</h1>
          {node.count != null && <span className="shop-elek-mono">{aantalProducten(node.count)}</span>}
        </div>
      )}
      {kids.length > 0 && (
        <ul className="shop-elek-subcats" aria-label={tNL("Categorieën")}>
          {kids.map((k) => (
            <li key={k.path}>
              <a href={href(k)} onClick={open(k)}>
                <span>{k.name}</span>{k.count != null && <span className="shop-elek-mono">{k.count}</span>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ── Footer ───────────────────────────────────────────────────────────────────
/**
 * Footer in de stijl Elektronica: donker blok met de voordelen van de winkel (USP-balk van de homepage) als regel
 * bovenaan, daaronder contact en de kolommen, onderaan betaalmethoden, juridische regel en land/taal/valuta.
 * Zelfde gegevens als ProFooter (ShopFooter rekent ze uit).
 */
export function ElektronicaFooter({ theme, f, shop, info, cols, legal, ct, socialCol, root, go, before = null, settings = null, Link, payLabel = {}, socialLabel = {} }) {
  // Ook als de voordelenbalk op de homepage uit staat (deze stijl heeft bovenaan geen strook): de voordelen staan hier.
  const usp = (theme?.home?.sections || []).find((x) => x?.type === 'usp_bar');
  const usps = (usp?.settings?.items || []).map((x) => x?.text).filter(Boolean).slice(0, 4);
  const contact = [
    ct.phone && { label: tNL("Telefoon"), node: <a href={`tel:${String(ct.phone).replace(/[^0-9+]/g, '')}`}>{ct.phone}</a> },
    ct.email && { label: tNL("E-mail"), node: <a href={`mailto:${ct.email}`}>{ct.email}</a> },
    ct.hours && { label: tNL("Bereikbaar"), node: <span>{ct.hours}</span> },
    ct.address && { label: tNL("Adres"), node: <span style={{ whiteSpace: 'pre-line' }}>{ct.address}</span> },
  ].filter(Boolean);
  return (
    <footer className="shop-elek-footer">
      {before && <div className="shop-elek-footer-before">{before}</div>}
      {usps.length > 0 && (
        <ul className="shop-elek-footer-usps" aria-label={tNL("Voordelen")}>
          {usps.map((u) => <li key={u}><ProIcon name="check" size={15} />{u}</li>)}
        </ul>
      )}
      <div className="shop-elek-footer-main">
        <div className="shop-elek-footer-about">
          <p className="shop-elek-footer-name">{shop.name}</p>
          {f.about && <p>{f.about}</p>}
          {contact.length > 0 && (
            <address>
              {contact.map((c) => <div key={c.label}><span className="shop-elek-mono">{c.label}</span>{c.node}</div>)}
            </address>
          )}
        </div>
        {cols.map((c, i) => (
          <nav key={`${c.title}-${i}`} aria-label={c.title || tNL("Links")}>
            {c.title && <h2 className="shop-elek-mono">{c.title}</h2>}
            <ul>
              {(c.links || []).map((l) => <li key={l.id || l.label}>{l.href ? <a href={l.href}>{l.label}</a> : <Link link={l.link} root={root} go={go}>{l.label}</Link>}</li>)}
            </ul>
          </nav>
        ))}
        {socialCol && (
          <nav aria-label={tNL("Volg ons")}>
            <h2 className="shop-elek-mono">{tNL("Volg ons")}</h2>
            <ul>{f.social.map((s) => <li key={s.network}><a href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a></li>)}</ul>
          </nav>
        )}
      </div>
      <div className="shop-elek-footer-bottom">
        {f.payment_icons?.length > 0 && (
          <ul aria-label={tNL("Betaalmethoden")} className="shop-elek-pay">{f.payment_icons.map((p) => <li key={p}>{payLabel[p] || p}</li>)}</ul>
        )}
        <div className="shop-elek-legal">
          <span>{f.copyright || `© ${new Date().getFullYear()} ${shop.name}`}</span>
          {ct.kvk && <span>{tNL("KvK")} {ct.kvk}</span>}
          {ct.vat && <span>{tNL("Btw")} {ct.vat}</span>}
          {legal.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          {(f.legal?.extra || []).map((l) => <Link key={l.id || l.label} link={l.link} root={root} go={go}>{l.label}</Link>)}
          {f.legal?.returns && returnCheckText(info) ? <span>{returnCheckText(info)}</span> : null}
          <button type="button" onClick={() => window.dispatchEvent(new Event('nimbi:cookie-settings'))}>{tNL("Cookie-instellingen")}</button>
          {f.social?.length > 0 && !socialCol && f.social.map((s) => <a key={s.network} href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a>)}
        </div>
        {settings && <div role="group" aria-label={tNL("Land, taal en valuta")} className="shop-elek-footer-settings">{settings}</div>}
      </div>
    </footer>
  );
}
