// Opmaak van de stijl Elektronica (preset elektronica). Alleen klassen met shop-elek-, plus een paar regels voor
// gedeelde onderdelen (filters in een overzicht, vergelijkbalk, vergelijkpagina, widgetrijen) die alleen meekomen als
// het thema een Elektronica-variant gebruikt (themeKit: usesElektronica). Kleuren via de themavariabelen, zodat de
// winkelier ze kan aanpassen. Cijfers en specificaties in dezelfde letter, met cijfers van gelijke breedte.

import { vormWaarden } from './vormCss';

/** Gebruikt het thema een variant van de stijl Elektronica (kop, kaart, productpagina, categoriekop of footer)? */
const MONO = "'IBM Plex Mono', ui-monospace, 'Cascadia Code', Menlo, Consolas, monospace"; // cijfers in de vorige vorm
export const usesElektronica = (layout = {}) => ['header', 'card_style', 'product_page', 'category_header', 'footer'].some((k) => layout?.[k] === 'elektronica');

export function elektronicaCss(scope = '.nimbi-shop', nieuw = false) {
  const s = scope;
  const max = 'var(--shop-max,1280px)';
  return [
    ...(nieuw ? [`${s}{--elek-plate:color-mix(in srgb,var(--shop-surface) 100%,transparent);--elek-radius:10px;--elek-rail:248px}`, `${s} .shop-elek-mono{font-variant-numeric:tabular-nums}`] : [`${s}{--elek-mono:${MONO};--elek-plate:color-mix(in srgb,var(--shop-surface) 100%,transparent);--elek-radius:10px;--elek-rail:248px}`, `${s} .shop-elek-mono{font-family:var(--elek-mono);font-feature-settings:"zero" 0}`]),
    `${s} .shop-elek-textlink{color:var(--shop-text);font-size:14px;font-weight:600;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}`,
    `${s} .shop-elek-textlink:hover{color:var(--shop-accent)}`,
    `${s} .shop-elek-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 22px;border-radius:6px;background:var(--shop-accent);color:#fff;font-weight:600;font-size:15px;text-decoration:none;border:0;cursor:pointer}`,
    `${s} .shop-elek-btn:hover{filter:brightness(.92)}`,
    `${s} .shop-elek-ghost{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 14px;border:1px solid var(--shop-border);border-radius:6px;background:var(--shop-bg);color:var(--shop-text);font:inherit;font-size:14px;font-weight:500;cursor:pointer}`,
    `${s} .shop-elek-ghost:hover:not(:disabled){border-color:var(--shop-text)}${s} .shop-elek-ghost:disabled{opacity:.5;cursor:default}`,
    `${s} .shop-elek-ghost[aria-pressed="true"]{border-color:var(--shop-text);background:var(--shop-surface)}`,
    // ── Aankondiging
    ...(nieuw ? [`${s} .shop-elek-ann{position:relative;font-size:13px}`] : [`${s} .shop-elek-ann{position:relative;font-family:var(--elek-mono);font-size:12px;letter-spacing:.02em}`]),
    `${s} .shop-elek-ann ul{list-style:none;margin:0 auto;padding:7px 40px;max-width:${max};display:flex;justify-content:space-between;gap:24px}`,
    `${s} .shop-elek-ann li{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`,
    `${s} .shop-elek-ann button{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;cursor:pointer;padding:6px;display:flex}`,
    `@media (max-width:800px){${s} .shop-elek-ann ul{justify-content:center;padding:7px 36px}}`,
    // ── Kop en zijbalk
    // Zijbalk vanaf 1200 px: vast links, de hele winkel schuift ernaast (padding op de winkel, ook de footer).
    `${s} .shop-elek-rail{display:none}`,
    ...(nieuw ? [`@media (min-width:1200px){${s}:not(:has(.shop-kassakop)){padding-left:var(--elek-rail)}`
      + `${s} .shop-elek-rail{display:flex;flex-direction:column;position:fixed;left:0;top:0;bottom:0;width:var(--elek-rail);box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;`
      + `background:var(--shop-bg);border-right:1px solid var(--shop-border);z-index:31;padding:18px 0 20px;scrollbar-width:thin}`
      + `${s} .shop-elek-brand--top,${s} .shop-elek-catbtn{display:none!important}`
      + `${s} .shop-cmpbar{left:var(--elek-rail)!important}}`] : [`@media (min-width:1200px){${s}{padding-left:var(--elek-rail)}`
      + `${s} .shop-elek-rail{display:flex;flex-direction:column;position:fixed;left:0;top:0;bottom:0;width:var(--elek-rail);box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;`
      + `background:var(--shop-bg);border-right:1px solid var(--shop-border);z-index:31;padding:18px 0 20px;scrollbar-width:thin}`
      + `${s} .shop-elek-brand--top,${s} .shop-elek-catbtn{display:none!important}`
      + `${s} .shop-cmpbar{left:var(--elek-rail)!important}}`]),
    `${s} .shop-elek-brand{display:flex;align-items:center;gap:10px;color:var(--shop-text);text-decoration:none;font-family:var(--shop-font-heading);font-weight:800;font-size:21px;letter-spacing:-.03em;white-space:nowrap;min-width:0}`,
    `${s} .shop-elek-brand img{display:block;width:auto;max-width:100%;object-fit:contain;object-position:left center}`,
    `${s} .shop-elek-brand--rail{padding:4px 20px 18px;margin-bottom:6px;border-bottom:1px solid var(--shop-border)}${s} .shop-elek-brand--rail img{max-height:34px}`,
    `${s} .shop-elek-rail-service{margin-top:auto;display:grid;padding:16px 20px 0;border-top:1px solid var(--shop-border)}`,
    `${s} .shop-elek-rail-service a{display:flex;align-items:center;min-height:34px;color:var(--shop-muted);text-decoration:none;font-size:13.5px}${s} .shop-elek-rail-service a:hover{color:var(--shop-text)}`,
    // Categorieboom (zijbalk en sheet)
    `${s} .shop-elek-tree ul{list-style:none;margin:0;padding:0}`,
    `${s} .shop-elek-tree>ul{padding:6px 0}`,
    `${s} .shop-elek-tree-row{display:flex;align-items:center}`,
    `${s} .shop-elek-tree-dept{flex:1;min-width:0;display:flex;align-items:center;min-height:40px;padding:0 4px 0 20px;color:var(--shop-text);text-decoration:none;font-size:15px;font-weight:600}`,
    `${s} .shop-elek-tree-dept:hover{color:var(--shop-accent)}`,
    `${s} .shop-elek-tree-toggle{flex:0 0 auto;width:40px;height:40px;margin-right:8px;display:flex;align-items:center;justify-content:center;border:0;border-radius:6px;background:none;color:var(--shop-muted);cursor:pointer}`,
    `${s} .shop-elek-tree-toggle:hover{background:var(--shop-surface);color:var(--shop-text)}${s} .shop-elek-tree-toggle svg{transition:transform .15s ease}`,
    `${s} .shop-elek-tree li[data-open] .shop-elek-tree-toggle svg{transform:rotate(180deg)}`,
    `${s} .shop-elek-tree li ul{padding:0 0 8px 20px}`,
    `${s} .shop-elek-tree li ul a{display:flex;align-items:center;min-height:34px;padding:0 12px;border-left:1px solid var(--shop-border);color:var(--shop-muted);text-decoration:none;font-size:14px}`,
    `${s} .shop-elek-tree li ul a:hover{color:var(--shop-text);border-left-color:var(--shop-text)}`,
    `${s} .shop-elek-tree li ul li[data-here] a{color:var(--shop-text);font-weight:600;border-left:2px solid var(--shop-accent);padding-left:11px}`,
    `${s} .shop-elek-tree li[data-here] .shop-elek-tree-dept{color:var(--shop-accent)}`,
    `${s} .shop-elek-tree-loose{border-top:1px solid var(--shop-border);padding:8px 0!important}`,
    `${s} .shop-elek-tree-loose a,${s} .shop-elek-tree-loose span{display:flex;align-items:center;min-height:38px;padding:0 20px;color:var(--shop-text);text-decoration:none;font-size:14.5px;font-weight:500}`,
    `${s} .shop-elek-tree-loose a.shop-elek-sale{color:var(--shop-sale);font-weight:600}`,
    // Kop: telefoon en tablet twee regels (logo met knoppen, daaronder Categorieën en zoeken), groot scherm één regel.
    `${s} .shop-elek-header{top:0;z-index:30;background:var(--shop-bg);border-bottom:1px solid var(--shop-border)}${s} .shop-elek-header[data-sticky]{position:sticky}`,
    `${s} .shop-elek-headrow{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 12px 2px 16px}`,
    ...(nieuw ? [`${s} .shop-elek-searchrow{display:flex;gap:8px;align-items:center;padding:6px 16px 10px}`, `@media (min-width:1200px){${s} .shop-elek-header{display:flex;align-items:center;gap:24px;padding:14px 20px}${s} .shop-elek-searchrow{order:1;flex:1;padding:0;max-width:880px}`
      + `${s} .shop-elek-headrow{order:2;margin-left:auto;padding:0}}`] : [`${s} .shop-elek-searchrow{display:flex;gap:8px;align-items:center;padding:6px 12px 10px}`, `@media (min-width:1200px){${s} .shop-elek-header{display:flex;align-items:center;gap:24px;padding:14px 28px}${s} .shop-elek-searchrow{order:1;flex:1;padding:0;max-width:880px}`
      + `${s} .shop-elek-headrow{order:2;margin-left:auto;padding:0}}`]),
    `@media (min-width:801px) and (max-width:1199px){${s} .shop-elek-headrow{padding:12px 20px 4px}${s} .shop-elek-searchrow{padding:6px 20px 14px}}`,
    // Onder 1200 px blijft bij scrollen alleen de zoekrij staan. De header krijgt geen eigen vak (display:contents), zodat
    // de zoekrij plakt tegenover de hele winkel; de rij met naam en knoppen scrolt mee.
    `@media (max-width:1199px){${s} .shop-elek-header{display:contents}${s} .shop-elek-header[data-sticky]{position:static}`
      + `${s} .shop-elek-headrow{background:var(--shop-bg)}`
      + `${s} .shop-elek-searchrow{background:var(--shop-bg);border-bottom:1px solid var(--shop-border)}`
      + `${s} .shop-elek-header[data-sticky] .shop-elek-searchrow{position:sticky;top:0;z-index:30}}`,
    `@media (max-width:1199px) and (max-height:500px){${s} .shop-elek-searchrow{padding-top:4px;padding-bottom:4px}}`,
    `${s} .shop-elek-hbtns{display:flex;align-items:center;gap:2px}`,
    `${s} .shop-elek-hbtn{position:relative;display:inline-flex;align-items:center;gap:8px;min-height:44px;min-width:44px;justify-content:center;padding:0 10px;color:var(--shop-text);text-decoration:none;font-size:14px;font-weight:500;border-radius:8px}`,
    ...(nieuw ? [`${s} .shop-elek-hbtn:has(.shop-elek-count){gap:16px}${s} .shop-elek-hbtn:hover{background:var(--shop-surface)}`] : [`${s} .shop-elek-hbtn:hover{background:var(--shop-surface)}`]),
    `${s} .shop-elek-hbtn-icon{position:relative;display:inline-flex}`,
    `${s} .shop-elek-hbtn-label{max-width:110px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`,
    `${s} .shop-elek-count{position:absolute;top:-7px;right:-9px;min-width:18px;height:18px;padding:0 5px;box-sizing:border-box;border-radius:9px;background:var(--shop-accent);color:#fff;font-size:12px;font-weight:700;line-height:18px;text-align:center}`,
    `@media (max-width:1439px){${s} .shop-elek-hide-md{display:none!important}}`,
    `@media (max-width:800px){${s} .shop-elek-hide-sm{display:none!important}${s} .shop-elek-hbtn{padding:0 8px}`
      + `${s} .shop-elek-hbtn-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}${s} .shop-elek-brand{font-size:19px}${s} .shop-elek-brand img{max-height:28px}}`,
    `${s} .shop-elek-catbtn{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 14px;border:1px solid var(--shop-border);border-radius:8px;background:var(--shop-bg);color:var(--shop-text);font:inherit;font-size:14.5px;font-weight:600;cursor:pointer}`,
    `${s} .shop-elek-catbtn:hover{border-color:var(--shop-text)}`,
    `@media (max-width:420px){${s} .shop-elek-catbtn{width:48px;padding:0;justify-content:center}${s} .shop-elek-catbtn span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}`,
    // Zoekveld met suggesties
    `${s} .shop-elek-search{position:relative;flex:1;min-width:0;display:flex;align-items:center;gap:8px;height:48px;box-sizing:border-box;padding:0 4px 0 14px;border:1.5px solid var(--shop-text);border-radius:8px;background:var(--shop-bg);color:var(--shop-muted)}`,
    `${s} .shop-elek-search:focus-within{outline:2px solid var(--shop-accent);outline-offset:1px}`,
    `${s} .shop-elek-search input{flex:1;min-width:0;height:44px;min-height:44px;border:0;background:none;padding:0;font:inherit;font-size:16px;color:var(--shop-text);outline:none!important;-webkit-appearance:none;appearance:none}`,
    `${s} .shop-elek-search input::-webkit-search-cancel-button{cursor:pointer}`,
    `${s} .shop-elek-search-go{flex:0 0 auto;height:38px;padding:0 16px;border:0;border-radius:6px;background:var(--shop-primary);color:var(--shop-button-text);font:inherit;font-size:14px;font-weight:600;cursor:pointer}`,
    `@media (max-width:520px){${s} .shop-elek-search-go{display:none}}`,
    `${s} .shop-elek-sugg{position:absolute;top:calc(100% + 6px);left:-1.5px;right:-1.5px;margin:0;padding:6px;list-style:none;background:var(--shop-bg);border:1px solid var(--shop-border);border-radius:10px;`
      + `box-shadow:0 14px 36px rgba(18,22,28,.14);max-height:min(70vh,560px);overflow-y:auto;z-index:50;color:var(--shop-text)}`,
    `${s} .shop-elek-sugg li{display:flex;align-items:center;min-height:44px;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:14.5px}`,
    `${s} .shop-elek-sugg li>span{display:inline-flex;align-items:center;gap:8px;min-width:0;width:100%}`,
    `${s} .shop-elek-sugg li[aria-selected="true"],${s} .shop-elek-sugg li:hover{background:var(--shop-surface)}`,
    `${s} .shop-elek-sugg li[data-product]{border-top:1px solid var(--shop-border);border-radius:0;padding:10px}`,
    `${s} .shop-elek-sugg-kind{font-size:12px;color:var(--shop-muted);min-width:64px}`,
    `${s} .shop-elek-sugg-prod{display:grid!important;grid-template-columns:48px minmax(0,1fr) auto;gap:12px!important}`,
    `${s} .shop-elek-sugg-img{width:48px;height:48px;border-radius:6px;background:var(--elek-plate);overflow:hidden}`,
    `${s} .shop-elek-sugg-img img{width:100%;height:100%;object-fit:contain;padding:4px;box-sizing:border-box;mix-blend-mode:multiply}`,
    `${s} .shop-elek-sugg-text{display:flex;flex-direction:column;gap:2px;min-width:0}`,
    `${s} .shop-elek-sugg-title{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`,
    ...(nieuw ? [`${s} .shop-elek-sugg-specs,${s} .shop-elek-row-specs,${s} .shop-elek-top-specs{display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px;font-size:13px;color:var(--shop-muted);margin:0;padding:0;list-style:none}`] : [`${s} .shop-elek-sugg-specs,${s} .shop-elek-row-specs,${s} .shop-elek-top-specs{display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px;font-family:var(--elek-mono);font-size:12px;color:var(--shop-muted);margin:0;padding:0;list-style:none}`]),
    `${s} .shop-elek-sugg-when{font-size:12.5px;color:#1d6b3e}`,
    `${s} .shop-elek-sugg-price{font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}`,
    // Sheet met categorieën (onder 1200 px)
    `${s} .shop-elek-sheet-wrap{position:fixed;inset:0;z-index:70}`,
    `${s} .shop-elek-sheet-back{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:rgba(18,22,28,.45);cursor:default}`,
    `${s} .shop-elek-sheet{position:absolute;left:0;right:0;bottom:0;margin:0 auto;max-width:640px;max-height:84vh;display:flex;flex-direction:column;background:var(--shop-bg);color:var(--shop-text);`
      + `border-radius:16px 16px 0 0;box-shadow:0 -10px 40px rgba(18,22,28,.2);animation:shop-elek-up .22s ease-out}`,
    `@keyframes shop-elek-up{from{transform:translateY(24px);opacity:.6}to{transform:none;opacity:1}}`,
    `${s} .shop-elek-sheet-head{position:relative;display:flex;align-items:center;justify-content:space-between;padding:18px 8px 10px 20px;border-bottom:1px solid var(--shop-border)}`,
    `${s} .shop-elek-sheet-grip{position:absolute;left:50%;top:7px;width:40px;height:4px;margin-left:-20px;border-radius:2px;background:var(--shop-border)}`,
    `${s} .shop-elek-sheet-head h2{margin:0;font-size:18px}`,
    `${s} .shop-elek-sheet-head button{width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:0;background:none;color:var(--shop-text);cursor:pointer;border-radius:8px}`,
    `${s} .shop-elek-sheet-body{overflow-y:auto;overscroll-behavior:contain;padding:4px 0 calc(16px + env(safe-area-inset-bottom))}`,
    `${s} .shop-elek-sheet .shop-elek-tree-dept{min-height:48px;font-size:16px}${s} .shop-elek-sheet .shop-elek-tree-toggle{width:48px;height:48px}`,
    `${s} .shop-elek-sheet .shop-elek-tree li ul a{min-height:44px;font-size:15px}`,
    `${s} .shop-elek-sheet-links{display:grid;grid-template-columns:1fr 1fr;gap:0 12px;padding:10px 20px 0;border-top:1px solid var(--shop-border)}`,
    `${s} .shop-elek-sheet-links a{display:flex;align-items:center;min-height:44px;color:var(--shop-text);text-decoration:none;font-size:14.5px}`,
    // ── Producten als lijst
    `${s} .shop-elek-results{min-width:0}`,
    // Specificaties laden nog: de lijst blijft even onzichtbaar en verschijnt in een keer (geen verspringende regels).
    `${s} .shop-elek-results[data-elek-wait]>:not(.shop-elek-viewswitch){visibility:hidden}`,
    // De footer staat onder de vouw zolang de inhoud laadt, anders schuift hij weg als de lijst binnenkomt.
    `${s} main{min-height:100vh}`,
    // Melding testwinkel (alleen demo): een regel van vaste hoogte, zodat hij niet verspringt als het lettertype laadt.
    `${s} header.shop-elek-header+div:not([class]){height:26px;box-sizing:border-box;padding:0 12px!important;line-height:26px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12.5px!important}`,
    `${s} .shop-elek-rows{display:grid;border-top:1px solid var(--shop-border)}`,
    `${s} .shop-elek-row{position:relative;display:grid;grid-template-columns:${nieuw ? 184 : 124}px minmax(0,1fr) minmax(170px,210px);grid-template-areas:"media main side";gap:8px 24px;align-items:center;padding:16px 0;border-bottom:1px solid var(--shop-border)}`,
    `${s} .shop-elek-row[data-rank]{grid-template-columns:36px 124px minmax(0,1fr) minmax(170px,210px);grid-template-areas:"rank media main side"}`,
    `${s} .shop-elek-row:hover .shop-elek-row-title a{text-decoration:underline;text-underline-offset:3px}`,
    `${s} .shop-elek-row-media{grid-area:media;display:block;aspect-ratio:1/1;border-radius:8px;background:var(--elek-plate);overflow:hidden}`,
    `${s} .shop-elek-row-media img{display:block;width:100%;height:100%;box-sizing:border-box;padding:7%;object-fit:contain;mix-blend-mode:multiply}`,
    `${s} .shop-elek-row-main{grid-area:main;min-width:0;display:flex;flex-direction:column;gap:6px}`,
    ...(nieuw ? [`${s} .shop-elek-row-brand{display:block;font-size:13px;color:var(--shop-muted);text-decoration:none}`] : [`${s} .shop-elek-row-brand{display:block;font-family:var(--elek-mono);font-size:12px;color:var(--shop-muted);text-decoration:none}`]),
    `${s} .shop-elek-row-title{display:block;margin:0;font-size:16.5px;font-weight:600;line-height:1.3;letter-spacing:-.01em}`,
    `${s} .shop-elek-row-title a{color:var(--shop-text);text-decoration:none}`,
    `${s} .shop-elek-row-title a::after{content:"";position:absolute;inset:0;z-index:1}`,
    `${s} .shop-elek-row-title a:focus-visible{outline:none}${s} .shop-elek-row:focus-within{outline:2px solid var(--shop-accent);outline-offset:2px}`,
    `${s} .shop-elek-row-specs{font-size:12.5px;color:var(--shop-text)}`,
    `${s} .shop-elek-row-variants{font-size:13px;color:var(--shop-muted)}`,
    `${s} .shop-elek-row-tags span{display:inline-block;font-size:12px;font-weight:600;color:var(--shop-text);margin-right:10px}`,
    // Overzicht op een breed scherm: tussen naam en prijs de specificaties van het product, met hun naam erbij.
    ...(nieuw ? [`${s} .shop-elek-row-blad{display:none;margin:0}`,
      `${s} .shop-elek-results{container:elekrijen / inline-size}`,
      `@container elekrijen (min-width:820px){${s} .shop-elek-row:has(.shop-elek-row-blad){grid-template-columns:184px minmax(0,1fr) minmax(0,1.35fr) minmax(170px,190px);grid-template-areas:"media main blad side";gap:8px 28px}`
        + `${s} .shop-elek-row:has(.shop-elek-row-blad) .shop-elek-row-specs{display:none}`
        + `${s} .shop-elek-row-blad{grid-area:blad;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 24px;align-self:center}`
        + `${s} .shop-elek-row-blad dt{font-size:13px;color:var(--shop-muted)}${s} .shop-elek-row-blad dd{margin:1px 0 0;font-size:14px;font-weight:600;line-height:1.3;color:var(--shop-text)}}`] : []),
    `${s} .shop-elek-row-side{grid-area:side;display:flex;flex-direction:column;align-items:flex-end;gap:8px;text-align:right}`,
    `${s} .shop-elek-rank{grid-area:rank;font-family:var(--shop-font-heading);font-size:26px;font-weight:800;letter-spacing:-.04em;color:var(--shop-text);font-variant-numeric:tabular-nums;line-height:1}`,
    `${s} .shop-elek-price{display:flex;align-items:baseline;flex-wrap:wrap;justify-content:flex-end;gap:2px 8px}`,
    `${s} .shop-elek-from{font-size:12px;color:var(--shop-muted)}`,
    `${s} .shop-elek-amount{font-size:21px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}`,
    `${s} .shop-elek-amount--sale{color:var(--shop-sale)}`,
    `${s} .shop-elek-old{font-size:13px;color:var(--shop-muted);white-space:nowrap}`,
    `${s} .shop-elek-stock{display:inline-flex;align-items:baseline;gap:8px;font-size:13px;color:var(--shop-text);text-align:left}`,
    `${s} .shop-elek-stock>span:last-child{display:flex;flex-direction:column}`,
    `${s} .shop-elek-when{color:#1d6b3e;font-size:12.5px}`,
    `${s} .shop-elek-led{flex:0 0 auto;width:8px;height:8px;border-radius:50%;background:#1f8a4c;box-shadow:0 0 0 3px color-mix(in srgb,#1f8a4c 18%,transparent);transform:translateY(-1px)}`,
    `${s} .shop-elek-stock[data-state="low"] .shop-elek-led{background:#c77700;box-shadow:0 0 0 3px color-mix(in srgb,#c77700 18%,transparent)}`,
    `${s} .shop-elek-stock[data-state="out"]{color:var(--shop-muted)}${s} .shop-elek-stock[data-state="out"] .shop-elek-led{background:#9aa1ab;box-shadow:none}`,
    `${s} .shop-elek-cmp{position:relative;z-index:2;display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0 10px 0 8px;border:1px solid var(--shop-border);border-radius:6px;background:var(--shop-bg);font-size:13.5px;font-weight:500;color:var(--shop-text);cursor:pointer}`,
    `${s} .shop-elek-cmp:hover{border-color:var(--shop-text)}${s} .shop-elek-cmp[data-on="1"]{border-color:var(--shop-accent);background:color-mix(in srgb,var(--shop-accent) 6%,var(--shop-bg))}`,
    `${s} .shop-elek-cmp input{width:18px;height:18px;margin:0;accent-color:var(--shop-accent);cursor:pointer}`,
    `@media (max-width:640px){${s} .shop-elek-row{grid-template-columns:${nieuw ? 124 : 96}px minmax(0,1fr);grid-template-areas:"media main" "media side";gap:10px 14px;align-items:start;padding:14px 0}`
      + `${s} .shop-elek-row[data-rank]{grid-template-columns:26px 88px minmax(0,1fr);grid-template-areas:"rank media main" "rank media side"}${s} .shop-elek-rank{font-size:20px;padding-top:4px}`
      + `${s} .shop-elek-row-title{font-size:15px}${s} .shop-elek-row-specs{font-size:12px}`
      + `${s} .shop-elek-row-side{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;text-align:left;gap:6px 10px}${s} .shop-elek-price{justify-content:flex-start}`
      + `${s} .shop-elek-amount{font-size:18px}${s} .shop-elek-row-side .shop-elek-stock{grid-column:1/-1;grid-row:2}${s} .shop-elek-row-side .shop-elek-cmp{grid-column:2;grid-row:1}}`,
    // Lijst of tabel
    `${s} .shop-elek-viewswitch{display:inline-flex;margin:0 0 12px;padding:3px;border-radius:8px;background:var(--shop-surface)}`,
    `${s} .shop-elek-viewswitch button{min-height:38px;min-width:72px;padding:0 14px;border:0;border-radius:6px;background:none;color:var(--shop-muted);font:inherit;font-size:14px;font-weight:600;cursor:pointer}`,
    `${s} .shop-elek-viewswitch button[aria-pressed="true"]{background:var(--shop-bg);color:var(--shop-text);box-shadow:0 1px 2px rgba(18,22,28,.12)}`,
    `${s} .shop-elek-tablewrap{overflow-x:auto;border:1px solid var(--shop-border);border-radius:10px;-webkit-overflow-scrolling:touch}`,
    `${s} .shop-elek-tablewrap:focus-visible{outline:2px solid var(--shop-accent);outline-offset:2px}`,
    `${s} .shop-elek-table{width:100%;min-width:720px;border-collapse:collapse;font-size:14px}`,
    `${s} .shop-elek-table th,${s} .shop-elek-table td{padding:12px 14px;border-bottom:1px solid var(--shop-border);text-align:left;vertical-align:middle}`,
    `${s} .shop-elek-table tbody tr:last-child>*{border-bottom:0}`,
    ...(nieuw ? [`${s} .shop-elek-table thead th{font-size:13px;font-weight:500;color:var(--shop-muted);white-space:nowrap;background:var(--shop-surface)}`] : [`${s} .shop-elek-table thead th{font-family:var(--elek-mono);font-size:12px;font-weight:500;color:var(--shop-muted);white-space:nowrap;background:var(--shop-surface)}`]),
    `${s} .shop-elek-table thead th button{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer}`,
    `${s} .shop-elek-table thead th[aria-sort="ascending"],${s} .shop-elek-table thead th[aria-sort="descending"]{color:var(--shop-text)}`,
    `${s} .shop-elek-sorticon{font-family:var(--shop-font-body,inherit);opacity:.7}`,
    `${s} .shop-elek-table tbody th{position:sticky;left:0;z-index:1;background:var(--shop-bg);font-weight:500;min-width:220px;max-width:300px}`,
    `${s} .shop-elek-table tbody tr:hover>*{background:color-mix(in srgb,var(--shop-surface) 60%,var(--shop-bg))}`,
    `${s} .shop-elek-table-prod{display:flex;align-items:center;gap:12px;color:var(--shop-text);text-decoration:none}`,
    `${s} .shop-elek-table-prod:hover .shop-elek-table-title{text-decoration:underline}`,
    `${s} .shop-elek-table-img{flex:0 0 56px;width:56px;height:56px;border-radius:6px;background:var(--elek-plate);overflow:hidden;display:block}`,
    `${s} .shop-elek-table-img img{width:100%;height:100%;object-fit:contain;padding:5px;box-sizing:border-box;mix-blend-mode:multiply;display:block}`,
    `${s} .shop-elek-table-title{display:block;font-weight:600;font-size:14px;line-height:1.3;color:var(--shop-text);text-decoration:none}`,
    `${s} .shop-elek-table td{font-variant-numeric:tabular-nums}${s} .shop-elek-table .shop-elek-price{justify-content:flex-start}${s} .shop-elek-table .shop-elek-amount{font-size:16px}`,
    // Filters in een overzicht (gedeeld Catalog): vaste zijbalk naast de lijst.
    `${s} div:has(>div>.shop-elek-results)>aside{flex:0 0 232px!important;max-width:232px!important;min-width:0!important;box-sizing:border-box}`,
    `@media (min-width:1000px){${s} div:has(>div>.shop-elek-results)>aside{position:sticky;top:96px;max-height:calc(100vh - 112px);overflow-y:auto;scrollbar-width:thin;padding-right:6px}}`,
    `@media (max-width:999px){${s} div:has(>div>.shop-elek-results)>aside{flex:1 1 100%!important;max-width:none!important}}`,
    `${s} div:has(>div>.shop-elek-results)>aside>button{min-height:44px;border-radius:8px!important;font-weight:600}`,
    `${s} div:has(>div>.shop-elek-results)>aside select{min-height:44px;font-size:16px!important;border-radius:6px}`,
    `${s} main aside input[type="checkbox"]{accent-color:var(--shop-accent);width:18px;height:18px}`,
    `${s} main aside>div>div:first-child,${s} main aside>form>div:first-child{font-size:14px!important;font-weight:600!important;letter-spacing:0!important;text-transform:none!important;color:var(--shop-text)}`,
    `${s} main select{border-radius:6px;min-height:40px}`,
    // ── Homepage: keuzehulp, toplijsten, aanbieding van de dag
    `${s} .shop-elek-block{max-width:${max};margin:0 auto 56px;padding:0 24px}`,
    `${s} .shop-elek-blockhead{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px 16px;margin:0 0 16px}`,
    `${s} .shop-elek-blockhead h2{margin:0}`,
    `${s} .shop-elek-note{margin:0;font-size:13px;color:var(--shop-muted)}`,
    // Telefoon: de toelichting bij de toplijsten altijd op een eigen regel (geen sprong als het lettertype laadt).
    `@media (max-width:640px){${s} .shop-elek-top .shop-elek-blockhead{flex-wrap:wrap}${s} .shop-elek-top .shop-elek-blockhead .shop-elek-note{flex:1 0 100%}}`,
    `${s} .shop-elek-linkbtn{min-height:40px;padding:0;border:0;background:none;font:inherit;font-size:14px;font-weight:600;color:var(--shop-text);text-decoration:underline;text-underline-offset:3px;cursor:pointer}`,
    `${s} .shop-elek-kh{max-width:${max};margin:28px auto 56px;padding:0 24px}`,
    `${s} .shop-elek-kh-head{margin:0 0 18px}`,
    ...(nieuw ? [`${s} main .shop-elek-kh-head h2.shop-title{margin:0 0 6px;font-size:clamp(28px,3.2vw,42px);line-height:1.05;letter-spacing:-.035em;font-weight:800;max-width:22ch}`] : [`${s} main .shop-elek-kh-head h2.shop-title{margin:0 0 6px;font-size:clamp(28px,3.2vw,42px)!important;line-height:1.05;letter-spacing:-.035em;font-weight:800;max-width:22ch}`]),
    `${s} .shop-elek-kh-head p{margin:0;color:var(--shop-muted);font-size:16px;line-height:1.5;max-width:62ch}`,
    `${s} .shop-elek-kh-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:8px}`,
    `${s} .shop-elek-kh-steps li>*{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:8px 0 0;border:0;border-top:3px solid var(--shop-border);background:none;font:inherit;font-size:14px;color:var(--shop-muted);text-align:left}`,
    `${s} .shop-elek-kh-steps li[data-state="done"]>*{border-top-color:var(--shop-text);color:var(--shop-text);cursor:pointer}`,
    `${s} .shop-elek-kh-steps li[data-state="done"] button:hover .shop-elek-kh-pick{text-decoration:underline}`,
    `${s} .shop-elek-kh-steps li[data-state="now"]>*{border-top-color:var(--shop-accent);color:var(--shop-text);font-weight:600}`,
    ...(nieuw ? [`${s} .shop-elek-kh-n{font-size:13px;flex:0 0 auto}`] : [`${s} .shop-elek-kh-n{font-family:var(--elek-mono);font-size:12px;flex:0 0 auto}`]),
    `${s} .shop-elek-kh-pick{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`,
    `${s} .shop-elek-kh-body{margin-top:22px;outline:none}`,
    `${s} .shop-elek-kh-q{border:0;margin:0;padding:0;min-width:0}`,
    `${s} .shop-elek-kh-q legend{padding:0;margin:0 0 14px;font-size:21px;font-weight:700;letter-spacing:-.015em}`,
    `${s} .shop-elek-kh-answers{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}`,
    `${s} .shop-elek-kh-answers button{min-height:68px;padding:12px 16px;border:1px solid var(--shop-border);border-radius:10px;background:var(--shop-bg);color:var(--shop-text);font:inherit;font-size:16px;font-weight:600;text-align:left;cursor:pointer;transition:border-color .12s ease}`,
    `${s} .shop-elek-kh-answers button:hover{border-color:var(--shop-text)}`,
    `${s} .shop-elek-kh-answers button[aria-pressed="true"]{border-color:var(--shop-accent);box-shadow:inset 0 0 0 1px var(--shop-accent)}`,
    `${s} .shop-elek-kh-nav{display:flex;align-items:center;flex-wrap:wrap;gap:4px 20px;margin-top:14px}`,
    ...(nieuw ? [`${s} .shop-elek-kh-count{margin-left:auto;font-size:13px;color:var(--shop-muted)}`] : [`${s} .shop-elek-kh-count{margin-left:auto;font-family:var(--elek-mono);font-size:12px;color:var(--shop-muted)}`]),
    `${s} .shop-elek-kh-wait{color:var(--shop-muted)}`,
    `${s} .shop-elek-kh-label{margin:0 0 8px;font-size:13px;font-weight:600;color:var(--shop-accent)}`,
    `${s} .shop-elek-kh-best{display:grid;grid-template-columns:minmax(180px,260px) minmax(0,1fr);gap:28px;align-items:center;padding:22px;border-radius:14px;background:var(--shop-surface)}`,
    `${s} .shop-elek-kh-best-media{display:block;aspect-ratio:1/1;border-radius:10px;background:var(--shop-bg);overflow:hidden}`,
    `${s} .shop-elek-kh-best-media img{width:100%;height:100%;object-fit:contain;padding:8%;box-sizing:border-box;display:block}`,
    `${s} .shop-elek-kh-best h3{margin:2px 0 8px;font-size:clamp(20px,2vw,26px);line-height:1.15;letter-spacing:-.02em}${s} .shop-elek-kh-best h3 a{color:var(--shop-text);text-decoration:none}`,
    `${s} .shop-elek-kh-why{margin:0 0 12px;font-size:14.5px}`,
    `${s} .shop-elek-kh-specs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:0 20px;margin:0 0 16px}`,
    `${s} .shop-elek-kh-specs>div{padding:8px 0;border-top:1px solid var(--shop-border)}`,
    ...(nieuw ? [`${s} .shop-elek-kh-specs dt{font-size:13px;color:var(--shop-muted)}${s} .shop-elek-kh-specs dd{margin:2px 0 0;font-size:14.5px;font-weight:600}`] : [`${s} .shop-elek-kh-specs dt{font-family:var(--elek-mono);font-size:12px;color:var(--shop-muted)}${s} .shop-elek-kh-specs dd{margin:2px 0 0;font-size:14.5px;font-weight:600}`]),
    `${s} .shop-elek-kh-buy{display:flex;align-items:center;flex-wrap:wrap;gap:12px 18px}${s} .shop-elek-kh-buy .shop-elek-price{justify-content:flex-start}`,
    `${s} .shop-elek-kh-more{margin-top:22px}`,
    `${s} .shop-elek-kh-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px 24px;margin-top:16px}`,
    `${s} .shop-elek-kh-none p{margin:0 0 12px;font-size:16px}`,
    ...(nieuw ? [`@media (max-width:640px){${s} .shop-elek-kh{margin-top:16px;padding:0 16px}${s} .shop-elek-kh-steps{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}`
      + `${s} .shop-elek-kh-steps li:not([data-state="now"]) .shop-elek-kh-pick{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}`
      + `${s} .shop-elek-kh-steps li[data-state="now"]{grid-column:span 1}${s} .shop-elek-kh-steps li>*{font-size:13px;gap:6px}`
      // Telefoon: antwoorden als pillen in twee kolommen van vaste hoogte (verspringt niet als het lettertype laadt),
      // zodat de toplijsten nog boven de vouw beginnen. De uitleg onder de kop valt weg; de stappen zeggen genoeg.
      + `${s} .shop-elek-kh-answers{grid-template-columns:1fr 1fr;gap:8px}${s} .shop-elek-kh-answers button{height:44px;min-height:0;font-size:15px;padding:0 16px;border-radius:22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`
      + `${s} main .shop-elek-kh-head h2.shop-title{font-size:24px;min-height:2.1em}${s} .shop-elek-kh-head p{display:none}${s} .shop-elek-kh-body{margin-top:16px}`
      + `${s} .shop-elek-kh-q legend{font-size:17px;margin-bottom:10px}${s} .shop-elek-kh-best{grid-template-columns:1fr;padding:16px;gap:14px}${s} .shop-elek-kh-best-media{max-width:220px}}`] : [`@media (max-width:640px){${s} .shop-elek-kh{margin-top:16px;padding:0 16px}${s} .shop-elek-kh-steps{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}`
      + `${s} .shop-elek-kh-steps li:not([data-state="now"]) .shop-elek-kh-pick{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}`
      + `${s} .shop-elek-kh-steps li[data-state="now"]{grid-column:span 1}${s} .shop-elek-kh-steps li>*{font-size:13px;gap:6px}`
      // Telefoon: antwoorden als pillen in twee kolommen van vaste hoogte (verspringt niet als het lettertype laadt),
      // zodat de toplijsten nog boven de vouw beginnen. De uitleg onder de kop valt weg; de stappen zeggen genoeg.
      + `${s} .shop-elek-kh-answers{grid-template-columns:1fr 1fr;gap:8px}${s} .shop-elek-kh-answers button{height:44px;min-height:0;font-size:15px;padding:0 16px;border-radius:22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`
      + `${s} main .shop-elek-kh-head h2.shop-title{font-size:24px!important;min-height:2.1em}${s} .shop-elek-kh-head p{display:none}${s} .shop-elek-kh-body{margin-top:16px}`
      + `${s} .shop-elek-kh-q legend{font-size:17px;margin-bottom:10px}${s} .shop-elek-kh-best{grid-template-columns:1fr;padding:16px;gap:14px}${s} .shop-elek-kh-best-media{max-width:220px}}`]),
    // Toplijsten in de nieuwe vorm: donkere band, links de foto tot aan de rand, rechts de lijst.
    ...(nieuw ? [`${s} .shop-elek-podium{display:grid;grid-template-columns:minmax(0,55fr) minmax(0,45fr);margin:0 0 64px;background:var(--shop-text);color:var(--shop-bg)}`,
      `${s} .shop-elek-podium-foto{position:relative;min-height:600px;background:var(--elek-plate);overflow:hidden}`,
      `${s} .shop-elek-podium-foto img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}${s} .shop-elek-podium-foto[data-foto=los]{background:#fff}${s} .shop-elek-podium-foto[data-foto=los] img{object-fit:contain;padding:9%;box-sizing:border-box}`,
      `${s} .shop-elek-podium-nr{position:absolute;right:0;bottom:0;min-width:124px;height:132px;padding:0 20px;box-sizing:border-box;display:grid;place-items:center;background:var(--shop-text);color:var(--shop-bg);font-family:var(--shop-font-heading);font-size:104px;font-weight:700;line-height:1;letter-spacing:-.05em;font-variant-numeric:tabular-nums}`,
      `${s} .shop-elek-podium-text{min-width:0;padding:52px 40px 40px 48px}`,
      `${s} .shop-elek-podium h2.shop-title{margin:0;color:inherit}${s} .shop-elek-podium .shop-elek-note{color:inherit;opacity:.78;margin:6px 0 0;font-size:14px}`,
      `${s} .shop-elek-podium-tabs{display:flex;gap:0 24px;overflow-x:auto;scrollbar-width:none;margin:22px 0 0;border-bottom:1px solid color-mix(in srgb,currentColor 28%,transparent)}`,
      `${s} .shop-elek-podium-tabs button{flex:none;min-height:48px;padding:0;border:0;border-bottom:3px solid transparent;background:none;color:inherit;opacity:.78;font:inherit;font-size:16px;font-weight:600;cursor:pointer}${s} .shop-elek-podium-tabs button[aria-selected="true"]{border-color:currentColor;opacity:1}`,
      `${s} .shop-elek-podium ol{list-style:none;margin:0;padding:0}`,
      `${s} .shop-elek-podium li{position:relative;display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:0 14px;align-items:center;min-height:76px;padding:10px 0;box-sizing:border-box;border-bottom:1px solid color-mix(in srgb,currentColor 18%,transparent)}`,
      `${s} .shop-elek-podium .shop-elek-rank{grid-area:auto;color:inherit;font-size:24px;opacity:.6}${s} .shop-elek-podium li[data-on] .shop-elek-rank{opacity:1}`,
      `${s} .shop-elek-podium-naam{min-width:0;display:flex;flex-direction:column;gap:3px}${s} .shop-elek-podium-naam>a{color:inherit;text-decoration:none;font-size:16px;font-weight:600;line-height:1.3}${s} .shop-elek-podium-naam>a::after{content:"";position:absolute;inset:0}${s} .shop-elek-podium li:hover a,${s} .shop-elek-podium li:focus-within a{text-decoration:underline;text-underline-offset:3px}`,
      `${s} .shop-elek-podium .shop-elek-top-specs{color:inherit;opacity:.78;font-size:13.5px}${s} .shop-elek-podium .shop-elek-top-price{grid-area:auto;align-self:center;font-size:17px;text-align:right}`,
      `${s} .shop-elek-podium .shop-elek-textlink{display:inline-flex;align-items:center;min-height:44px;margin-top:12px;color:inherit}${s} .shop-elek-podium :focus-visible{outline:2px solid currentColor;outline-offset:3px}`,
      `@media (max-width:999px){${s} .shop-elek-podium{grid-template-columns:minmax(0,1fr);margin-bottom:44px}${s} .shop-elek-podium-foto{min-height:0;aspect-ratio:4/3;max-height:460px;width:100%}${s} .shop-elek-podium-text{padding:28px 24px 24px}${s} .shop-elek-podium-nr{min-width:76px;height:80px;font-size:60px}}`,
      `@media (max-width:640px){${s} .shop-elek-podium-text{padding:24px 16px 20px}${s} .shop-elek-podium-tabs{margin:16px -16px 0;padding:0 16px;gap:0 22px}${s} .shop-elek-podium li{grid-template-columns:26px minmax(0,1fr) auto;gap:0 10px}${s} .shop-elek-podium-naam>a{font-size:15px}}`] : []),
    `${s} .shop-elek-top-tabs{display:none}`,
    `${s} .shop-elek-top-cols{display:grid;grid-template-columns:repeat(var(--elek-top,4),minmax(0,1fr));gap:24px}`,
    `${s} .shop-elek-top-col{min-width:0;border-top:2px solid var(--shop-text)}`,
    `${s} .shop-elek-top-colhead{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:10px 0 4px}`,
    `${s} .shop-elek-top-colhead h3{margin:0;font-size:16px}`,
    // Vaste hoogte per plaats: de lijst verspringt niet als producten en specificaties binnenkomen.
    `${s} .shop-elek-top-col ol{list-style:none;margin:0;padding:0;min-height:291px}${s} .shop-elek-top-col li{min-height:96px;box-sizing:border-box}`,
    `${s} .shop-elek-top-col li{position:relative;display:grid;grid-template-columns:26px 64px minmax(0,1fr);grid-template-areas:"rank img text" "rank img price";gap:2px 12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--shop-border)}`,
    `${s} .shop-elek-top-col .shop-elek-rank{font-size:22px}`,
    `${s} .shop-elek-top-img{grid-area:img;width:64px;height:64px;border-radius:8px;background:var(--elek-plate);overflow:hidden}`,
    `${s} .shop-elek-top-img img{width:100%;height:100%;object-fit:contain;padding:6px;box-sizing:border-box;mix-blend-mode:multiply;display:block}`,
    `${s} .shop-elek-top-text{grid-area:text;min-width:0;display:flex;flex-direction:column;gap:3px;align-self:end}`,
    `${s} .shop-elek-top-text a{color:var(--shop-text);text-decoration:none;font-size:14px;font-weight:600;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}`,
    `${s} .shop-elek-top-text a::after{content:"";position:absolute;inset:0}${s} .shop-elek-top-col li:hover a{text-decoration:underline}`,
    `${s} .shop-elek-top-specs{font-family:inherit;font-size:12.5px;gap:0 10px}`,
    `${s} .shop-elek-top-price{grid-area:price;align-self:start;font-weight:700;font-size:15px;font-variant-numeric:tabular-nums}`,
    `${s} .shop-elek-top-empty{height:64px}`,
    `@media (max-width:999px){${s} .shop-elek-top-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -24px 6px;padding:0 24px 2px}`
      + `${s} .shop-elek-top-tabs button{flex:0 0 auto;min-height:44px;padding:0 16px;border:1px solid var(--shop-border);border-radius:22px;background:var(--shop-bg);color:var(--shop-text);font:inherit;font-size:14.5px;font-weight:600;cursor:pointer}`
      + `${s} .shop-elek-top-tabs button[aria-selected="true"]{background:var(--shop-primary);border-color:var(--shop-primary);color:var(--shop-button-text)}`
      + `${s} .shop-elek-top-cols{grid-template-columns:1fr}${s} .shop-elek-top-col[data-active="0"]{display:none}${s} .shop-elek-top-colhead h3{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}`
      + `${s} .shop-elek-top-colhead{justify-content:flex-end;padding:4px 0 0}${s} .shop-elek-top-col{border-top:0}}`,
    `@media (max-width:640px){${s} .shop-elek-block{padding:0 16px;margin-bottom:44px}${s} .shop-elek-top-tabs{margin:0 -16px 6px;padding:0 16px 2px}}`,
    `${s} .shop-elek-deal-in{display:grid;grid-template-columns:minmax(200px,300px) minmax(0,1fr) minmax(220px,280px);gap:28px;align-items:center;padding:24px;border:1px solid var(--shop-border);border-radius:14px}`,
    `${s} .shop-elek-deal-in[data-loading]{min-height:300px;background:var(--elek-plate);border:0}`,
    `${s} .shop-elek-deal-media{aspect-ratio:1/1;border-radius:10px;background:var(--elek-plate);overflow:hidden}`,
    `${s} .shop-elek-deal-media img{width:100%;height:100%;object-fit:contain;padding:8%;box-sizing:border-box;mix-blend-mode:multiply;display:block}`,
    `${s} .shop-elek-deal-text{min-width:0;display:flex;flex-direction:column;gap:6px}`,
    `${s} main h2.shop-elek-deal-kicker{margin:0 0 6px;font-size:15px!important;font-weight:700;color:var(--shop-sale);letter-spacing:0}`,
    `${s} .shop-elek-deal-title{margin:0 0 10px;font-family:var(--shop-font-heading);font-size:clamp(22px,2.2vw,30px);font-weight:700;line-height:1.12;letter-spacing:-.025em}`,
    `${s} .shop-elek-deal-title a{color:var(--shop-text);text-decoration:none}${s} .shop-elek-deal-title a:hover{text-decoration:underline}`,
    `${s} .shop-elek-deal-buy{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding-left:24px;border-left:1px solid var(--shop-border)}`,
    `${s} .shop-elek-deal-price{display:flex;flex-direction:column;gap:4px}`,
    `${s} .shop-elek-deal-was{font-size:14px;color:var(--shop-muted)}${s} .shop-elek-deal-was span{color:var(--shop-sale);font-weight:600;margin-left:6px}`,
    `${s} .shop-elek-deal-buy .shop-elek-btn{align-self:stretch}`,
    `@media (max-width:1100px){${s} .shop-elek-deal-in{grid-template-columns:minmax(160px,240px) minmax(0,1fr)}${s} .shop-elek-deal-buy{grid-column:1/-1;padding:16px 0 0;border-left:0;border-top:1px solid var(--shop-border);flex-direction:row;flex-wrap:wrap;align-items:center}`
      + `${s} .shop-elek-deal-buy .shop-elek-btn{align-self:auto}}`,
    `@media (max-width:640px){${s} .shop-elek-deal-in{grid-template-columns:1fr;gap:14px;padding:16px}${s} .shop-elek-deal-media{max-width:200px;width:100%;justify-self:center}`
      + `${s} .shop-elek-deal-title{font-size:20px}${s} .shop-elek-deal-buy{gap:10px}${s} .shop-elek-deal-buy .shop-elek-btn{flex:1 1 100%}}`,
    // Rij op de voorpagina. Nieuwe vorm: kaarten met de foto over de volle breedte, op een telefoon een lijst met een grotere foto.
    ...(nieuw ? [`@media (min-width:641px){${s} .shop-elek-list .shop-elek-rows{grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:32px 24px;border-top:0}`
      + `${s} .shop-elek-list .shop-elek-row{grid-template-columns:minmax(0,1fr);grid-template-areas:"media" "main" "side";grid-template-rows:auto 1fr auto;gap:12px;align-items:start;padding:0;border-bottom:0}`
      + `${s} .shop-elek-list .shop-elek-row-side{flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between;text-align:left}${s} .shop-elek-list .shop-elek-row-side .shop-elek-stock{order:3;flex:1 1 100%}}`]
      : [`@media (min-width:1280px){${s} .shop-elek-list .shop-elek-rows{grid-template-columns:1fr 1fr;column-gap:40px}${s} .shop-elek-list .shop-elek-row{grid-template-columns:104px minmax(0,1fr) minmax(130px,170px);gap:8px 16px}}`]),
    // ── Productpagina
    `${s} .shop-elek-pdp-wrap{padding-top:4px}`,
    `${s} .shop-elek-pdp-title{margin:0 0 18px}`,
    `${s} .shop-elek-pdp-title h1{margin:4px 0 14px;font-size:clamp(24px,2.5vw,34px);line-height:1.12;letter-spacing:-.03em;font-weight:700;max-width:30ch}`,
    `${s} .shop-elek-tabs{border-bottom:1px solid var(--shop-border)}`,
    `${s} .shop-elek-tabs ul{list-style:none;margin:0;padding:0;display:flex;gap:24px;overflow-x:auto;scrollbar-width:none}`,
    `${s} .shop-elek-tabs a{display:flex;align-items:center;min-height:44px;color:var(--shop-muted);text-decoration:none;font-size:14.5px;font-weight:600;white-space:nowrap;border-bottom:2px solid transparent;margin-bottom:-1px}`,
    `${s} .shop-elek-tabs a:hover{color:var(--shop-text);border-bottom-color:var(--shop-text)}`,
    `${s} .shop-elek-pdp{display:grid;grid-template-columns:minmax(0,1fr) 352px;grid-template-areas:"top buy" "rest buy";gap:0 40px;align-items:start}`,
    `${s} .shop-elek-pdp-top{grid-area:top;display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1fr);gap:28px;align-items:start;min-width:0}`,
    `${s} .shop-elek-pdp-rest{grid-area:rest;min-width:0}`,
    `${s} .shop-elek-gallery{min-width:0}`,
    `${s} .shop-elek-stage{position:relative;aspect-ratio:1/1;border-radius:12px;background:var(--elek-plate);overflow:hidden}`,
    `${s} .shop-elek-stage img{position:absolute;inset:0;width:100%;height:100%;box-sizing:border-box;padding:7%;object-fit:contain;mix-blend-mode:multiply}`,
    ...(nieuw ? [`${s} .shop-elek-stage-count{position:absolute;left:12px;bottom:10px;font-size:13px;color:var(--shop-muted)}`] : [`${s} .shop-elek-stage-count{position:absolute;left:12px;bottom:10px;font-family:var(--elek-mono);font-size:12px;color:var(--shop-muted)}`]),
    `${s} .shop-elek-arrow{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:1px solid var(--shop-border);background:var(--shop-bg);color:var(--shop-text);display:flex;align-items:center;justify-content:center;cursor:pointer}`,
    `${s} .shop-elek-arrow:hover{border-color:var(--shop-text)}`,
    `${s} .shop-elek-thumbs{display:flex;gap:8px;margin-top:8px;overflow-x:auto;scrollbar-width:thin}`,
    `${s} .shop-elek-thumbs>button,${s} .shop-elek-thumbvid{flex:0 0 60px;width:60px;height:60px;padding:0;border:1px solid var(--shop-border);border-radius:8px;background:var(--elek-plate);cursor:pointer;overflow:hidden;position:relative}`,
    `${s} .shop-elek-thumbs>button img{width:100%;height:100%;object-fit:contain;padding:8%;box-sizing:border-box;mix-blend-mode:multiply;display:block}`,
    `${s} .shop-elek-thumbs>button[aria-current="true"]{border:2px solid var(--shop-text)}`,
    `${s} .shop-elek-keys{min-width:0;display:flex;flex-direction:column;gap:22px}`,
    `${s} .shop-elek-keys h2{margin:0 0 10px;font-size:16px;font-weight:700}`,
    `${s} .shop-elek-keyspecs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 18px;margin:0}`,
    `${s} .shop-elek-keyspecs>div{padding:10px 0;border-top:1px solid var(--shop-border);min-width:0}`,
    ...(nieuw ? [`${s} .shop-elek-keyspecs dt{font-size:13px;color:var(--shop-muted);margin-bottom:3px}`] : [`${s} .shop-elek-keyspecs dt{font-family:var(--elek-mono);font-size:12px;color:var(--shop-muted);margin-bottom:3px}`]),
    `${s} .shop-elek-keyspecs dd{margin:0;font-size:15px;font-weight:600;overflow-wrap:anywhere}`,
    `${s} .shop-elek-proscons{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:18px}`,
    `${s} .shop-elek-proscons h3{margin:0 0 8px;font-size:14px;font-weight:700}`,
    `${s} .shop-elek-proscons ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}`,
    `${s} .shop-elek-proscons li{display:flex;gap:9px;align-items:flex-start;font-size:14.5px;line-height:1.4}`,
    `${s} .shop-elek-proscons li svg{flex:0 0 auto;margin-top:3px}`,
    `${s} .shop-elek-proscons ul[data-kind="plus"] svg{color:#1d6b3e}${s} .shop-elek-proscons ul[data-kind="min"] svg{color:var(--shop-sale)}`,
    `${s} .shop-elek-buy{grid-area:buy;position:sticky;top:96px;display:flex;flex-direction:column;gap:16px;min-width:0;padding:22px;border:1px solid var(--shop-border);border-radius:14px;background:var(--shop-bg)}`,
    `${s} .shop-elek-pricebox{display:flex;flex-direction:column;gap:4px}`,
    `${s} .shop-elek-pricerow{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 12px}`,
    `${s} .shop-elek-bigprice{font-size:34px;font-weight:800;letter-spacing:-.035em;font-variant-numeric:tabular-nums;line-height:1}`,
    `${s} .shop-elek-pricerow .shop-elek-old{font-size:16px}${s} .shop-elek-off{font-size:14px;font-weight:600;color:var(--shop-sale)}`,
    `${s} .shop-elek-vat{font-size:12.5px;color:var(--shop-muted)}`,
    `${s} .shop-elek-options{border:0;margin:0;padding:0;min-width:0}`,
    `${s} .shop-elek-options legend{display:flex;justify-content:space-between;width:100%;padding:0;margin-bottom:8px;font-size:13.5px;font-weight:600}`,
    `${s} .shop-elek-options>div{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}`,
    `${s} .shop-elek-option{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-height:56px;padding:9px 12px;border:1px solid var(--shop-border);border-radius:8px;background:var(--shop-bg);color:var(--shop-text);font:inherit;cursor:pointer;text-align:left}`,
    `${s} .shop-elek-option:hover:not(:disabled){border-color:var(--shop-text)}`,
    `${s} .shop-elek-option[aria-pressed="true"]{border-color:var(--shop-accent);box-shadow:inset 0 0 0 1px var(--shop-accent);background:color-mix(in srgb,var(--shop-accent) 5%,var(--shop-bg))}`,
    `${s} .shop-elek-option:disabled{opacity:.5;cursor:default}${s} .shop-elek-option:disabled .shop-elek-option-name{text-decoration:line-through}`,
    `${s} .shop-elek-option-name{display:inline-flex;align-items:center;gap:7px;font-size:15px;font-weight:600}`,
    `${s} .shop-elek-option-name i{width:13px;height:13px;border-radius:50%;border:1px solid rgba(0,0,0,.2)}`,
    ...(nieuw ? [`${s} .shop-elek-option-sub{font-size:13px;color:var(--shop-muted)}`] : [`${s} .shop-elek-option-sub{font-family:var(--elek-mono);font-size:12px;color:var(--shop-muted)}`]),
    `${s} .shop-elek-status{display:flex;flex-direction:column;gap:6px}`,
    `${s} .shop-elek-status .shop-elek-stock{font-size:14.5px;font-weight:600}`,
    `${s} .shop-elek-delivery{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:#1d6b3e}`,
    `${s} .shop-elek-addrow{display:flex;gap:8px}`,
    `${s} .shop-elek-addrow select{width:72px;height:52px;border:1px solid var(--shop-border);border-radius:8px;padding:0 10px;font:inherit;font-size:16px;background:var(--shop-bg);color:var(--shop-text)}`,
    `${s} .shop-elek-add{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;border:0;border-radius:8px;background:var(--shop-accent);color:#fff;font:inherit;font-size:16px;font-weight:600;cursor:pointer}`,
    `${s} .shop-elek-add:hover{filter:brightness(.92)}`,
    `${s} .shop-elek-secondary{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}`,
    `${s} .shop-elek-secondary .shop-elek-cmp,${s} .shop-elek-secondary .shop-elek-ghost{min-height:44px}`,
    `${s} .shop-elek-added{font-size:14px;color:#1d6b3e}${s} .shop-elek-added a{color:var(--shop-text);font-weight:600}`,
    `${s} .shop-elek-service-list{list-style:none;margin:0;padding:14px 0 0;display:grid;gap:12px;border-top:1px solid var(--shop-border)}`,
    `${s} .shop-elek-service-list li{display:flex;gap:10px;align-items:flex-start;font-size:13px;color:var(--shop-muted)}`,
    `${s} .shop-elek-service-list li>svg{flex:0 0 auto;color:var(--shop-text);margin-top:1px}`,
    `${s} .shop-elek-service-list b{display:block;color:var(--shop-text);font-weight:600;font-size:13.5px;margin-bottom:1px}`,
    `${s} .shop-elek-merchant{font-size:13.5px;color:var(--shop-muted)}`,
    `${s} .shop-elek-section{padding:40px 0 8px;scroll-margin-top:120px}`,
    `${s} .shop-elek-section>h2,${s} .shop-elek-section-head h2{margin:0 0 16px;font-size:24px;letter-spacing:-.025em;font-weight:700}`,
    `${s} .shop-elek-section-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px}${s} .shop-elek-section-head h2{margin:0}`,
    `${s} .shop-elek-desc{max-width:68ch;font-size:16px;line-height:1.7;white-space:pre-line}`,
    `${s} .shop-elek-anchor{scroll-margin-top:120px}`,
    `${s} .shop-elek-specs{columns:2 300px;column-gap:40px}`,
    `${s} .shop-elek-specgroup{break-inside:avoid;margin:0 0 24px}`,
    `${s} .shop-elek-specgroup h3{margin:0;padding:10px 0;font-family:var(--shop-font-heading);font-size:15px;font-weight:700;border-top:2px solid var(--shop-text)}`,
    `${s} .shop-elek-specgroup dl{margin:0}`,
    `${s} .shop-elek-specgroup dl>div{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:16px;padding:9px 0;border-top:1px solid var(--shop-border);font-size:14.5px}`,
    `${s} .shop-elek-specgroup dt{color:var(--shop-muted)}${s} .shop-elek-specgroup dd{margin:0;font-weight:500;overflow-wrap:anywhere}`,
    `${s} .shop-elek-overview{display:grid;grid-template-columns:1fr;gap:24px 48px;align-items:start}${s} .shop-elek-overview[data-box]{grid-template-columns:minmax(0,1fr) minmax(200px,280px)}`,
    `${s} .shop-elek-inbox{border-top:2px solid var(--shop-text);padding-top:10px}${s} .shop-elek-inbox h3{margin:0 0 8px;font-size:15px;font-weight:600}`,
    `${s} .shop-elek-inbox ul{list-style:none;margin:0;padding:0}${s} .shop-elek-inbox li{padding:9px 0;border-top:1px solid var(--shop-border);font-size:14.5px}${s} .shop-elek-inbox li:first-child{border-top:0}`,
    `${s} .shop-elek-cmptable{min-width:560px}${s} .shop-elek-cmptable thead th{background:none;font-family:inherit;font-size:14px;font-weight:600;color:var(--shop-text);white-space:normal;vertical-align:top;min-width:128px}`,
    `${s} .shop-elek-cmptable thead th .shop-elek-table-img{margin-bottom:8px}`,
    ...(nieuw ? [`${s} .shop-elek-cmptable tbody th{font-size:13px;font-weight:500;color:var(--shop-muted);min-width:110px;max-width:140px}`] : [`${s} .shop-elek-cmptable tbody th{font-family:var(--elek-mono);font-size:12px;font-weight:500;color:var(--shop-muted);min-width:110px;max-width:140px}`]),
    `${s} .shop-elek-cmptable [data-self]{background:color-mix(in srgb,var(--shop-accent) 5%,var(--shop-bg))}`,
    `${s} .shop-elek-buybar{display:none}`,
    `@media (max-width:1100px) and (min-width:901px){${s} .shop-elek-pdp{grid-template-columns:minmax(0,1fr) 320px;gap:0 28px}${s} .shop-elek-pdp-top{grid-template-columns:1fr}}`,
    ...(nieuw ? [`@media (max-width:900px){${s} .shop-elek-pdp{display:flex;flex-direction:column;align-items:stretch;gap:20px}${s} .shop-elek-pdp-top{display:contents}${s} .shop-elek-keys{order:2}${s} .shop-elek-pdp-rest{order:3}${s} .shop-elek-buy{order:1}`
      + `${s} .shop-elek-gallery{max-width:520px;width:100%;margin:0 auto}${s} .shop-elek-buy{position:static;padding:0;border:0;border-radius:0}${s} .shop-elek-bigprice{font-size:30px}`
      + `${s} .shop-elek-overview[data-box]{grid-template-columns:1fr}${s} .shop-elek-section{padding-top:28px}`
      + `${s} .shop-elek-pdp-wrap{padding-bottom:calc(76px + env(safe-area-inset-bottom))}`
      + `${s} .shop-elek-buybar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:40;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));`
      + `background:var(--shop-bg);border-top:1px solid var(--shop-border);box-shadow:0 -6px 20px rgba(18,22,28,.08)}`
      + `${s} .shop-elek-buybar-price{display:flex;flex-direction:column;min-width:0}${s} .shop-elek-buybar-stock{font-size:12.5px;color:#1d6b3e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`
      + `${s} .shop-elek-buybar-stock[data-state="out"]{color:var(--shop-muted)}${s} .shop-elek-buybar .shop-elek-add{flex:0 0 auto;height:48px;padding:0 22px}`
      + `${s}:has(.shop-elek-buybar) .shop-hulpknop{bottom:104px}${s}:has(.shop-elek-buybar) .shop-cmpbar{bottom:calc(68px + env(safe-area-inset-bottom))!important}}`] : [`@media (max-width:900px){${s} .shop-elek-pdp{display:flex;flex-direction:column;align-items:stretch;gap:20px}${s} .shop-elek-pdp-top{display:contents}${s} .shop-elek-keys{order:2}${s} .shop-elek-pdp-rest{order:3}${s} .shop-elek-buy{order:1}`
      + `${s} .shop-elek-gallery{max-width:520px;width:100%;margin:0 auto}${s} .shop-elek-buy{position:static;padding:0;border:0;border-radius:0}${s} .shop-elek-bigprice{font-size:30px}`
      + `${s} .shop-elek-overview[data-box]{grid-template-columns:1fr}${s} .shop-elek-section{padding-top:28px}`
      + `${s} .shop-elek-pdp-wrap{padding-bottom:calc(76px + env(safe-area-inset-bottom))}`
      + `${s} .shop-elek-buybar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:40;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));`
      + `background:var(--shop-bg);border-top:1px solid var(--shop-border);box-shadow:0 -6px 20px rgba(18,22,28,.08)}`
      + `${s} .shop-elek-buybar-price{display:flex;flex-direction:column;min-width:0}${s} .shop-elek-buybar-stock{font-size:12.5px;color:#1d6b3e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`
      + `${s} .shop-elek-buybar-stock[data-state="out"]{color:var(--shop-muted)}${s} .shop-elek-buybar .shop-elek-add{flex:0 0 auto;height:48px;padding:0 22px}`
      + `${s}:has(.shop-elek-buybar) .shop-cmpbar{bottom:calc(68px + env(safe-area-inset-bottom))!important}}`]),
    `@media (max-width:420px){${s} .shop-elek-options>div{grid-template-columns:1fr 1fr}${s} .shop-elek-arrow{display:none}${s} .shop-elek-keyspecs{grid-template-columns:1fr 1fr}}`,
    // ── Productrij (gedeeld), sectiekoppen
    ...(nieuw ? [`${s} .shop-carousel-btn{border-radius:50%}${s} [data-foto=deels]>img{object-fit:cover!important;padding:0!important;mix-blend-mode:normal!important}`] : [`${s} .shop-wcard-media{aspect-ratio:1/1!important;border-radius:7px}${s} .shop-wcard-media img{padding:4%!important}`, `${s} .shop-wcard>div[style*="flex-wrap"]{display:none!important}`, `${s} .shop-wcard>div[style*="uppercase"]{text-transform:none!important;letter-spacing:0!important;font-family:var(--elek-mono);margin-top:10px!important}`, `${s} .shop-carousel-btn{border-radius:50%;width:40px;height:40px}`]),
    `${s} .shop-title{letter-spacing:-.02em}`,
    ...(nieuw ? [`${s} main h2.shop-title{font-size:clamp(22px,2.4vw,30px)}`] : [`${s} main h2.shop-title{font-size:clamp(22px,2.4vw,28px)!important;font-weight:700}`]),
    // ── Homepage
    `${s} .shop-elek-hero{position:relative;max-width:${max};margin:20px auto 44px;padding:0 20px}`,
    `${s} .shop-elek-hero-media{position:relative;height:var(--elek-hero-h,520px);min-height:300px;border-radius:14px;overflow:hidden;background:var(--shop-surface)}`,
    `${s} .shop-elek-hero-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}`,
    `${s} .shop-elek-hero-panel{position:absolute;left:52px;bottom:32px;max-width:500px;background:var(--shop-bg);color:var(--shop-text);padding:28px 30px 30px;border-radius:10px}`,
    `${s} .shop-elek-hero[data-align="center"] .shop-elek-hero-panel{left:50%;transform:translateX(-50%);text-align:center}`,
    `${s} .shop-elek-hero-panel h1,${s} .shop-elek-hero-panel h2{margin:0 0 12px;font-size:clamp(30px,3.6vw,46px);line-height:1.04;letter-spacing:-.035em;font-weight:800}`,
    `${s} .shop-elek-hero[data-noimg] .shop-elek-hero-panel{position:static;max-width:none;background:var(--shop-surface);padding:48px 40px;border-radius:14px;transform:none}`,
    `${s} .shop-elek-hero-panel p{margin:0 0 20px;font-size:17px;line-height:1.5;color:var(--shop-muted)}`,
    `@media (max-width:760px){${s} .shop-elek-hero{padding:0;margin:0 0 32px}${s} .shop-elek-hero-media{height:auto;aspect-ratio:4/3;min-height:0;border-radius:0}`
      + `${s} .shop-elek-hero-panel{position:static;max-width:none;border-radius:0;padding:22px 18px 6px;transform:none!important;text-align:left!important}`
      + `${s} .shop-elek-hero-panel h1,${s} .shop-elek-hero-panel h2{font-size:31px}${s} .shop-elek-hero-panel p{font-size:16px}}`,
    `${s} .shop-elek-tiles{display:grid;grid-template-columns:repeat(var(--elek-tiles,6),minmax(0,1fr));gap:12px}`,
    `${s} .shop-elek-tile{display:flex;flex-direction:column;gap:4px;padding:10px 10px 14px;border-radius:var(--elek-radius);background:var(--elek-plate);color:var(--shop-text);text-decoration:none;transition:background .15s ease}`,
    `${s} .shop-elek-tile:hover{background:color-mix(in srgb,var(--shop-surface) 80%,var(--shop-text) 6%)}`,
    `${s} .shop-elek-tile-plate{position:relative;display:block;aspect-ratio:1/1;margin-bottom:6px;border-radius:7px;overflow:hidden}`,
    `${s} .shop-elek-tile-plate img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;mix-blend-mode:multiply;transition:transform .35s ease}${s} .shop-elek-tile:hover .shop-elek-tile-plate img{transform:scale(1.03)}`,
    `${s} .shop-elek-tile-name{font-size:15px;font-weight:600;line-height:1.25;padding:0 4px}`,
    `${s} .shop-elek-tile-count{font-size:12px;color:var(--shop-muted);padding:0 4px}`,
    `@media (max-width:1000px){${s} .shop-elek-tiles{grid-template-columns:repeat(3,minmax(0,1fr))}}`,
    `@media (max-width:400px){${s} .shop-elek-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}}`,
    `@media (max-width:520px){${s} .shop-elek-tiles{gap:8px}${s} .shop-elek-tile{padding:6px 6px 10px}${s} .shop-elek-tile-name{font-size:13.5px}${s} .shop-elek-tile-count{font-size:12px}}`,
    `${s} .shop-elek-usps{max-width:${max};margin:0 auto 56px;padding:0 20px}`,
    `${s} .shop-elek-usps ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--elek-usps,4),minmax(0,1fr));border-top:1px solid var(--shop-text);border-bottom:1px solid var(--shop-border)}`,
    `${s} .shop-elek-usps li{display:flex;flex-direction:column;gap:4px;padding:18px 20px 18px 0}`,
    `${s} .shop-elek-usps li+li{padding-left:20px;border-left:1px solid var(--shop-border)}`,
    `${s} .shop-elek-usps b{font-size:15px;font-weight:600}${s} .shop-elek-usps span{font-size:13.5px;color:var(--shop-muted)}`,
    `@media (max-width:760px){${s} .shop-elek-usps ul{grid-template-columns:1fr 1fr}${s} .shop-elek-usps li{padding:14px 12px 14px 0!important;border-left:0!important}`
      + `${s} .shop-elek-usps li:nth-child(even){padding-left:12px!important;border-left:1px solid var(--shop-border)!important}${s} .shop-elek-usps li:nth-child(n+3){border-top:1px solid var(--shop-border)}}`,
    `${s} .shop-elek-brands{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));border-top:1px solid var(--shop-border);border-left:1px solid var(--shop-border)}`,
    `${s} .shop-elek-brands li{border-right:1px solid var(--shop-border);border-bottom:1px solid var(--shop-border)}`,
    `${s} .shop-elek-brands a{display:flex;align-items:center;justify-content:center;height:88px;padding:0 14px;color:var(--shop-text);text-decoration:none;font-family:var(--shop-font-heading);font-size:19px;font-weight:800;letter-spacing:-.03em}`,
    `${s} .shop-elek-brands a:hover{background:var(--shop-surface)}${s} .shop-elek-brands img{width:auto;height:auto;max-height:40px;max-width:80%;object-fit:contain}`,
    `@media (max-width:520px){${s} .shop-elek-brands{grid-template-columns:repeat(2,minmax(0,1fr))}${s} .shop-elek-brands a{height:68px;font-size:17px}}`,
    `${s} .shop-elek-faq{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:24px 64px;align-items:start}`,
    `${s} .shop-elek-faq-intro h2{margin:6px 0 12px}${s} .shop-elek-faq-intro p{color:var(--shop-muted);line-height:1.6;margin:0 0 14px}`,
    ...(nieuw ? [`${s} .shop-elek-faq-intro .shop-elek-mono{font-size:13px;margin:0}`] : [`${s} .shop-elek-faq-intro .shop-elek-mono{font-size:12px;margin:0}`]),
    `${s} .shop-elek-faq-list{border-top:1px solid var(--shop-text)}`,
    `${s} .shop-elek-faq details{border-bottom:1px solid var(--shop-border)}`,
    `${s} .shop-elek-faq summary{display:flex;justify-content:space-between;gap:16px;padding:18px 0;font-size:16.5px;font-weight:600;cursor:pointer;list-style:none}`,
    `${s} .shop-elek-faq summary::-webkit-details-marker{display:none}`,
    ...(nieuw ? [`${s} .shop-elek-faq summary::after{content:"+";font-weight:400;font-size:20px;line-height:1;color:var(--shop-muted)}`] : [`${s} .shop-elek-faq summary::after{content:"+";font-family:var(--elek-mono);font-weight:400;font-size:20px;line-height:1;color:var(--shop-muted)}`]),
    `${s} .shop-elek-faq details[open] summary::after{content:"\\2212"}`,
    `${s} .shop-elek-faq details p{margin:0 0 18px;max-width:64ch;line-height:1.65;color:var(--shop-muted)}`,
    `@media (max-width:860px){${s} .shop-elek-faq{grid-template-columns:1fr}}`,
    `${s} .shop-elek-ti{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:0;background:var(--shop-surface);border-radius:14px;overflow:hidden;align-items:stretch}`,
    `${s} .shop-elek-ti[data-pos="right"] .shop-elek-ti-media{order:2}${s} .shop-elek-ti[data-noimg]{grid-template-columns:1fr}`,
    `${s} .shop-elek-ti-media{position:relative;min-height:340px}${s} .shop-elek-ti-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}`,
    `${s} .shop-elek-ti-text{padding:48px 52px;display:flex;flex-direction:column;justify-content:center;gap:14px}`,
    `${s} .shop-elek-ti-text h2{margin:0;font-size:clamp(24px,2.6vw,34px);line-height:1.1;letter-spacing:-.02em}${s} .shop-elek-ti-text p{margin:0;color:var(--shop-muted);font-size:16px;line-height:1.65;white-space:pre-line;max-width:46ch}`,
    `${s} .shop-elek-ti-text .shop-elek-btn{align-self:flex-start;margin-top:6px}`,
    `@media (max-width:760px){${s} .shop-elek-ti{grid-template-columns:1fr}${s} .shop-elek-ti[data-pos="right"] .shop-elek-ti-media{order:0}${s} .shop-elek-ti-media{min-height:0;aspect-ratio:4/3}${s} .shop-elek-ti-text{padding:24px 20px 28px}}`,
    `${s} .shop-elek-news{background:var(--shop-surface);color:var(--shop-text);border-top:1px solid var(--shop-border)}`,
    `${s} .shop-elek-news-in{max-width:${max};margin:0 auto;padding:44px 20px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px 56px;align-items:center}`,
    `${s} .shop-elek-news h2{margin:0 0 8px;color:inherit}${s} .shop-elek-news p{margin:0;color:var(--shop-muted);line-height:1.55}`,
    `${s} .shop-elek-news-row{display:flex;gap:8px}${s} .shop-elek-news-row label{flex:1}`,
    `${s} .shop-elek-news input[type="email"]{display:block;width:100%;box-sizing:border-box;height:46px;min-height:46px;padding:0 14px;border-radius:6px;border:1px solid var(--shop-border);font:inherit;font-size:16px;background:var(--shop-bg);color:var(--shop-text)}`,
    `${s} .shop-elek-consent{display:flex;gap:8px;align-items:center;min-height:44px;cursor:pointer;font-size:13px;margin-top:12px;opacity:.85}${s} .shop-elek-consent input{accent-color:var(--shop-accent);margin-top:2px}`,
    `${s} .shop-elek-news [role="status"],${s} .shop-elek-news [role="alert"]{margin-top:10px;font-size:14px;opacity:1}`,
    `@media (max-width:760px){${s} .shop-elek-news-in{grid-template-columns:1fr;padding:32px 18px}${s} .shop-elek-news-row{flex-direction:column}${s} .shop-elek-news-row label{flex:none;display:block}${s} .shop-elek-news-row .shop-elek-btn{min-height:46px}}`,
    // ── Categoriepagina en filters
    `${s} .shop-elek-cathead{margin:0 0 22px}`,
    ...(nieuw ? [`${s} .shop-elek-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;font-size:13px;color:var(--shop-muted);margin:0 0 14px}`] : [`${s} .shop-elek-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;font-family:var(--elek-mono);font-size:12px;color:var(--shop-muted);margin:0 0 14px}`]),
    `${s} .shop-elek-crumbs a{color:var(--shop-muted);text-decoration:none}${s} .shop-elek-crumbs a:hover{color:var(--shop-text);text-decoration:underline}`,
    `${s} .shop-elek-crumbs [aria-current]{color:var(--shop-text)}`,
    `${s} .shop-elek-cattitle{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin:0 0 18px}`,
    `${s} .shop-elek-cattitle h1{margin:0;font-size:clamp(30px,3.6vw,44px);font-weight:800;letter-spacing:-.035em;line-height:1.05}`,
    `${s} .shop-elek-cattitle .shop-elek-mono{font-size:13px;color:var(--shop-muted)}`,
    `${s} .shop-elek-subcats{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}`,
    `${s} .shop-elek-subcats a{display:inline-flex;align-items:center;gap:10px;height:40px;padding:0 14px;border:1px solid var(--shop-border);border-radius:6px;color:var(--shop-text);text-decoration:none;font-size:14px;font-weight:500;background:var(--shop-bg)}`,
    ...(nieuw ? [`${s} .shop-elek-subcats a:hover{border-color:var(--shop-text)}${s} .shop-elek-subcats .shop-elek-mono{font-size:13px;color:var(--shop-muted)}`] : [`${s} .shop-elek-subcats a:hover{border-color:var(--shop-text)}${s} .shop-elek-subcats .shop-elek-mono{font-size:12px;color:var(--shop-muted)}`]),
    `@media (max-width:640px){${s} .shop-elek-subcats{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}${s} .shop-elek-subcats a{white-space:nowrap}}`,
    `${s} main aside input[type="checkbox"]{accent-color:var(--shop-accent);width:16px;height:16px}`,
    // ── Vergelijkpagina (gedeeld)
    ...(nieuw ? [`${s} .shop-cmp-t tbody th{font-weight:500}`] : [`${s} .shop-cmp-t tbody th{font-family:var(--elek-mono);font-weight:500}`]),
    `${s} .shop-cmp-img{border-radius:8px;background:var(--elek-plate)!important;border:0!important}${s} .shop-cmp-img img{mix-blend-mode:multiply}`,
    `${s} .shop-cmp-cta{border-radius:6px!important}`,
    // ── Footer
    `${s} .shop-elek-footer{margin-top:56px;background:var(--shop-primary);color:color-mix(in srgb,var(--shop-button-text) 72%,var(--shop-primary))}`,
    `${s} .shop-elek-footer a,${s} .shop-elek-footer button{color:color-mix(in srgb,var(--shop-button-text) 80%,var(--shop-primary));text-decoration:none}`,
    `${s} .shop-elek-footer a:hover,${s} .shop-elek-footer button:hover{color:var(--shop-button-text);text-decoration:underline}`,
    ...(nieuw ? [`${s} .shop-elek-footer-before *{color:inherit!important}`] : [`${s} .shop-elek-footer-before{background:var(--shop-bg);color:var(--shop-text)}`]),
    `${s} .shop-elek-footer-usps{list-style:none;margin:0 auto;padding:22px 20px;max-width:${max};display:flex;flex-wrap:wrap;gap:12px 36px;border-bottom:1px solid color-mix(in srgb,var(--shop-button-text) 14%,transparent);color:var(--shop-button-text);font-size:14px;font-weight:500}`,
    `${s} .shop-elek-footer-usps li{display:inline-flex;align-items:center;gap:8px}`,
    `${s} .shop-elek-footer-main{max-width:${max};margin:0 auto;padding:44px 20px 36px;display:grid;grid-template-columns:minmax(0,1.4fr) repeat(auto-fit,minmax(150px,1fr));gap:32px}`,
    `${s} .shop-elek-footer-name{margin:0 0 10px;font-family:var(--shop-font-heading);font-size:22px;font-weight:800;letter-spacing:-.03em;color:var(--shop-button-text)}`,
    `${s} .shop-elek-footer-about>p{margin:0 0 14px;font-size:14px;line-height:1.6;max-width:42ch}`,
    `${s} .shop-elek-footer address{font-style:normal;display:grid;gap:10px;font-size:14px}`,
    ...(nieuw ? [`${s} .shop-elek-footer address .shop-elek-mono{display:block;font-size:13px;opacity:.7;margin-bottom:2px}`] : [`${s} .shop-elek-footer address .shop-elek-mono{display:block;font-size:12px;opacity:.7;margin-bottom:2px}`]),
    `${s} .shop-elek-footer h2{margin:0 0 14px;font-family:var(--shop-font-heading);font-size:15px;font-weight:600;color:var(--shop-button-text)}`,
    `${s} .shop-elek-footer nav ul{list-style:none;margin:0;padding:0;display:grid;gap:9px;font-size:14px}`,
    `${s} .shop-elek-footer-bottom{max-width:${max};margin:0 auto;padding:18px 20px 28px;display:flex;flex-wrap:wrap;align-items:center;gap:14px 28px;border-top:1px solid color-mix(in srgb,var(--shop-button-text) 14%,transparent);font-size:13px}`,
    `${s} .shop-elek-pay{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}`,
    ...(nieuw ? [`${s} .shop-elek-pay li{padding:4px 8px;border:1px solid color-mix(in srgb,var(--shop-button-text) 22%,transparent);border-radius:4px;font-size:13px;color:var(--shop-button-text)}`] : [`${s} .shop-elek-pay li{padding:4px 8px;border:1px solid color-mix(in srgb,var(--shop-button-text) 22%,transparent);border-radius:4px;font-family:var(--elek-mono);font-size:12px;color:var(--shop-button-text)}`]),
    `${s} .shop-elek-legal{display:flex;flex-wrap:wrap;gap:8px 16px;flex:1}`,
    `${s} .shop-elek-legal button{background:none;border:0;padding:0;font:inherit;cursor:pointer}`,
    `${s} .shop-elek-footer-settings{display:flex;gap:8px;align-items:center;flex-wrap:wrap}`,
    `@media (max-width:760px){${s} .shop-elek-footer-main{grid-template-columns:1fr 1fr;padding-top:32px}${s} .shop-elek-footer-about{grid-column:1/-1}${s} .shop-elek-footer-usps{gap:10px 20px;font-size:13px}}`,
    // Telefoon: losse links en knoppen krijgen een tikvlak van 44 px hoog. Onderaan, zodat deze regels winnen van de
    // basisregels hierboven (zelfde gewicht, latere regel wint).
    `@media (max-width:900px){${s} .shop-elek-textlink,${s} .shop-elek-footer a,${s} .shop-elek-footer button,${s} .shop-elek-crumbs a,${s} main a[href$="/sortering"],`
      + `${s} .shop-elek-pdp a:not([class]),${s} .shop-elek-pdp button:not([class]),${s} .shop-elek-pdp-title a.shop-elek-row-brand,${s} .shop-elek-brand--top{display:inline-flex;align-items:center;min-height:44px}${s} .shop-elek-textlink,${s} .shop-elek-crumbs a,${s} .shop-elek-pdp a.shop-elek-row-brand,${s} .shop-elek-cathead a,${s} .shop-elek-footer nav a{min-width:44px}${s} a.shop-elek-table-title{display:flex;align-items:center;min-height:44px}`
      + `${s} .shop-elek-row-title a,${s} .shop-elek-top-text>a{display:flex;align-items:center;min-height:44px}`
      + `${s} .shop-elek-crumbs{row-gap:0}${s} .shop-elek-footer nav ul{gap:0}${s} .shop-elek-footer address{gap:2px}`
      + `${s} .shop-elek-cmp,${s} .shop-elek-viewswitch button,${s} .shop-elek-subcats a,${s} main select{min-height:44px}`
      + `${s} .shop-elek-search{height:50px;padding-right:2px}${s} .shop-elek-search-go{height:44px}${s} .shop-elek-catbtn{height:50px}`
      + `${s} main select,${s} .shop-elek-footer select{font-size:16px!important}}`,
  ].join('');
}

// Binnenpagina's en rijen in de stijl Elektronica (waarden voor front/vormCss.js): een specificatieblad. Het overzicht
// is een tabel met een kopstrook en een lijn per regel.
export const elektronicaVorm = (s) => vormWaarden(s, {
  rand: 'clamp(16px,1.6vw,20px)',
  'kop-letter': 0.52, kop: 'clamp(32px,4vw,54px)', 'kop-dik': 800, 'kop-spatie': '-.045em', 'kop-regel': 1, kop2: '21px', 'kop2-dik': 700, 'kop2-spatie': '-.02em',
  'vlak-hoek': '8px', bon: 'var(--shop-bg)', 'bon-rand': '1px solid color-mix(in srgb,var(--shop-text) 30%,var(--shop-bg))', 'bon-hoek': '8px', 'bon-pad': '20px', 'veld-hoog': '46px', 'knop-hoog': '48px',
  'foto-verh': 1, 'foto-hoek': '7px', 'foto-lucht': '6%', kaart: '206px', 'kaart-naam': '14px', mand: '84px', 'merk-hoek': '4px',
  knop: 'var(--shop-accent)', 'knop-tekst': '#fff', // alle koopknoppen hetzelfde blauw
})
  // Links staan de rubrieken al: het menu van account en service ligt daarom boven de inhoud.
  + `@media (min-width:961px){${s} .shop-dienst{grid-template-columns:minmax(0,1fr);gap:28px}${s} .shop-dienstmenu{position:static;border-bottom:1px solid var(--shop-border)}${s} .shop-dienstmenu ul{display:flex;flex-wrap:wrap;gap:0 24px;border:0}${s} .shop-dienstmenu a{border:0;white-space:nowrap}${s} .shop-dienstmenu a[aria-current=page]{box-shadow:inset 0 -3px 0 var(--shop-accent)}${s} .shop-dienstmenu a[aria-current=page]::after{content:none}}`
  + `${s} .shop-bonkop{margin:-20px -20px 8px;padding:13px 20px;font-size:16px;letter-spacing:0;background:var(--shop-surface);border-bottom:1px solid var(--shop-border);border-radius:7px 7px 0 0}${s} .shop-bonregel:not(.shop-bontotaal){border-bottom:1px solid var(--shop-border);padding:10px 0}${s} .shop-bonregel.shop-bontotaal{border-top:0;margin-top:0}`
  + `${s} .shop-stap>.shop-kop2{align-items:center}${s} .shop-stap>.shop-kop2::before{font-size:14px;letter-spacing:0;line-height:26px;min-width:26px;text-align:center;border-radius:4px;background:var(--shop-text);color:var(--shop-bg)}`;
