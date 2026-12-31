// Producten in de stijl Elektronica (layout.card_style = 'elektronica'): geen raster met kaarten maar een lijst.
// Elke regel: foto op een lichtgrijze plaat, merk, naam, drie kernspecificaties, voorraad met levertijd, prijs en een
// vinkje Vergelijk (werkt met de vergelijkbalk van de winkel). In een overzicht met filters (Catalog geeft onPick mee)
// staat erboven een schakelaar Lijst of Tabel; de tabel zet de specificaties in kolommen en sorteert per kolom.
// Specificaties en levertijd komen uit elektronicaData.js (één verzoek voor de hele lijst). Opmaak: elektronicaCss.js.

import React, { useContext, useState } from 'react';
import { fotoSoort } from './fotoSoort';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ShopLook, cardBadges, stockState, stockLabel, productImg } from './proKit';
import { keySpecs, variantLine, tableColumns, specValue, sortRows, specText, imgProps } from './elektronicaKit';
import { useElekDetails, useDetailsWait } from './elektronicaData';
import { deliveryText } from '../levering';
import { productPath } from '../productPath';
import { kies, nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel

const VIEW_KEY = 'nimbi-elek-weergave';
const readView = () => { try { return window.localStorage.getItem(VIEW_KEY) === 'tabel' ? 'tabel' : 'lijst'; } catch { return 'lijst'; } };
const saveView = (v) => { try { window.localStorage.setItem(VIEW_KEY, v); } catch { /* geen opslag */ } };

const isSale = (p) => !!(p.list_price && Number(p.list_price) > Number(p.price || 0));
/** Voorraad en levertijd in één regel: "Op voorraad, bezorgd op do 24 dec". */
export function stockLine(p, delivery) {
  const st = stockState(p);
  const when = st !== 'out' ? deliveryText(delivery) : null;
  return { st, label: stockLabel(st), when };
}

function opener(go, to, onPick, p, i) {
  return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); if (onPick) onPick(p, i); go(to); };
}

export function CompareBox({ p, compare, compact = false }) {
  if (!compare) return null;
  const picked = compare.refs.includes(p.ref);
  const full = !picked && compare.refs.length >= 4;
  return (
    <label className="shop-elek-cmp" data-on={picked ? '1' : '0'} title={full ? tNL("Je vergelijkt al vier producten") : undefined}>
      <input type="checkbox" checked={picked} disabled={full} onChange={() => compare.toggle(p.ref)} aria-label={tNLt`${p.title} vergelijken`} />
      <span aria-hidden="true" className={compact ? 'shop-sr-only' : undefined}>{tNL("Vergelijk")}</span>
    </label>
  );
}

export function Price({ p, money }) {
  const sale = isSale(p);
  return (
    <div className="shop-elek-price">
      {Number(p.price_max) > Number(p.price) + 0.004 && <span className="shop-elek-from">{tNL("vanaf")}</span>}
      <span className={`shop-elek-amount${sale ? ' shop-elek-amount--sale' : ''}`}>{money(p.price)}</span>
      {sale && <s className="shop-elek-old"><span className="shop-sr-only">{tNL("Oude prijs")} </span>{money(p.list_price)}</s>}
    </div>
  );
}

function Stock({ p, delivery }) {
  const { st, label, when } = stockLine(p, delivery);
  return (
    <span className="shop-elek-stock" data-state={st}>
      <span className="shop-elek-led" aria-hidden="true" />
      <span>{label}{when && <span className="shop-elek-when">{when}</span>}</span>
    </span>
  );
}

/** Eén lijstregel. rank: plaats in een toplijst (1, 2, 3) of null. */
export function ElekRow({ p, i, go, onPick, root, money, compare, detail, rank = null, specs = 3, headingLevel = null }) {
  const img = productImg(p.image);
  const to = productPath(p);
  const badges = cardBadges(p).filter((b) => b.kind !== 'new' && b.kind !== 'sale' && b.kind !== 'low_stock');
  const ks = keySpecs(detail?.attributes, specs);
  const line = variantLine(p);
  const blad = nieuw() && onPick && rank == null ? keySpecs(detail?.attributes, 6) : []; // overzicht op een breed scherm: specificaties in twee kolommen
  const T = headingLevel || 'span';
  return (
    <article className="shop-elek-row" data-rank={rank || undefined}>
      {rank != null && <span className="shop-elek-rank" aria-label={tNLt`Plaats ${rank}`}>{rank}</span>}
      <a className="shop-elek-row-media" href={`${root}${to}`} onClick={opener(go, to, onPick, p, i)} tabIndex={-1} aria-hidden="true">
        {img && <img onLoad={nieuw() ? fotoSoort : undefined} {...imgProps(img, kies(160, 320))} alt="" loading="lazy" width="160" height="160" />}
      </a>
      <div className="shop-elek-row-main">
        {p.brand && <span className="shop-elek-row-brand">{p.brand}</span>}
        <T className="shop-elek-row-title"><a href={`${root}${to}`} onClick={opener(go, to, onPick, p, i)}>{p.title}</a></T>
        {ks.length > 0 && (
          <ul className="shop-elek-row-specs" aria-label={tNL("Kernspecificaties")}>
            {ks.map((s) => { const t = specText(s); return <li key={s.key}>{t === s.value && <span className="shop-sr-only">{s.label}: </span>}{t}</li>; })}
          </ul>
        )}
        {line && !ks.length && <span className="shop-elek-row-variants">{line}</span>}
        {badges.length > 0 && <span className="shop-elek-row-tags">{badges.map((b) => <span key={b.kind}>{b.label}</span>)}</span>}
      </div>
      {blad.length > 2 && <dl className="shop-elek-row-blad">{blad.map((x) => <div key={x.key}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl>}
      <div className="shop-elek-row-side">
        <Price p={p} money={money} />
        <Stock p={p} delivery={detail?.delivery} />
        <CompareBox p={p} compare={compare} />
      </div>
    </article>
  );
}

/** Tabel: product, de meest voorkomende specificaties, levertijd en prijs; sorteren met een klik op de kolomkop. */
export function ElekTable({ items, details, go, onPick, root, money, compare }) {
  const cols = tableColumns(items, details, 4);
  const [sort, setSort] = useState(null); // { col, dir }
  const getter = (col) => (p) => (col === '__price' ? Number(p.price) : specValue(details?.[p.ref]?.attributes, col));
  const rows = sort ? sortRows(items, getter(sort.col), sort.dir).map((p) => ({ p, i: items.indexOf(p) })) : items.map((p, i) => ({ p, i }));
  const head = (col, label) => {
    const on = sort?.col === col;
    return (
      <th scope="col" aria-sort={on ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}>
        <button type="button" onClick={() => setSort(on ? { col, dir: -sort.dir } : { col, dir: 1 })}>
          {label}<span className="shop-elek-sorticon" aria-hidden="true">{on ? (sort.dir > 0 ? '\u2191' : '\u2193') : '\u2195'}</span>
        </button>
      </th>
    );
  };
  return (
    <div className="shop-elek-tablewrap" role="region" aria-label={tNL("Producten als tabel")} tabIndex={0}>
      <table className="shop-elek-table">
        <thead>
          <tr>
            <th scope="col">{tNL("Product")}</th>
            {cols.map((c) => <React.Fragment key={c.norm}>{head(c.norm, c.label)}</React.Fragment>)}
            <th scope="col">{tNL("Levering")}</th>
            {head('__price', tNL("Prijs"))}
            {compare && <th scope="col"><span className="shop-sr-only">{tNL("Vergelijk")}</span></th>}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ p, i }) => {
            const to = productPath(p);
            const img = productImg(p.image);
            const d = details?.[p.ref];
            return (
              <tr key={p.ref}>
                <th scope="row">
                  <a href={`${root}${to}`} onClick={opener(go, to, onPick, p, i)} className="shop-elek-table-prod">
                    <span className="shop-elek-table-img">{img && <img {...imgProps(img, 56)} alt="" loading="lazy" width="56" height="56" />}</span>
                    <span>{p.brand && <span className="shop-elek-row-brand">{p.brand}</span>}<span className="shop-elek-table-title">{p.title}</span></span>
                  </a>
                </th>
                {cols.map((c) => <td key={c.norm}>{specValue(d?.attributes, c.norm) || <span aria-label={tNL("Onbekend")}>-</span>}</td>)}
                <td><Stock p={p} delivery={d?.delivery} /></td>
                <td><Price p={p} money={money} /></td>
                {compare && <td><CompareBox p={p} compare={compare} compact /></td>}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Zelfde props als ProductGrid in ShopPage. compare en api uit de winkel via ShopLook.winkel. */
export function ElektronicaProductGrid({ items, go, onPick = null, rankFrom = null, headingLevel = null }) {
  const look = useContext(ShopLook);
  const { root = '', money } = look;
  const compare = look.winkel?.compare || null;
  const api = look.winkel?.api;
  const refs = (items || []).map((p) => p.ref);
  const details = useElekDetails(api, refs);
  const wait = useDetailsWait(details, api ? refs : []);
  const listing = !!onPick && (items || []).length > 1; // overzicht met filters: schakelaar Lijst of Tabel
  const [view, setView] = useState(readView);
  const pick = (v) => { setView(v); saveView(v); };
  const table = listing && view === 'tabel';
  return (
    <div className="shop-elek-results" data-elek-list="1" data-elek-wait={wait ? '' : undefined}>
      {listing && (
        <div className="shop-elek-viewswitch" role="group" aria-label={tNL("Weergave")}>
          <button type="button" aria-pressed={!table} onClick={() => pick('lijst')}>{tNL("Lijst")}</button>
          <button type="button" aria-pressed={table} onClick={() => pick('tabel')}>{tNL("Tabel")}</button>
        </div>
      )}
      {table ? <ElekTable items={items} details={details} go={go} onPick={onPick} root={root} money={money} compare={compare} /> : (
        <div className="shop-elek-rows">
          {(items || []).map((p, i) => <ElekRow key={p.ref} p={p} i={i} go={go} onPick={onPick} root={root} money={money} compare={compare}
            detail={details[p.ref]} rank={rankFrom != null ? rankFrom + i : null} headingLevel={headingLevel} />)}
        </div>
      )}
    </div>
  );
}
