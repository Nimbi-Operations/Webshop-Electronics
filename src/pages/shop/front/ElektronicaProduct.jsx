// Productpagina in de stijl Elektronica (layout.product_page = 'elektronica'). Alleen de weergave: staat en
// handelingen (variant, aantal, in winkelwagen, nu kopen, personalisatie) komen uit Product in ShopPage, net als bij
// de stijl High-end, zodat alles werkt zoals op de gewone productpagina.
// Specificaties staan voorop: naast een compacte galerij de belangrijkste specificaties met plus- en minpunten,
// daaronder alle specificaties per groep en een vergelijkblok met soortgelijke producten. Rechts een vast kooppaneel
// (prijs, uitvoering met prijsverschil, voorraad, levering, knoppen, service); op een telefoon staat het kooppaneel
// onder de galerij en blijft een balk met prijs en knop onderin het scherm staan.
import React, { useContext, useEffect, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ProductExtras, Reviews, Questions, WidgetRows, MerchantScore } from '../ShopWidgets';
import { ProductVideo, VideoThumb, videoMode, SizeChart, Personalisation, PreorderNotice, swatchColor } from '../checkout/ProductPlus';
import { BuyNowButton, ExpressPayButtons } from '../checkout/ExpressButtons';
import { StoreAvailability } from '../omni/OmniStorefront';
import { ProductQuestionLink } from '../service/ShopService';
import { CmsBlocks, BrandTeaser } from './CmsViews';
import { ShopLook, productImg } from './proKit';
import { toonPrijs } from './geld';
import { kiesKnop } from './keuze';
import { ProIcon } from './ProIcons';
import { merchantHidden } from '../merchantVisibility';
import { ColorwayChoice } from './ColorwayChoice';
import { tShop, winkelWoord } from './shopTexts';
import { deliveryText as estimateText, returnCheckText } from '../levering';
import { productAlt } from '../legal/a11y';
import { ReportLink } from '../legal/LegalPages';
import UgcGallery from './UgcGallery';
import ProductSafety from './ProductSafety';
import { deliveryText } from './ProProduct';
import { specGroups, keySpecs, variantKind, warrantyOf, priceDelta, inTheBox, prosCons, specValue, imgProps } from './elektronicaKit';
import { useElekDetails } from './elektronicaData';
import { useLoad } from './storeData';
import { productPath } from '../productPath';
import { CompareBox } from './ElektronicaCards';
import { fotoSoort } from './fotoSoort';
import { kies, nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel

const enc = encodeURIComponent;
function nav(go, to) { return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }; }

/** Specificatietabel per groep (ook los te gebruiken en te testen). */
export function SpecTable({ attrs }) {
  const groups = specGroups(attrs);
  if (!groups.length) return null;
  return (
    <div className="shop-elek-specs">
      {groups.map((g) => (
        <section key={g.group} className="shop-elek-specgroup" aria-label={g.group}>
          <h3 className="shop-elek-mono">{g.group}</h3>
          <dl>{g.rows.map((r) => <div key={r.key}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>
        </section>
      ))}
    </div>
  );
}

/** Plus- en minpunten van de winkel (kenmerken pluspunten en minpunten, puntkomma als scheiding). */
export function ProsCons({ pc }) {
  if (!pc.plus.length && !pc.min.length) return null;
  return (
    <section className="shop-elek-proscons" aria-labelledby="shop-elek-pc-h">
      <h2 id="shop-elek-pc-h" className="shop-sr-only">{tNL("Plus- en minpunten")}</h2>
      {pc.plus.length > 0 && (
        <div>
          <h3>{tNL("Pluspunten")}</h3>
          <ul data-kind="plus">{pc.plus.map((x) => <li key={x}><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>{x}</li>)}</ul>
        </div>
      )}
      {pc.min.length > 0 && (
        <div>
          <h3>{tNL("Minpunten")}</h3>
          <ul data-kind="min">{pc.min.map((x) => <li key={x}><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>{x}</li>)}</ul>
        </div>
      )}
    </section>
  );
}

/**
 * Vergelijkblok: dit product naast twee of drie populaire producten uit dezelfde categorie, met de kernspecificaties
 * van dit product als rijen, plus prijs en levering. Elke kolom heeft een vinkje Vergelijk voor de vergelijkbalk.
 */
export function CompareStrip({ api, p, go, root, eur, compare, estimate, onToon = null }) {
  const cat = p.category || null;
  const url = cat ? `/products?limit=5&sort=popular&categories=${enc(cat)}` : null;
  const [d] = useLoad(api, url ? `elek-same|${url}` : null, () => api(url));
  const others = (Array.isArray(d?.products) ? d.products : []).filter((x) => x.ref !== p.ref).slice(0, 3);
  const details = useElekDetails(api, others.map((x) => x.ref));
  const val = (attrs, key) => specValue(attrs, String(key).toLowerCase().split('.').pop().replace(/[\s-]+/g, '_'));
  const cols = [{ self: true, x: { ...p, price: kies(p.variants?.[0]?.price, toonPrijs(p.variants, null, p.variants?.[0]).price) ?? null }, attrs: p.attributes, when: estimate }, ...others.map((x) => ({ x, attrs: details[x.ref]?.attributes, when: estimateText(details[x.ref]?.delivery) }))];
  // Een rij die bij twee of meer producten leeg is, vergelijkt niets; blijven er minder dan drie rijen over, dan ook de tabel niet.
  const rows = keySpecs(p.attributes, 6).filter((r) => !nieuw() || cols.filter((c) => !val(c.attrs, r.key)).length < 2);
  const toon = others.length > 0 && rows.length >= kies(1, 3);
  useEffect(() => { onToon?.(toon); }, [toon]); // eslint-disable-line react-hooks/exhaustive-deps -- alleen als het blok verschijnt of wegvalt
  if (!toon) return null;
  return (
    <section id="shop-elek-vergelijk" className="shop-elek-section" aria-labelledby="shop-elek-cmp-h">
      <div className="shop-elek-section-head"><h2 id="shop-elek-cmp-h">{tNL("Vergelijk met soortgelijke producten")}</h2></div>
      <div className="shop-elek-tablewrap" role="region" aria-labelledby="shop-elek-cmp-h" tabIndex={0}>
        <table className="shop-elek-table shop-elek-cmptable">
          <thead>
            <tr>
              <td />
              {cols.map((c) => (
                <th key={c.x.ref} scope="col" data-self={c.self ? '1' : undefined}>
                  <span className="shop-elek-table-img">{productImg(c.x.image || c.x.images?.[0]) && <img {...imgProps(c.x.image || c.x.images[0], 56)} alt="" loading="lazy" width="56" height="56" />}</span>
                  {c.self ? <span className="shop-elek-table-title">{tNL("Dit product")}</span>
                    : <a className="shop-elek-table-title" href={`${root}${productPath(c.x)}`} onClick={nav(go, productPath(c.x))}>{c.x.title}</a>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key}>
                <th scope="row">{r.label}</th>
                {cols.map((c) => <td key={c.x.ref} data-self={c.self ? '1' : undefined}>{val(c.attrs, r.key) || '-'}</td>)}
              </tr>
            ))}
            <tr>
              <th scope="row">{tNL("Prijs")}</th>
              {cols.map((c) => <td key={c.x.ref} data-self={c.self ? '1' : undefined}><b>{c.x.price != null ? eur(c.x.price) : '-'}</b></td>)}
            </tr>
            <tr>
              <th scope="row">{tNL("Levering")}</th>
              {cols.map((c) => <td key={c.x.ref} data-self={c.self ? '1' : undefined}>{c.when || '-'}</td>)}
            </tr>
            {compare && (
              <tr>
                <th scope="row"><span className="shop-sr-only">{tNL("Vergelijk")}</span></th>
                {cols.map((c) => <td key={c.x.ref} data-self={c.self ? '1' : undefined}><CompareBox p={c.x} compare={compare} /></td>)}
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ElektronicaProductView(props) {
  const { p, img, setImg, variant, setVariant, qty, setQty, msg, err, setErr, ins, setIns, extras, plus = {}, pers, setPers, missing, preorder, add, ready, lineFor,
    api, go, token, wish, compare, wcfg, root = '', eur, swatchOf, textOnly, Err } = props;
  const colorways = Array.isArray(props.colorways) ? props.colorways : [];
  const pickColorway = props.pickColorway || (() => {});
  const sizeVariants = Array.isArray(props.sizeVariants) ? props.sizeVariants : p.variants;
  const base = props.baseVariant !== undefined ? props.baseVariant : p.variants[0];
  const { info } = useContext(ShopLook);
  const [showVideo, setShowVideo] = useState(false);
  const [vergelijk, setVergelijk] = useState(false); // staat het vergelijkblok er? Zo niet, dan ook geen tab ernaartoe
  const hasVideo = !!videoMode(extras?.video);
  const images = Array.isArray(props.images) ? props.images : (p.images || []);
  const n = images.length;
  const cur = images[img] || images[0];
  const { price, list, from } = toonPrijs(sizeVariants, variant, base); // nog niets gekozen en de prijzen verschillen: "vanaf"
  const onSale = list != null && price != null && Number(list) > Number(price) + 0.004;
  const pct = onSale ? Math.round((1 - Number(price) / Number(list)) * 100) : 0;
  const desc = textOnly(p.description);
  const parts = String(p.category || '').split('>').map((x) => x.trim()).filter(Boolean);
  const m = p.merchant || {};
  const anyStock = sizeVariants.some((v) => v.in_stock);
  const estimate = anyStock ? estimateText(p.delivery) : null;
  const returnText = returnCheckText(info);
  const warranty = warrantyOf(p.attributes);
  const specs = keySpecs(p.attributes);
  const groups = specGroups(p.attributes);
  const sizes = sizeVariants.map((v) => v.size).filter(Boolean);
  const kind = variantKind(sizes) || tNL("Uitvoering");
  const choose = sizeVariants.length > 1 || sizes.length > 0;
  // Kleur alleen bij de uitvoering als die verschilt (anders staat bij elke knop hetzelfde "Zwart").
  const showColor = !colorways.length && new Set(sizeVariants.map((v) => v.color || '')).size > 1;
  const box = inTheBox(p.attributes);
  const state = !variant ? (anyStock ? 'in' : 'out') : variant.in_stock ? (variant.stock != null && variant.stock <= 3 ? 'low' : 'in') : 'out';
  const stockText = !variant ? (anyStock ? tNL("Op voorraad") : preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht"))
    : !variant.in_stock ? (preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht"))
      : variant.stock != null && variant.stock <= 5 ? tNLt`Nog ${variant.stock} op voorraad` : tNL("Op voorraad");
  const maxQty = Math.max(1, Math.min(10, variant && !variant.in_stock && preorder ? 10 : variant?.stock ?? 10));
  const step = (d) => setImg((i) => ((Number(i) || 0) + d + n) % n);
  const inCompare = !!compare && compare.refs.includes(p.ref);
  const service = [
    { icon: 'truck', title: tNL("Bezorging"), sub: estimate || deliveryText(m.shipping_days) || (m.free_shipping_from != null ? (Number(m.free_shipping_from) === 0 ? tNL("Gratis verzending") : tNLt`Gratis verzending vanaf ${eur(m.free_shipping_from)}`) : tNL("Met track & trace")) },
    returnText && { icon: 'return', title: tNL("Retour"), sub: returnText },
    warranty && { icon: 'shield', title: tNL("Garantie"), sub: warranty },
    { icon: 'lock', title: tNL("Veilig betalen"), sub: tNL("Versleuteld afrekenen") },
  ].filter(Boolean);
  const tabs = [
    groups.length > 0 && { id: 'shop-elek-specificaties', label: tNL("Specificaties") },
    kies(true, vergelijk) && { id: 'shop-elek-vergelijk', label: tNL("Vergelijken") },
    desc && { id: 'shop-elek-overzicht', label: tNL("Omschrijving") },
    { id: 'shop-elek-reviews', label: tNL("Reviews") },
    wcfg?.reviews?.questions !== false && { id: 'shop-elek-vragen', label: tNL("Vragen") },
  ].filter(Boolean);
  const pc = prosCons(p.attributes);
  const needsChoice = choose && !variant;
  const buyNow = () => {
    if (needsChoice) { document.getElementById('shop-elek-options')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    add();
  };
  return (
    <div className="shop-elek-pdp-wrap">
      <nav aria-label={tNL("Kruimelpad")} className="shop-elek-crumbs">
        <a href={root || '/'} onClick={nav(go, '/')}>{tNL("Home")}</a>
        {parts.map((part, i) => {
          const path = parts.slice(0, i + 1).join(' > ');
          return <React.Fragment key={path}><span aria-hidden="true">/</span><a href={`${root}/?categorie=${enc(path)}`} onClick={nav(go, `/?categorie=${enc(path)}`)}>{tShop(part)}</a></React.Fragment>;
        })}
      </nav>
      <div className="shop-elek-pdp-title">
        {p.brand && <a className="shop-elek-row-brand" href={`${root}/?merk=${enc(p.brand)}`} onClick={nav(go, `/?merk=${enc(p.brand)}`)}>{p.brand}</a>}
        <h1>{p.title}</h1>
        {tabs.length > 1 && (
          <nav className="shop-elek-tabs" aria-label={tNL("Op deze pagina")}>
            <ul>{tabs.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}</ul>
          </nav>
        )}
      </div>
      <div className="shop-elek-pdp">
        <div className="shop-elek-pdp-top">
          <div className="shop-elek-gallery">
            {showVideo && hasVideo ? <ProductVideo video={extras.video} start style={{ marginTop: 0 }} /> : (
              <div className="shop-elek-stage">
                {cur && <img key={cur} onLoad={nieuw() ? fotoSoort : undefined} {...imgProps(cur, 640)} sizes="(max-width: 900px) 100vw, 640px" alt={p.image_alt?.[cur] || productAlt(p, colorways.find((c) => c.key === props.colorway)?.label || null)} width="800" height="800" fetchpriority="high" />}
                {n > 1 && <>
                  <span className="shop-elek-stage-count" aria-hidden="true">{(images.indexOf(cur) + 1) || 1}/{n}</span>
                  <button type="button" className="shop-elek-arrow" style={{ left: 8 }} aria-label={tNL("Vorige foto")} onClick={() => step(-1)}><ProIcon name="left" /></button>
                  <button type="button" className="shop-elek-arrow" style={{ right: 8 }} aria-label={tNL("Volgende foto")} onClick={() => step(1)}><ProIcon name="right" /></button>
                </>}
              </div>
            )}
            {(n > 1 || hasVideo) && (
              <div className="shop-elek-thumbs">
                {images.slice(0, hasVideo ? 5 : 6).map((u, i) => (
                  <button key={u} type="button" aria-label={tNLt`Foto ${i + 1} van ${n}`} aria-current={u === cur && !showVideo ? 'true' : undefined} onClick={() => { setShowVideo(false); setImg(i); }}>
                    <img onLoad={nieuw() ? fotoSoort : undefined} {...imgProps(u, 64)} alt="" loading="lazy" width="64" height="64" />
                  </button>
                ))}
                {hasVideo && <VideoThumb video={extras.video} className="shop-elek-thumbvid" active={showVideo} onClick={() => setShowVideo(true)} />}
              </div>
            )}
          </div>
          <div className="shop-elek-keys">
            {specs.length > 0 && (
              <section aria-labelledby="shop-elek-keys-h">
                <h2 id="shop-elek-keys-h">{tNL("Belangrijkste specificaties")}</h2>
                <dl className="shop-elek-keyspecs">
                  {specs.map((x) => <div key={x.key}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}
                </dl>
              </section>
            )}
            <ProsCons pc={pc} />
          </div>
        </div>
        <aside className="shop-elek-buy" aria-label={tNL("Kopen")}>
          <div className="shop-elek-pricebox">
            <div className="shop-elek-pricerow">
              <span className={`shop-elek-bigprice${onSale ? ' shop-elek-amount--sale' : ''}`}>{nieuw() && (from && <small className="shop-vanaf">{tNL("vanaf")} </small>)}{eur(price)}</span>
              {onSale && <s className="shop-elek-old"><span className="shop-sr-only">{tNL("Oude prijs")} </span>{eur(list)}</s>}
              {onSale && <span className="shop-elek-off">{tNLt`${pct}% korting`}</span>}
            </div>
            <span className="shop-elek-vat">{tNL("Inclusief btw")}</span>
          </div>
          <ColorwayChoice pro colorways={colorways} value={props.colorway ?? null} onPick={pickColorway} dotOf={(c) => swatchColor(c, plus.swatches, swatchOf)} />
          {choose && (
            <fieldset className="shop-elek-options" id="shop-elek-options">
              <legend><span>{kind}</span><SizeChart chart={extras?.size_chart} /></legend>
              <div>
                {sizeVariants.map((v) => {
                  const orderable = v.in_stock || !!preorder;
                  const dot = v.color && showColor ? swatchColor(v.color, plus.swatches, swatchOf) : null;
                  const delta = priceDelta(v, sizeVariants, eur);
                  return (
                    <button key={v.sku_ref} type="button" className="shop-elek-option" disabled={!orderable} aria-pressed={variant?.sku_ref === v.sku_ref}
                      title={!v.in_stock && preorder ? preorder.text : undefined} onClick={() => { setVariant(v); setErr(null); }}>
                      <span className="shop-elek-option-name">
                        {dot && <i aria-hidden="true" data-kleur="" style={{ background: dot }} />}
                        {[v.size, showColor ? v.color : null].filter(Boolean).join(' ') || tNL("Standaard")}
                      </span>
                      <span className="shop-elek-option-sub">{!v.in_stock ? (preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht")) : (delta || eur(v.price))}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}
          <PreorderNotice preorder={preorder} variant={variant} />
          <StoreAvailability api={api} refId={p.ref} variant={variant} />
          <Personalisation fields={extras?.personalisation} values={pers} onChange={setPers} missing={missing} />
          {props.typeBox || null}
          <div className="shop-elek-status">
            <span className="shop-elek-stock" data-state={state}><span className="shop-elek-led" aria-hidden="true" />{stockText}</span>
            {estimate && <span className="shop-elek-delivery"><ProIcon name="truck" size={16} />{estimate}</span>}
          </div>
          <ProductExtras api={api} refId={p.ref} variant={variant} product={p} go={go} onData={setIns} hideDelivery={!!estimate}
            icon={(name) => <ProIcon name={name} size={15} style={{ display: 'inline-block', verticalAlign: '-2px' }} />} />
          <div className="shop-elek-addrow">
            <select aria-label={tNL("Aantal")} value={qty} onChange={(e) => setQty(Number(e.target.value))}>
              {Array.from({ length: maxQty }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
            </select>
            <button type="button" className="shop-elek-add" onClick={add}><ProIcon name="bag" />{winkelWoord("In winkelwagen")}</button>
          </div>
          <div className="shop-elek-secondary">
            {compare && (
              <label className="shop-elek-cmp">
                <input type="checkbox" checked={inCompare} disabled={!inCompare && compare.refs.length >= 4} onChange={() => compare.toggle(p.ref)} />
                <span>{tNL("Vergelijk")}</span>
              </label>
            )}
            {inCompare && compare.refs.length > 1 && <a href={`${root}/vergelijken`} onClick={nav(go, '/vergelijken')} className="shop-elek-textlink">{tNLt`Bekijk ${compare.refs.length} producten naast elkaar`}</a>}
            {wish && <button type="button" className="shop-elek-ghost" aria-pressed={wish.refs.includes(p.ref)} onClick={() => wish.toggle(p.ref)}>
              <ProIcon name="heart" size={17} style={wish.refs.includes(p.ref) ? { fill: 'currentColor' } : undefined} />{wish.refs.includes(p.ref) ? tNL("Bij je favorieten") : tNL("Favoriet")}</button>}
            {plus.express?.buy_now && <BuyNowButton className="shop-elek-ghost" api={api} go={go} line={lineFor} validate={ready} onError={setErr} />}
          </div>
          {(plus.express?.apple_pay || plus.express?.google_pay) && <div><ExpressPayButtons api={api} go={go} plus={plus} token={token} root={root} express validate={ready}
            estimate={(price ?? 0) * qty} getCart={async () => { const c = await api('/cart', { method: 'POST', body: { lines: [lineFor()] } }); if (c.unavailable?.length || !c.quote?.parts?.length) throw new Error(tNL("Dit artikel is nu niet leverbaar.")); return c; }} /></div>}
          <Err text={err} />
          {msg && <div role="status" className="shop-elek-added">{msg} <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNL("Naar winkelwagen")}</a></div>}
          <ul className="shop-elek-service-list">
            {service.map((x) => <li key={x.icon}><ProIcon name={x.icon} size={17} /><span><b>{x.title}</b>{x.sub}</span></li>)}
          </ul>
          <ProductQuestionLink api={api} go={go} refId={p.ref} />
          {p.merchant && !merchantHidden() && <div className="shop-elek-merchant">{tNL("Verkocht en verzonden door")} <b>{p.merchant.name}</b>{wcfg?.reviews?.merchant_reviews !== false && <MerchantScore api={api} slug={p.merchant.slug} />}</div>}
        </aside>
        <div className="shop-elek-pdp-rest">
          {groups.length > 0 && (
            <section id="shop-elek-specificaties" className="shop-elek-section" aria-labelledby="shop-elek-specs-h">
              <div className="shop-elek-section-head">
                <h2 id="shop-elek-specs-h">{tNL("Alle specificaties")}</h2>
              </div>
              <SpecTable attrs={p.attributes} />
            </section>
          )}
          <CompareStrip api={api} p={p} go={go} root={root} eur={eur} compare={compare} estimate={estimate} onToon={setVergelijk} />
          {desc && (
            <section id="shop-elek-overzicht" className="shop-elek-section" aria-labelledby="shop-elek-overzicht-h">
              <h2 id="shop-elek-overzicht-h">{tNL("Omschrijving")}</h2>
              <div className="shop-elek-overview" data-box={box.length > 0 ? '1' : undefined}>
                <div className="shop-elek-desc">{desc}</div>
                {box.length > 0 && (
                  <aside className="shop-elek-inbox" aria-labelledby="shop-elek-inbox-h">
                    <h3 id="shop-elek-inbox-h">{tNL("In de doos")}</h3>
                    <ul>{box.map((x) => <li key={x}>{x}</li>)}</ul>
                  </aside>
                )}
              </div>
              {p.brand && <BrandTeaser api={api} brand={p.brand} root={root} go={go} />}
              <CmsBlocks api={api} placement="product_info" brand={p.brand || null} category={p.category || null} root={root} go={go} style={{ marginTop: 16 }} />
            </section>
          )}
          {!desc && <CmsBlocks api={api} placement="product_info" brand={p.brand || null} category={p.category || null} root={root} go={go} style={{ marginTop: 32 }} />}
          {p.safety && <div className="shop-elek-section"><ProductSafety safety={p.safety} /></div>}
          <div id="shop-elek-reviews" className="shop-elek-anchor"><Reviews api={api} refId={p.ref} token={token} cfg={wcfg} summary={ins?.review_summary || null} /></div>
          {wcfg?.ugc?.enabled && wcfg?.ugc?.product?.enabled !== false && <UgcGallery api={api} go={go} root={root} placement="product" refId={p.ref} />}
          {wcfg?.reviews?.questions !== false && <div id="shop-elek-vragen" className="shop-elek-anchor"><Questions api={api} refId={p.ref} /></div>}
          <WidgetRows api={api} page="product" refId={p.ref} go={go} token={token} />
          <ReportLink go={go} root={root} refId={p.ref} style={{ marginTop: 24 }} />
        </div>
      </div>
      <div className="shop-elek-buybar" role="region" aria-label={tNL("Kopen")}>
        <div className="shop-elek-buybar-price">
          <span className={`shop-elek-amount${onSale ? ' shop-elek-amount--sale' : ''}`}>{nieuw() && (from && <small className="shop-vanaf">{tNL("vanaf")} </small>)}{eur(price)}</span>
          <span className="shop-elek-buybar-stock" data-state={state}>{stockText}</span>
        </div>
        <button type="button" className="shop-elek-add" onClick={buyNow}>{needsChoice ? kies(tNLt`Kies ${kind.toLowerCase()}`, kiesKnop(kind)) : winkelWoord("In winkelwagen")}</button>
      </div>
    </div>
  );
}
