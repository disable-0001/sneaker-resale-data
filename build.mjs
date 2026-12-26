// node build.mjs: writes the page "Resale above retail?" in docs/ from the CSV tables of this repository.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const SITE = "https://disable-0001.github.io/sneaker-resale-data/", REPO = "https://github.com/disable-0001/sneaker-resale-data", H = "https://barcodes.gg/";
const csv = (f) => { const [h, ...r] = readFileSync(f, "utf8").trim().split(/\r?\n/).map((l) => l.match(/("[^"]*"|[^,]*)(,|$)/g).map((x) => x.replace(/,$/, "").replace(/^"|"$/g, ""))); return r.map((x) => Object.fromEntries(h.map((k, i) => [k, x[i] === "" || isNaN(x[i]) ? x[i] : +x[i]]))); };
const item = (name, r) => ({ name, n: r.styles, v: r.median_premium_ratio_vat16, s: r.median_premium_ratio, b: r.below_retail_pct_vat16, d: r.above_2x_pct });
const brands = csv("resale-premium/by_brand.csv").map((r) => item(r.brand, r));
const models = csv("resale-premium/by_model_top_bottom.csv").map((r) => item(r.model, r)).sort((a, b) => b.v - a.v);
const years = csv("resale-premium/by_release_year.csv").filter((r) => r.styles >= 300).map((r) => item(String(r.release_year), r));
const sizes = csv("size-premium/by_size.csv").filter((r) => r.group === "ALL" && r.styles >= 70).map((r) => ({ eu: r.eu_size, n: r.styles, a: r.median_ask_vs_style_median, g: r.median_bid_ask_spread_pct }));
const items = [...brands, ...models];
const T = {
  en: { dir: "", name: "English", title: "Which sneakers resell above retail? By brand, model and size", h1: "Do these sneakers resell above retail?",
    description: "Pick a brand or a model and a size. See how StockX asks in Europe compare with the retail price, and which sizes cost more. Data of 37,059 styles.",
    short: "Often only a little. In our data the median StockX ask in Europe is 19% above the US retail price with VAT, and 29% of the styles ask less than retail. The best sellers are weaker: 46 of the top 100 ask less than retail. Older releases ask more, and very large sizes ask about 70% more than the middle size of the same shoe.",
    pick: "Brand or model", brands: "Brands", models: "Models with the highest and lowest asks", size: "EU size",
    w: { v: "Median ask against retail, with VAT", s: "The same without VAT, as a seller sees it", b: "Styles that ask less than retail, with VAT", d: "Styles that ask more than twice the retail price, without VAT", a: "EU {s} against the middle size of the same shoe", g: "Gap between bid and ask in EU {s}", n: "{n} styles in this group. The size figures come from the 200 best sellers of all brands ({m} have an ask in EU {s})." },
    note: "An ask is an offer to sell, not a sale. A pair can sell for less or not at all. Data of 27 October 2026. The comparison uses the US retail price without sales tax and an estimate of 16% for VAT. Do not multiply the two figures: they come from different groups of styles. StockX and shipping fees are not included.",
    tB: "All brands", tM: "Model families with the highest and lowest asks", tY: "By release year", tS: "By size", th: ["", "Ask against retail, with VAT", "Below retail", "Styles"], ths: ["EU size", "Ask against the middle size", "Gap between bid and ask", "Styles"],
    faqT: "Questions", faq: [["Which brands ask the most above retail?", "Of the brands with 300 styles or more: Vans with 60% above retail, HOKA and Crocs with 42% and Saucony with 39%. Nike, adidas and Jordan ask 14% to 16% above retail."], ["Which models ask the most and the least?", "Nike SB Dunk asks 81% above retail, Vans Old Skool 61% and Vans Authentic 59%. Nike Shox asks 12% less than retail, and Nike Mercurial and Nike Vomero 4% less."], ["Do sneakers gain value with age?", "Older releases ask more: 61% above retail for 2020 releases and 10% for 2026 releases. This does not show that a pair gains value. Styles that nobody wants can leave the market, so the older group looks stronger."], ["Which size is the cheapest on resale?", "EU 42 to 44.5: about 4% to 5% below the middle size of the same shoe. EU 49.5 asks 35% more, EU 50.5 asks 69% more and EU 51.5 asks 71% more."]],
    links: [["Study: resale premium by brand, model and year", "research/sneaker-resale-premium-2026"], ["Study: the size premium on StockX", "research/sneaker-size-premium-2026"], ["Study: retail prices 2020 to 2026", "research/sneaker-retail-prices-2020-2026"], ["Current prices per size for one style code: sneaker price API", "sneaker-price-api"]], calc: "Calculator: what do StockX, GOAT and eBay pay out?", calcDir: "", data: "All tables as CSV files",
    who: "Made by Barcodes.gg, a barcode and price data service for sneakers. The figures come from our own price records. Barcodes.gg is not a partner of StockX or of the brands." },
  de: { dir: "de/", name: "Deutsch", title: "Welche Sneaker kosten im Resale mehr als im Laden? Nach Marke und Größe", h1: "Kosten diese Sneaker im Resale mehr als im Laden?",
    description: "Marke oder Modell und Größe wählen: So liegen die StockX-Angebote in Europa gegenüber dem Ladenpreis, und diese Größen kosten mehr. Daten von 37.059 Modellen.",
    short: "Oft nur etwas mehr. In unseren Daten liegt das mittlere StockX-Angebot in Europa mit Mehrwertsteuer 19 % über dem US-Ladenpreis, und 29 % der Modelle werden unter dem Ladenpreis angeboten. Bei den Bestsellern ist es schwächer: 46 der Top 100 liegen unter dem Ladenpreis. Ältere Modelle kosten mehr, und sehr große Größen kosten rund 70 % mehr als die mittlere Größe desselben Schuhs.",
    pick: "Marke oder Modell", brands: "Marken", models: "Modelle mit den höchsten und niedrigsten Angeboten", size: "EU-Größe",
    w: { v: "Mittleres Angebot gegenüber dem Ladenpreis, mit MwSt.", s: "Dasselbe ohne MwSt., aus Sicht des Verkäufers", b: "Modelle unter dem Ladenpreis, mit MwSt.", d: "Modelle über dem doppelten Ladenpreis, ohne MwSt.", a: "EU {s} gegenüber der mittleren Größe desselben Schuhs", g: "Abstand zwischen Gebot und Angebot in EU {s}", n: "{n} Modelle in dieser Gruppe. Die Größenwerte stammen von den 200 Bestsellern aller Marken ({m} haben ein Angebot in EU {s})." },
    note: "Ein Angebot (Ask) ist kein Verkauf. Ein Paar kann für weniger oder gar nicht verkauft werden. Daten vom 27. Oktober 2026. Verglichen wird mit dem US-Ladenpreis ohne Verkaufssteuer und mit geschätzten 16 % für die Mehrwertsteuer. Die beiden Werte bitte nicht multiplizieren: Sie stammen aus verschiedenen Gruppen von Modellen. Gebühren und Versand von StockX sind nicht enthalten.",
    tB: "Alle Marken", tM: "Modellreihen mit den höchsten und niedrigsten Angeboten", tY: "Nach Erscheinungsjahr", tS: "Nach Größe", th: ["", "Angebot gegenüber Ladenpreis, mit MwSt.", "Unter Ladenpreis", "Modelle"], ths: ["EU-Größe", "Gegenüber der mittleren Größe", "Abstand Gebot und Angebot", "Modelle"],
    faqT: "Fragen", faq: [["Welche Marken liegen am weitesten über dem Ladenpreis?", "Unter den Marken mit mindestens 300 Modellen: Vans mit 60 % über dem Ladenpreis, HOKA und Crocs mit 42 % und Saucony mit 39 %. Nike, adidas und Jordan liegen 14 % bis 16 % darüber."], ["Welche Modelle kosten am meisten und am wenigsten?", "Nike SB Dunk liegt 81 % über dem Ladenpreis, Vans Old Skool 61 % und Vans Authentic 59 %. Nike Shox liegt 12 % unter dem Ladenpreis, Nike Mercurial und Nike Vomero 4 % darunter."], ["Werden Sneaker mit dem Alter wertvoller?", "Ältere Modelle werden teurer angeboten: 61 % über dem Ladenpreis bei Modellen von 2020 und 10 % bei Modellen von 2026. Das beweist keinen Wertzuwachs. Modelle, die niemand will, können vom Markt verschwinden, und die ältere Gruppe sieht dadurch stärker aus."], ["Welche Größe ist im Resale am günstigsten?", "EU 42 bis 44,5: rund 4 % bis 5 % unter der mittleren Größe desselben Schuhs. EU 49,5 kostet 35 % mehr, EU 50,5 69 % mehr und EU 51,5 71 % mehr."]],
    links: [["Studie: Resale-Aufschlag nach Marke, Modell und Jahr (Englisch)", "research/sneaker-resale-premium-2026"], ["Studie: Größenaufschlag auf StockX (Englisch)", "research/sneaker-size-premium-2026"], ["Studie: Ladenpreise 2020 bis 2026 (Englisch)", "research/sneaker-retail-prices-2020-2026"], ["Aktuelle Preise je Größe für einen Style-Code: Sneaker-Preis-API (Englisch)", "sneaker-price-api"]], calc: "Rechner: Was zahlen StockX, GOAT und eBay aus?", calcDir: "de/", data: "Alle Tabellen als CSV-Dateien",
    who: "Von Barcodes.gg, einem Dienst für Barcode- und Preisdaten von Sneakern. Die Zahlen stammen aus unseren eigenen Preisaufzeichnungen. Barcodes.gg ist kein Partner von StockX oder der Marken." },
  fr: { dir: "fr/", name: "Français", title: "Quelles sneakers se revendent au-dessus du prix neuf ? Par marque et taille", h1: "Ces sneakers se revendent-elles au-dessus du prix boutique ?",
    description: "Choisissez une marque ou un modèle et une taille : comparez les offres StockX en Europe avec le prix boutique et voyez les tailles les plus chères. 37 059 modèles.",
    short: "Souvent de peu. Dans nos données, l’offre médiane sur StockX en Europe dépasse de 19 % le prix boutique américain, TVA comprise, et 29 % des modèles sont proposés sous le prix boutique. Les meilleures ventes font moins bien : 46 modèles du top 100 sont sous le prix boutique. Les sorties plus anciennes sont plus chères, et les très grandes tailles coûtent environ 70 % de plus que la taille médiane de la même paire.",
    pick: "Marque ou modèle", brands: "Marques", models: "Modèles aux offres les plus hautes et les plus basses", size: "Taille EU",
    w: { v: "Offre médiane par rapport au prix boutique, TVA comprise", s: "La même hors TVA, vue par le vendeur", b: "Modèles sous le prix boutique, TVA comprise", d: "Modèles à plus du double du prix boutique, hors TVA", a: "EU {s} par rapport à la taille médiane de la même paire", g: "Écart entre l’enchère et l’offre en EU {s}", n: "{n} modèles dans ce groupe. Les chiffres par taille viennent des 200 meilleures ventes, toutes marques ({m} ont une offre en EU {s})." },
    note: "Une offre (ask) n’est pas une vente. Une paire peut se vendre moins cher ou pas du tout. Données du 27 octobre 2026. La comparaison utilise le prix boutique américain hors taxe et une estimation de 16 % pour la TVA. Ne multipliez pas les deux chiffres : ils viennent de groupes de modèles différents. Les frais StockX et la livraison ne sont pas compris.",
    tB: "Toutes les marques", tM: "Familles de modèles aux offres les plus hautes et les plus basses", tY: "Par année de sortie", tS: "Par taille", th: ["", "Offre par rapport au prix boutique, TVA comprise", "Sous le prix boutique", "Modèles"], ths: ["Taille EU", "Par rapport à la taille médiane", "Écart enchère et offre", "Modèles"],
    faqT: "Questions", faq: [["Quelles marques dépassent le plus le prix boutique ?", "Parmi les marques avec 300 modèles ou plus : Vans avec 60 % au-dessus du prix boutique, HOKA et Crocs avec 42 % et Saucony avec 39 %. Nike, adidas et Jordan sont 14 % à 16 % au-dessus."], ["Quels modèles sont les plus chers et les moins chers ?", "La Nike SB Dunk est 81 % au-dessus du prix boutique, la Vans Old Skool 61 % et la Vans Authentic 59 %. La Nike Shox est 12 % sous le prix boutique, les Nike Mercurial et Nike Vomero 4 % en dessous."], ["Les sneakers prennent-elles de la valeur avec le temps ?", "Les sorties plus anciennes sont proposées plus cher : 61 % au-dessus du prix boutique pour les sorties de 2020 et 10 % pour celles de 2026. Cela ne prouve pas qu’une paire prend de la valeur. Les modèles que personne ne veut peuvent quitter le marché, et le groupe ancien paraît alors plus fort."], ["Quelle taille est la moins chère à la revente ?", "EU 42 à 44,5 : environ 4 % à 5 % sous la taille médiane de la même paire. EU 49,5 coûte 35 % de plus, EU 50,5 69 % de plus et EU 51,5 71 % de plus."]],
    links: [["Étude : prime de revente par marque, modèle et année (anglais)", "research/sneaker-resale-premium-2026"], ["Étude : prime de taille sur StockX (anglais)", "research/sneaker-size-premium-2026"], ["Étude : prix boutique de 2020 à 2026 (anglais)", "research/sneaker-retail-prices-2020-2026"], ["Prix actuels par taille pour un code produit : API de prix de sneakers (anglais)", "sneaker-price-api"]], calc: "Calculateur : combien versent StockX, GOAT et eBay ?", calcDir: "fr/", data: "Tous les tableaux en fichiers CSV",
    who: "Créé par Barcodes.gg, un service de données de codes-barres et de prix pour les sneakers. Les chiffres viennent de nos propres relevés de prix. Barcodes.gg n’est pas partenaire de StockX ni des marques." },
  es: { dir: "es/", name: "Español", title: "¿Qué zapatillas se revenden por encima del precio de tienda? Marca y talla", h1: "¿Estas zapatillas se revenden por encima del precio de tienda?",
    description: "Elige marca o modelo y talla: compara las ofertas de StockX en Europa con el precio de tienda y mira qué tallas cuestan más. Datos de 37.059 modelos.",
    short: "A menudo, solo un poco. En nuestros datos, la oferta mediana en StockX en Europa supera en un 19 % el precio de tienda de EE. UU., con IVA, y el 29 % de los modelos se ofrece por debajo del precio de tienda. Los más vendidos van peor: 46 de los 100 primeros están por debajo. Los lanzamientos más antiguos cuestan más, y las tallas muy grandes cuestan cerca de un 70 % más que la talla mediana del mismo par.",
    pick: "Marca o modelo", brands: "Marcas", models: "Modelos con las ofertas más altas y más bajas", size: "Talla EU",
    w: { v: "Oferta mediana frente al precio de tienda, con IVA", s: "Lo mismo sin IVA, como lo ve el vendedor", b: "Modelos por debajo del precio de tienda, con IVA", d: "Modelos a más del doble del precio de tienda, sin IVA", a: "EU {s} frente a la talla mediana del mismo par", g: "Distancia entre puja y oferta en EU {s}", n: "{n} modelos en este grupo. Los datos de tallas salen de los 200 modelos más vendidos de todas las marcas ({m} tienen oferta en EU {s})." },
    note: "Una oferta (ask) no es una venta. Un par puede venderse por menos o no venderse. Datos del 27 de octubre de 2026. La comparación usa el precio de tienda de EE. UU. sin impuestos y una estimación del 16 % para el IVA. No multipliques las dos cifras: salen de grupos de modelos distintos. No se incluyen las comisiones ni el envío de StockX.",
    tB: "Todas las marcas", tM: "Familias de modelos con las ofertas más altas y más bajas", tY: "Por año de lanzamiento", tS: "Por talla", th: ["", "Oferta frente al precio de tienda, con IVA", "Por debajo del precio de tienda", "Modelos"], ths: ["Talla EU", "Frente a la talla mediana", "Distancia entre puja y oferta", "Modelos"],
    faqT: "Preguntas", faq: [["¿Qué marcas superan más el precio de tienda?", "Entre las marcas con 300 modelos o más: Vans con un 60 % por encima del precio de tienda, HOKA y Crocs con un 42 % y Saucony con un 39 %. Nike, adidas y Jordan están entre un 14 % y un 16 % por encima."], ["¿Qué modelos cuestan más y cuáles menos?", "La Nike SB Dunk está un 81 % por encima del precio de tienda, la Vans Old Skool un 61 % y la Vans Authentic un 59 %. La Nike Shox está un 12 % por debajo, y las Nike Mercurial y Nike Vomero un 4 % por debajo."], ["¿Las zapatillas ganan valor con los años?", "Los lanzamientos más antiguos se ofrecen más caros: un 61 % por encima del precio de tienda los de 2020 y un 10 % los de 2026. Eso no demuestra que un par gane valor. Los modelos que nadie quiere pueden salir del mercado, y el grupo antiguo parece más fuerte."], ["¿Qué talla es la más barata en la reventa?", "De la EU 42 a la 44,5: entre un 4 % y un 5 % por debajo de la talla mediana del mismo par. La EU 49,5 cuesta un 35 % más, la EU 50,5 un 69 % más y la EU 51,5 un 71 % más."]],
    links: [["Estudio: prima de reventa por marca, modelo y año (inglés)", "research/sneaker-resale-premium-2026"], ["Estudio: la prima de talla en StockX (inglés)", "research/sneaker-size-premium-2026"], ["Estudio: precios de tienda de 2020 a 2026 (inglés)", "research/sneaker-retail-prices-2020-2026"], ["Precios actuales por talla para un código de estilo: API de precios de zapatillas", "es/api-precios-zapatillas"]], calc: "Calculadora: ¿cuánto pagan StockX, GOAT y eBay?", calcDir: "es/", data: "Todas las tablas en archivos CSV",
    who: "Hecho por Barcodes.gg, un servicio de datos de códigos de barras y precios de zapatillas. Las cifras salen de nuestro propio registro de precios. Barcodes.gg no es socio de StockX ni de las marcas." },
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"), json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const alts = Object.entries(T).map(([l, t]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${t.dir}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}">`;
for (const [l, t] of Object.entries(T)) {
  const up = t.dir ? "../" : "", num = (x) => new Intl.NumberFormat(l, { useGrouping: "always" }).format(x), pc = (x, sign) => new Intl.NumberFormat(l, { style: "percent", maximumFractionDigits: 0, signDisplay: sign ? "exceptZero" : "auto" }).format(x);
  const iv = items.map((x) => [num(x.n), pc(x.v - 1, 1), pc(x.s - 1, 1), pc(x.b / 100), pc(x.d / 100)]), sv = sizes.map((x) => [num(x.eu), pc(x.a - 1, 1), pc(x.g / 100), num(x.n)]);
  const rows = (i, s) => [[t.w.v, i[1]], [t.w.s, i[2]], [t.w.b, i[3]], [t.w.d, i[4]], [t.w.a.replace("{s}", s[0]), s[1]], [t.w.g.replace("{s}", s[0]), s[2]]], foot = (i, s) => t.w.n.replace("{n}", i[0]).replace("{m}", s[3]).replace("{s}", s[0]);
  const head = (h) => `<tr>${h.map((x, i) => `<th${i ? ' class="h"' : ""}>${esc(x)}</th>`).join("")}</tr>`, wrap = (h, r) => `<div class="scroll"><table>${head(h)}${r.map((c) => `<tr>${c.map((x, i) => `<td${i ? ' class="n"' : ""}>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const table = (list, sort) => wrap(t.th, (sort ? [...list].sort((a, b) => b.v - a.v) : list).map((x) => [x.name, pc(x.v - 1, 1), pc(x.b / 100), num(x.n)]));
  const group = (label, a, b) => `<optgroup label="${esc(label)}">${items.slice(a, b).map((x, i) => `<option value="${a + i}">${esc(x.name)}</option>`).join("")}</optgroup>`;
  const start = sizes.findIndex((x) => x.eu === 42), ld = [{ "@context": "https://schema.org", "@type": "Dataset", name: t.title, url: SITE + t.dir, description: t.description, inLanguage: l, isAccessibleForFree: true, temporalCoverage: "2026-10-27", creator: { "@type": "Organization", name: "Barcodes.gg", url: H }, sameAs: H + t.links[0][1], distribution: ["resale-premium/by_brand", "resale-premium/by_model_top_bottom", "resale-premium/by_release_year", "size-premium/by_size"].map((f) => ({ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `https://raw.githubusercontent.com/disable-0001/sneaker-resale-data/main/${f}.csv` })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [[t.h1, t.short], ...t.faq].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  mkdirSync("docs/" + t.dir, { recursive: true });
  writeFileSync(`docs/${t.dir}index.html`, `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${SITE}${t.dir}">
${alts}
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<nav>${Object.entries(T).map(([k, o]) => k === l ? `<b>${o.name}</b>` : `<a href="${up}${o.dir || "./"}" lang="${k}" hreflang="${k}">${o.name}</a>`).join(" ")}</nav>
<main>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.short)}</p>
<form id="f" onsubmit="return false"><label>${esc(t.pick)}<select name="i">${group(t.brands, 0, brands.length)}${group(t.models, brands.length)}</select></label><label>${esc(t.size)}<select name="s">${sv.map((x, i) => `<option value="${i}"${i === start ? " selected" : ""}>${x[0]}</option>`).join("")}</select></label></form>
<dl id="out" aria-live="polite">${rows(iv[0], sv[start]).map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>
<p class="note" id="n">${esc(foot(iv[0], sv[start]))}</p>
<p class="note">${esc(t.note)}</p>
<h2>${esc(t.tS)}</h2>
${wrap(t.ths, sv)}
<h2>${esc(t.tY)}</h2>
${table(years)}
<h2>${esc(t.tM)}</h2>
${table(models)}
<h2>${esc(t.tB)}</h2>
${table(brands, 1)}
<h2>${esc(t.faqT)}</h2>
${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n")}
<ul>${t.links.map(([x, u]) => `<li><a href="${H}${u}">${esc(x)}</a></li>`).join("")}<li><a href="https://disable-0001.github.io/sneaker-marketplace-fees/${t.calcDir}">${esc(t.calc)}</a></li><li><a href="${REPO}">${esc(t.data)}</a></li></ul>
</main>
<footer><p>${esc(t.who).replace("Barcodes.gg", `<a href="${H}">Barcodes.gg</a>`)} <a href="${REPO}">GitHub</a></p></footer>
<script>
const iv = ${json(iv)}, sv = ${json(sv)}, t = ${json({ w: t.w })}, rows = ${rows}, foot = ${foot}, f = document.getElementById("f");
function show() {
  const a = [iv[f.i.value], sv[f.s.value]];
  document.getElementById("out").replaceChildren(...rows(...a).flat().map((x, i) => { const e = document.createElement(i % 2 ? "dd" : "dt"); e.textContent = x; return e; }));
  document.getElementById("n").textContent = foot(...a);
}
f.addEventListener("change", show); show();
</script>
</body>
</html>
`);
}
writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(T).map((t) => `<url><loc>${SITE}${t.dir}</loc></url>`).join("\n")}\n</urlset>\n`);
// The answers name figures of the tables: stop when a table does not support them.
const is = (a, b) => { if (a !== b) throw new Error(`${a} is not ${b}`); }, p = (x) => Math.round((x - 1) * 100), pick = (list, ...n) => n.map((k) => p(list.find((x) => x.name === k).v)).join();
is(brands.filter((x) => x.n >= 300).sort((a, b) => b.v - a.v).slice(0, 4).map((x) => x.name + p(x.v)).join(), "Vans60,HOKA42,Crocs42,Saucony39");
is(pick(brands, "Nike", "adidas", "Jordan"), "14,16,16"); is(pick(years, "2020", "2026"), "61,10");
is([...models.slice(0, 3), ...models.slice(-3)].map((x) => x.name + p(x.v)).join(), "Nike SB Dunk81,Vans Old Skool61,Vans Authentic59,Nike Vomero-4,Nike Mercurial-4,Nike Shox-12");
is([42, 42.5, 43, 44, 44.5, 49.5, 50.5, 51.5].map((k) => p(sizes.find((x) => x.eu === k).a)).join(), "-5,-5,-4,-5,-4,35,69,71");
const o = csv("resale-premium/overall.csv"); is([o[0].styles, p(o[0].median_premium_ratio_vat16), Math.round(o[0].below_retail_pct_vat16), o[3].below_retail_pct_vat16].join(), "37059,19,29,46");
console.log("ok", items.length, sizes.length, years.length);
