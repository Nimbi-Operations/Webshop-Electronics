// Stijl Elektronica: specificaties en levertijd bij een lijst producten. De productlijst van de winkel (/products)
// geeft geen kenmerken mee; die komen hier in één Storefront GraphQL-verzoek voor de hele lijst (product per ref, met
// aliassen), hoogstens 24 per verzoek. Gedeelde cache per winkel (storeData.loadOnce), dus een product dat al geladen
// is, wordt niet opnieuw gevraagd.

import { useEffect, useState } from 'react';
import { gql } from './catalogusKit';
import { loadOnce } from './storeData';

const CHUNK = 24;
const FIELDS = 'ref attributes delivery { kind text from until cutoff orderWithinMinutes }';

/** Levering uit GraphQL in de vorm van de REST-API (levering.js deliveryText leest order_within_minutes). */
export function deliveryFromGql(d) {
  if (!d || typeof d !== 'object') return null;
  return { kind: d.kind, text: d.text, from: d.from, until: d.until, cutoff: d.cutoff, order_within_minutes: d.orderWithinMinutes ?? null };
}

/** Query met aliassen voor deze refs: { query, variables }. Los te testen. */
export function detailsQuery(refs) {
  const vars = refs.map((_, i) => `$r${i}: ID!`).join(', ');
  const body = refs.map((_, i) => `p${i}: product(ref: $r${i}) { ${FIELDS} }`).join(' ');
  return { query: `query ElekDetails(${vars}) { ${body} }`, variables: Object.fromEntries(refs.map((r, i) => [`r${i}`, String(r)])) };
}

async function loadChunk(api, refs) {
  const { query, variables } = detailsQuery(refs);
  const d = await gql(api, query, variables);
  const out = {};
  refs.forEach((r, i) => {
    const x = d?.[`p${i}`];
    if (x) out[r] = { attributes: x.attributes || {}, delivery: deliveryFromGql(x.delivery) };
  });
  return out;
}

/**
 * { ref: { attributes, delivery } } voor deze producten; leeg zolang het laadt of als het niet lukt (de lijst werkt
 * dan gewoon zonder specificaties).
 */
export function useElekDetails(api, refs) {
  const list = [...new Set((refs || []).filter(Boolean).map(String))];
  const key = list.join(',');
  const [map, setMap] = useState({});
  useEffect(() => {
    if (!api || !list.length) return undefined;
    let alive = true;
    const chunks = [];
    for (let i = 0; i < list.length; i += CHUNK) chunks.push(list.slice(i, i + CHUNK));
    // Elke gevraagde ref krijgt een waarde (null = geen gegevens), zodat een lijst weet wanneer het laden klaar is.
    const all = (got) => Object.fromEntries(list.map((r) => [r, got[r] || null]));
    Promise.all(chunks.map((c) => loadOnce(api, `elek-details|${c.join(',')}`, () => loadChunk(api, c))))
      .then((parts) => { if (alive) setMap(all(Object.assign({}, ...parts.filter(Boolean)))); })
      .catch(() => { if (alive) setMap(all({})); });
    return () => { alive = false; };
  }, [api, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return map;
}

/**
 * Zolang de specificaties van deze lijst nog laden (hoogstens `ms`): true. Een lijst houdt zich dan onzichtbaar en
 * verschijnt in een keer compleet, zodat de regels niet verspringen als de specificaties binnenkomen.
 */
export function useDetailsWait(details, refs, ms = 2500) {
  const waiting = (refs || []).some((r) => details?.[r] === undefined);
  const [late, setLate] = useState(false);
  useEffect(() => {
    if (!waiting) return undefined;
    const t = setTimeout(() => setLate(true), ms);
    return () => clearTimeout(t);
  }, [waiting, ms]);
  return waiting && !late;
}
