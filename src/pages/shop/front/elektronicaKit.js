// Stijl Elektronica (preset elektronica): pure hulpjes voor de productkaart, de productpagina en de specificatietabel.
// Geen API-verzoeken en geen DOM, los te testen (ElektronicaSections.test.jsx). Specificaties komen uit de kenmerken
// van het product (feed of handmatig): een sleutel met een punt ("scherm.diagonaal") hoort bij de groep vóór de punt,
// een bekende platte sleutel ("schermdiagonaal") bij de groep uit SPEC_GROUPS, de rest bij Overige kenmerken.

import { tNL, tNLt } from '../../../i18n/tNL';
import { shownAttributes, attrLabel, attrValue } from './ProProduct';
import { tShop } from './shopTexts';

export { usesElektronica } from './elektronicaCss';

// Groepen in de specificatietabel, in deze volgorde. Sleutels in kleine letters, zonder spaties.
export const SPEC_GROUPS = [
  ['Scherm', ['schermdiagonaal', 'resolutie', 'schermtype', 'verversingssnelheid', 'helderheid']],
  ['Prestaties', ['processor', 'werkgeheugen', 'opslag', 'besturingssysteem', 'videokaart']],
  ['Camera', ['camera_achter', 'camera_voor']],
  ['Accu en opladen', ['accuduur', 'accucapaciteit', 'snelladen', 'draadloos_laden']],
  ['Verbinding', ['aansluitingen', 'bluetooth', 'wifi', 'mobiel_netwerk', 'nfc']],
  ['Geluid', ['draagwijze', 'ruisonderdrukking', 'driver', 'frequentiebereik', 'microfoon', 'vermogen']],
  ['Slim huis', ['protocol', 'werkt_met', 'voeding', 'sensor']],
  ['Algemeen', ['afmetingen', 'gewicht', 'materiaal', 'waterbestendigheid', 'energieklasse', 'garantie', 'in_de_doos']],
];
const GROUP_OF = new Map(SPEC_GROUPS.flatMap(([g, keys]) => keys.map((k) => [k, g])));
const ORDER_OF = new Map(SPEC_GROUPS.flatMap(([, keys]) => keys).map((k, i) => [k, i]));
const norm = (k) => String(k || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
// Redactionele kenmerken: plus- en minpunten en waar een product sterk in is. Die staan niet in de specificatietabel.
const EDITORIAL = new Set(['pluspunten', 'minpunten', 'sterk_in']);
const specAttributes = (attrs) => shownAttributes(attrs).filter(([k]) => !EDITORIAL.has(norm(String(k).split('.').pop())));
// Groepsnamen via tNL (zelfde woorden als hierboven), zodat ze vertaald worden.
const groupName = (g) => ({ Scherm: tNL("Scherm"), Prestaties: tNL("Prestaties"), Camera: tNL("Camera"), 'Accu en opladen': tNL("Accu en opladen"),
  Verbinding: tNL("Verbinding"), Geluid: tNL("Geluid"), 'Slim huis': tNL("Slim huis"), Algemeen: tNL("Algemeen") })[g] || tShop(g);
// Bekende sleutels met een nettere naam dan de sleutel zelf ("camera_achter" → "Camera achterkant").
const NICE = () => ({ camera_achter: tNL("Camera achterkant"), camera_voor: tNL("Camera voorkant"), mobiel_netwerk: tNL("Mobiel netwerk"), nfc: 'NFC',
  draadloos_laden: tNL("Draadloos laden"), werkt_met: tNL("Werkt met"), in_de_doos: tNL("In de doos"), wifi: 'Wifi' });
/** Naam van een specificatie: een bekende sleutel netjes, anders zoals de andere stijlen (attrLabel). */
export function specLabel(key) {
  const n = norm(String(key || '').split('.').pop());
  return NICE()[n] || attrLabel(key);
}

/**
 * Specificaties gegroepeerd: [{ group, rows: [{ key, label, value }] }]. Groepen in de vaste volgorde, daarna eigen
 * groepen (sleutel met punt), Overige kenmerken als laatste. Lege of interne kenmerken vallen weg (shownAttributes).
 */
export function specGroups(attrs) {
  const groups = new Map();
  const add = (g, row) => { if (!groups.has(g)) groups.set(g, []); groups.get(g).push(row); };
  for (const [k, v] of specAttributes(attrs)) {
    const key = String(k);
    const dot = key.indexOf('.');
    const own = dot > 0 ? key.slice(0, dot).trim() : null;
    const g = own ? own.charAt(0).toUpperCase() + own.slice(1) : (GROUP_OF.get(norm(key)) || '__rest');
    add(g, { key, label: specLabel(key), value: attrValue(v), order: ORDER_OF.get(norm(key)) ?? 999 });
  }
  const fixed = SPEC_GROUPS.map(([g]) => g);
  const names = [...groups.keys()].sort((a, b) => {
    const ia = a === '__rest' ? 1e4 : fixed.indexOf(a) >= 0 ? fixed.indexOf(a) : 1e3;
    const ib = b === '__rest' ? 1e4 : fixed.indexOf(b) >= 0 ? fixed.indexOf(b) : 1e3;
    return ia - ib || a.localeCompare(b);
  });
  return names.map((g) => ({
    group: g === '__rest' ? tNL("Overige kenmerken") : groupName(g),
    rows: groups.get(g).sort((a, b) => a.order - b.order).map(({ key, label, value }) => ({ key, label, value })),
  }));
}

// Kernspecificaties bovenaan de productpagina: deze sleutels eerst (wat een koper het eerst wil weten).
const KEY_FIRST = ['schermdiagonaal', 'opslag', 'werkgeheugen', 'processor', 'resolutie', 'ruisonderdrukking', 'accuduur', 'draagwijze', 'vermogen',
  'protocol', 'accucapaciteit', 'snelladen', 'aansluitingen', 'verversingssnelheid', 'waterbestendigheid', 'gewicht'];
/** Hoogstens n korte specificaties voor de rij onder de titel: [{ key, label, value }]. */
export function keySpecs(attrs, n = 4) {
  const list = specAttributes(attrs).filter(([, v]) => String(v).length <= 32);
  const rank = (k) => { const i = KEY_FIRST.indexOf(norm(String(k).split('.').pop())); return i < 0 ? 100 : i; };
  return list.sort((a, b) => rank(a[0]) - rank(b[0])).slice(0, n).map(([k, v]) => ({ key: k, label: specLabel(k), value: attrValue(v) }));
}

/**
 * Wat de "maat" van een elektronicaproduct is, uit de waarden: opslag (GB/TB), schermmaat (inch), lengte (m),
 * aantal (stuks), anders Uitvoering. Voor het label boven de keuzeknoppen.
 */
export function variantKind(sizes) {
  const list = (sizes || []).map((s) => String(s || '').trim()).filter(Boolean);
  if (!list.length) return null;
  const all = (re) => list.every((s) => re.test(s));
  if (all(/\b\d+(?:[.,]\d+)?\s*(GB|TB)\b/i)) return tNL("Opslag");
  if (all(/\d\s*(inch|")$/i)) return tNL("Schermmaat");
  if (all(/^\d+(?:[.,]\d+)?\s*m$/i)) return tNL("Lengte");
  if (all(/\bstuks?\b/i)) return tNL("Aantal");
  return tNL("Uitvoering");
}

/** Korte regel over de uitvoeringen op de kaart: "128 GB of 256 GB", "3 uitvoeringen", "3 kleuren". Leeg → null. */
export function variantLine(p) {
  const sizes = [...new Set((p?.sizes || []).map((s) => String(s || '').trim()).filter(Boolean))];
  const colors = [...new Set((p?.colors || []).filter(Boolean))];
  const parts = [];
  if (sizes.length === 2) parts.push(tNLt`${sizes[0]} of ${sizes[1]}`);
  else if (sizes.length > 2) parts.push(tNLt`${sizes.length} uitvoeringen`);
  else if (sizes.length === 1 && /\d/.test(sizes[0])) parts.push(sizes[0]);
  if (colors.length > 1) parts.push(tNLt`${colors.length} kleuren`);
  return parts.length ? parts.join(', ') : null;
}

/** Garantie uit de kenmerken ("2 jaar"), anders null. */
export function warrantyOf(attrs) {
  const hit = shownAttributes(attrs).find(([k]) => norm(String(k).split('.').pop()) === 'garantie');
  return hit ? attrValue(hit[1]) : null;
}

/** Wat er in de doos zit (kenmerk in_de_doos, komma's als scheiding): ["Telefoon", "Usb-c-kabel"], anders []. */
export function inTheBox(attrs) {
  const hit = shownAttributes(attrs).find(([k]) => norm(String(k).split('.').pop()) === 'in_de_doos');
  if (!hit) return [];
  return [...new Set(String(attrValue(hit[1])).split(/[,;]/).map((x) => x.trim()).filter(Boolean).map((x) => x.charAt(0).toUpperCase() + x.slice(1)))].slice(0, 12);
}

/** Prijsverschil van een uitvoering ten opzichte van de goedkoopste: "+ € 70,00" of null. */
export function priceDelta(variant, variants, money) {
  const prices = (variants || []).map((v) => Number(v?.price)).filter((n) => Number.isFinite(n));
  if (!prices.length || variant?.price == null) return null;
  const d = Number(variant.price) - Math.min(...prices);
  return d > 0.004 ? `+ ${money(d)}` : null;
}

/** Lijst uit een kenmerk met puntkomma's of verticale strepen als scheiding ("Lange accuduur; Licht"), anders []. */
function listOf(attrs, key) {
  const hit = Object.entries(attrs || {}).find(([k]) => norm(String(k).split('.').pop()) === key);
  if (!hit || hit[1] == null || typeof hit[1] === 'object') return [];
  return [...new Set(String(hit[1]).split(/[;|]/).map((x) => x.trim()).filter(Boolean))].slice(0, 6);
}
/** Plus- en minpunten van de winkel (kenmerken pluspunten en minpunten): { plus: [], min: [] }. */
export function prosCons(attrs) {
  return { plus: listOf(attrs, 'pluspunten'), min: listOf(attrs, 'minpunten') };
}
/** Waar een product sterk in is (kenmerk sterk_in), in kleine letters, voor de keuzehulp. */
export function strengths(attrs) {
  return listOf(attrs, 'sterk_in').map((x) => x.toLowerCase());
}

/** Eerste getal in een waarde ("Tot 14 uur" → 14, "7,6 inch" → 7.6), anders null. Voor sorteren in de tabel. */
export function numberIn(v) {
  const m = /-?\d+(?:[.,]\d+)?/.exec(String(v ?? '').replace(/(\d)\.(\d{3})\b/g, '$1$2'));
  return m ? Number(m[0].replace(',', '.')) : null;
}

/**
 * Kolommen voor de tabelweergave: de specificaties die bij de meeste producten voorkomen, in de volgorde van
 * KEY_FIRST, hoogstens n. details: { ref: { attributes } }. → [{ key, label }]
 */
export function tableColumns(items, details, n = 4) {
  const count = new Map();
  for (const p of items || []) {
    for (const [k, v] of specAttributes(details?.[p.ref]?.attributes)) {
      if (String(v).length > 40) continue;
      const key = norm(String(k).split('.').pop());
      const c = count.get(key) || { key: k, n: 0 };
      c.n += 1; count.set(key, c);
    }
  }
  const rank = (k) => { const i = KEY_FIRST.indexOf(k); return i < 0 ? 100 : i; };
  const min = Math.max(1, Math.ceil((items || []).length / 3));
  return [...count.entries()].filter(([, c]) => c.n >= min).sort((a, b) => rank(a[0]) - rank(b[0]) || b[1].n - a[1].n)
    .slice(0, n).map(([k, c]) => ({ key: c.key, norm: k, label: specLabel(c.key) }));
}
/** Waarde van een specificatie (genormaliseerde sleutel) uit de kenmerken, anders null. */
export function specValue(attrs, key) {
  const hit = specAttributes(attrs).find(([k]) => norm(String(k).split('.').pop()) === key);
  return hit ? attrValue(hit[1]) : null;
}
/** Rijen sorteren op een kolom: getallen op getal, de rest alfabetisch; lege waarden achteraan. */
export function sortRows(rows, get, dir = 1) {
  return [...rows].sort((a, b) => {
    const va = get(a); const vb = get(b);
    if (va == null || va === '') return 1;
    if (vb == null || vb === '') return -1;
    const na = numberIn(va); const nb = numberIn(vb);
    if (na != null && nb != null && na !== nb) return (na - nb) * dir;
    return String(va).localeCompare(String(vb), undefined, { numeric: true }) * dir;
  });
}

/** Aanbieding van de dag: elke dag een ander product uit de lijst, dezelfde voor iedereen op die dag. */
export function dealOfDay(items, date = new Date()) {
  const list = (items || []).filter((p) => p && p.in_stock !== false);
  if (!list.length) return null;
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return list[day % list.length];
}

/**
 * Keuzehulp: producten rangschikken op wat de klant het belangrijkst vindt (zachte voorkeur, sluit niets uit).
 * wants: kleine letters (bv. ["accuduur"]); details: { ref: { attributes } }. → [{ p, hits: [] }], beste eerst,
 * bij gelijke stand de volgorde van de winkel (populariteit).
 */
export function rankByWish(items, details, wants) {
  const w = (wants || []).map((x) => String(x).toLowerCase()).filter(Boolean);
  return (items || []).map((p, i) => {
    const has = strengths(details?.[p.ref]?.attributes);
    const hits = w.filter((x) => has.includes(x));
    return { p, hits, i };
  }).sort((a, b) => b.hits.length - a.hits.length || a.i - b.i).map(({ p, hits }) => ({ p, hits }));
}

/** Korte specificatie in een lijst: alleen de waarde, behalve bij ja of nee ("Ruisonderdrukking: nee"). */
export function specText(x) {
  const v = String(x?.value ?? '');
  return /^(ja|nee)\b/i.test(v) ? `${x.label}: ${v.charAt(0).toLowerCase()}${v.slice(1)}` : v;
}

// Filters in het overzicht: per soort product de specificaties waarop een koper kiest, vooraan in de filterbalk.
// Een categorie die hier niet in staat (of de hele catalogus) houdt alle filterbare kenmerken.
const SPEC_FILTERS = [
  [/\b(telefoons?|smartphones?|mobiel)\b/i, ['werkgeheugen', 'schermtype', 'verversingssnelheid', 'mobiel_netwerk']],
  [/laptop|tablet|computer/i, ['werkgeheugen', 'videokaart', 'schermtype', 'verversingssnelheid', 'mobiel_netwerk', 'wifi']],
  [/koptelefoon|oordop|audio|speaker/i, ['draagwijze', 'ruisonderdrukking', 'wifi']],
  [/televisie|\btv\b|tv's/i, ['schermtype', 'verversingssnelheid', 'energieklasse']],
  [/smart home|slim|verlichting|klimaat|beveiliging/i, ['protocol', 'wifi', 'energieklasse']],
  [/hoes|screenprotector|kabel|lader|accessoire|houder|powerbank/i, []], // geen specificatie die hier telt
];
export function specFilters(attrs, category) {
  const list = Array.isArray(attrs) ? attrs : [];
  // Meest specifieke deel eerst: "Audio > Koptelefoons" is audio, ook al staat er "telefoon" in.
  const parts = String(category || '').split('>').map((x) => x.trim()).filter(Boolean).reverse();
  const hit = parts.map((part) => SPEC_FILTERS.find(([re]) => re.test(part))).find(Boolean);
  if (!hit) return list;
  const order = hit[1];
  return list.filter((a) => order.includes(a.key)).sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
}
/** Haakje voor de filterbalk van de catalogus (ShopPage leest look.winkel.filters). "Maat" heet hier Uitvoering. */
export const elekFilters = {
  specsFirst: true,
  attrs: specFilters,
  label: (f) => (f?.key === 'size' && f.label === 'Maat' ? { ...f, label: tNL("Uitvoering") } : null),
};

// ── Beeldmaten ───────────────────────────────────────────────────────────────
// Eigen beelden (/api/files/<sleutel>) bestaan ook verkleind als /api/beeld/<breedte>/<sleutel>, alleen in deze
// breedtes. Beelden van elders blijven zoals ze zijn.
export const IMG_WIDTHS = [160, 320, 480, 640, 960, 1280, 1920];
const OWN_IMG = /^(.*?)\/api\/files\/([^?#]+)$/;
export function sizedSrc(url, w) {
  const m = OWN_IMG.exec(String(url || ''));
  return m ? `/api/beeld/${w}/${m[2]}` : (url || undefined);
}
export function srcSetOf(url, max = 1920) {
  if (!OWN_IMG.test(String(url || ''))) return undefined;
  return IMG_WIDTHS.filter((w) => w <= max).map((w) => `${sizedSrc(url, w)} ${w}w`).join(', ');
}
/**
 * src, srcSet en sizes voor een beeld dat op het scherm hoogstens `px` CSS-pixels breed is. Kleinste bestand als
 * src (twee keer de maat voor scherpe schermen), de browser kiest uit srcSet.
 */
export function imgProps(url, px) {
  const own = OWN_IMG.test(String(url || ''));
  if (!own) return { src: url || undefined };
  const fit = IMG_WIDTHS.find((w) => w >= px * 2) || IMG_WIDTHS[IMG_WIDTHS.length - 1];
  return { src: sizedSrc(url, fit), srcSet: srcSetOf(url, Math.max(fit, IMG_WIDTHS.find((w) => w >= px * 3) || 1920)), sizes: `${px}px` };
}
