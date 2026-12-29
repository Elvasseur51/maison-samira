/* Maison Samira : données, règles de prix, panier, box, demandes, commandes, atelier.
   DÉMO : l'état vit dans ce navigateur. En production, prix, stock et statuts sont recalculés par le serveur. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const F = n => Math.round(n).toLocaleString('fr-FR').replace(/\s/g, '\u00a0') + '\u00a0FCFA';
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const inDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d) };
const jour = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) };
const stamp = () => new Date().toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const tel = s => String(s).replace(/\D/g, '').slice(-8);
const M = { fly() { }, grid(f) { f() }, box() { }, prod() { } }; // points d'accroche remplis par motion.js

/* ---------- Données administrables ---------- */
const COL = { rouge: 'Rouge', rose: 'Rose', blanc: 'Blanc', fuchsia: 'Fuchsia', peche: 'Pêche', or: 'Doré' };
const WR = { poudre: 'Rose poudré', noir: 'Noir', ivoire: 'Ivoire', dore: 'Doré' }, RB = { dore: 'Doré', rose: 'Rose', noir: 'Noir', ivoire: 'Ivoire' };
const TAILLES = [['s', 'Délicat', 1, 7], ['m', 'Généreux', 1.4, 10], ['l', 'Majestueux', 1.9, 14]];
const EXTRAS = [['carte', 'Message manuscrit', 1500, 1], ['chocolats', 'Chocolats', 7000, 2], ['peluche', 'Peluche', 10000, 1], ['parfum', 'Parfum', 25000, 1]];
const OCC = [['Anniversaire', 'cake-candles'], ['Amour', 'heart'], ['Merci', 'hand-holding-heart'], ['Naissance', 'baby'], ['Soutenance', 'graduation-cap'], ['Mariage', 'ring'], ['Condoléances', 'dove']];
const P0 = [
  { id: 'aube', nom: 'Aube rose', desc: 'Roses fraîches dans un camaïeu tendre.', px: 25000, cat: 'Fleurs fraîches', occ: ['Anniversaire', 'Amour', 'Naissance'], fl: ['rose'], col: 'rose', style: 'Romantique', del: 1, wrap: 'poudre', pop: 9, bg: '#FBD9E0' },
  { id: 'nuit', nom: 'Nuit d’Abidjan', desc: 'Roses rouge profond, papier noir, ruban doré.', px: 45000, cat: 'Fleurs fraîches', occ: ['Amour', 'Anniversaire'], fl: ['rose'], col: 'rouge', style: 'Chic', del: 1, wrap: 'noir', pop: 10, best: 1, bg: '#E6BE6C' },
  { id: 'eclat', nom: 'Éclat', desc: 'Billets pliés en éventail parmi les roses. Montant des billets non compris.', px: 30000, cat: 'Bouquets d’argent', occ: ['Anniversaire', 'Mariage', 'Soutenance'], fl: ['rose', 'billet'], col: 'rose', style: 'Festif', del: 2, wrap: 'ivoire', pop: 8, neuf: 1, bg: '#F6BCCA' },
  { id: 'merci', nom: 'Petit merci', desc: 'Tulipes toutes simples, pour dire l’essentiel.', px: 12000, cat: 'Fleurs fraîches', occ: ['Merci', 'Naissance'], fl: ['tulipe'], col: 'peche', style: 'Naturel', del: 1, wrap: 'ivoire', pop: 7, bg: '#FFE0C9' },
  { id: 'lagune', nom: 'Lagune blanche', desc: 'Roses blanches et feuillage frais, en toute simplicité.', px: 35000, cat: 'Fleurs fraîches', occ: ['Mariage', 'Condoléances', 'Merci'], fl: ['rose'], col: 'blanc', style: 'Naturel', del: 2, wrap: 'poudre', pop: 6, bg: '#CFDAC6' },
  { id: 'oui', nom: 'Le grand oui', desc: 'Roses fuchsia en dôme, pour la question qui compte.', px: 48000, cat: 'Bouquets créatifs', occ: ['Mariage', 'Amour'], fl: ['rose'], col: 'fuchsia', style: 'Romantique', del: 3, wrap: 'poudre', pop: 8, best: 1, bg: '#FBD9E0' },
  { id: 'velours', nom: 'Velours', desc: 'Roses serrées dans une box ronde noire.', px: 40000, cat: 'Box de roses', occ: ['Amour', 'Anniversaire'], fl: ['rose'], col: 'rouge', style: 'Chic', del: 1, wrap: 'noir', pop: 9, box: 1, bg: '#F6BCCA' },
  { id: 'bassam', nom: 'Soleil de Bassam', desc: 'Tournesols éclatants, impossible de ne pas sourire.', px: 18000, cat: 'Fleurs fraîches', occ: ['Anniversaire', 'Merci', 'Naissance'], fl: ['gerbera'], col: 'or', style: 'Festif', del: 1, wrap: 'ivoire', pop: 6, bg: '#FFE0C9' },
  { id: 'major', nom: 'Major de promo', desc: 'Tournesols et billets pliés, à remettre à la sortie du jury. Montant des billets non compris.', px: 28000, cat: 'Bouquets mixtes', occ: ['Soutenance'], fl: ['gerbera', 'billet'], col: 'or', style: 'Festif', del: 2, wrap: 'noir', pop: 5, neuf: 1, bg: '#E6BE6C' },
  { id: 'doudou', nom: 'Câlin', desc: 'Un ourson, des roses pastel et une carte dans une box carrée.', px: 32000, cat: 'Cadeaux', occ: ['Naissance', 'Anniversaire'], fl: ['rose'], col: 'peche', style: 'Romantique', del: 1, wrap: 'poudre', pop: 7, box: 1, gifts: ['peluche', 'carte'], forme: 'carree', bg: '#CFDAC6' },
  { id: 'reve', nom: 'Rêve de jardin', desc: 'Roses anciennes de saison, en quantité limitée.', px: 55000, cat: 'Collections saisonnières', occ: ['Amour', 'Mariage'], fl: ['pivoine'], col: 'rose', style: 'Romantique', del: 4, wrap: 'dore', pop: 4, off: 1, bg: '#FBD9E0' },
  { id: 'fete', nom: 'Fête de fin d’année', desc: 'Roses, œillets et feuillages rouges de saison.', px: 38000, cat: 'Collections saisonnières', occ: ['Anniversaire', 'Merci'], fl: ['rose'], col: 'rouge', style: 'Festif', del: 1, wrap: 'dore', pop: 7, neuf: 1, bg: '#F6BCCA' }
];
const B0 = {
  tailles: { petite: { nom: 'Petite', px: 12000, cap: 2 }, moyenne: { nom: 'Moyenne', px: 20000, cap: 4 }, grande: { nom: 'Grande', px: 32000, cap: 6 } },
  fleurs: { rose: { nom: 'Roses', px: 8000 }, pivoine: { nom: 'Roses anciennes', px: 14000, off: 1 }, tulipe: { nom: 'Tulipes', px: 7000 }, gerbera: { nom: 'Tournesols', px: 6000 }, lys: { nom: 'Arums', px: 9000 } },
  cadeaux: { chocolats: { nom: 'Chocolats', px: 7000, max: 2 }, parfum: { nom: 'Parfum', px: 25000, max: 1 }, peluche: { nom: 'Peluche', px: 10000, max: 1, not: 'petite' }, bijou: { nom: 'Bijou', px: 15000, max: 1 }, snacks: { nom: 'Snacks', px: 5000, max: 3, off: 1 }, argent: { nom: 'Argent plié', px: 5000, max: 2, sub: 'billets non compris' }, carte: { nom: 'Carte', px: 1500, max: 1 } }
};
const ZONES = [['Cocody', 2000], ['Plateau', 2000], ['Marcory', 2500], ['Treichville', 2500], ['Koumassi', 2500], ['Adjamé', 2500], ['Attécoubé', 3000], ['Yopougon', 3000], ['Abobo', 3500], ['Port-Bouët', 3500], ['Bingerville', 4000], ['Songon', 5000]];
const FLOW = ['Commande créée', 'Paiement à vérifier', 'Paiement confirmé', 'En préparation', 'Prête', 'En livraison', 'Livrée'];

const KEY = 'maison-samira-1';
let S = { cart: [], fav: [], orders: [], dem: [], pov: {}, bov: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')) } catch { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch { try { localStorage.setItem(KEY, JSON.stringify({ ...S, dem: S.dem.map(d => ({ ...d, photos: [] })) })) } catch { } } };
const prods = () => P0.map(p => ({ ...p, ...(S.pov[p.id] || {}) })), prod = id => prods().find(p => p.id == id);
const el = (g, id) => ({ ...B0[g][id], ...(S.bov[g + '.' + id] || {}) });
const ref = p => `${p}-${new Date().toISOString().slice(2, 4)}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

/* ---------- Prix : une seule source, jamais le HTML ---------- */
const artKey = (p, o) => o.col && o.col != p.col && p.fl[0] != 'gerbera' && p.fl[0] != 'tulipe' ? 'c-' + o.col : 'p-' + p.id;
const art = (p, o = {}) => framed(artKey(p, o), o.wrap || p.wrap, o.rib || 'dore');
function priceLine(l) {
  const rows = []; let ok = true, why = '';
  if (l.kind == 'p') {
    const p = prod(l.pid), t = TAILLES.find(t => t[0] == l.o.t);
    rows.push([`${p.nom}, ${t[1].toLowerCase()}`, Math.round(p.px * t[2] / 500) * 500]);
    EXTRAS.forEach(([id, n, px]) => { const q = l.o.ex[id] || 0; if (q) rows.push([n + (q > 1 ? ` × ${q}` : ''), px * q]) });
    if (p.off) { ok = false; why = `${p.nom} n’est plus disponible.` }
  } else {
    const t = el('tailles', l.o.t); rows.push([`Box ${t.nom.toLowerCase()}`, t.px]);
    if (l.o.fl) { const f = el('fleurs', l.o.fl); rows.push([f.nom, f.px]); if (f.off) { ok = false; why = `${f.nom} : en rupture.` } }
    Object.entries(l.o.g).forEach(([id, q]) => { if (!q) return; const g = el('cadeaux', id); rows.push([g.nom + (q > 1 ? ` × ${q}` : ''), g.px * q]); if (g.off) { ok = false; why = `${g.nom} : en rupture.` } });
  }
  return { rows, unit: rows.reduce((a, r) => a + r[1], 0), ok, why };
}
const lineName = l => l.kind == 'p' ? prod(l.pid).nom : 'Box surprise ' + B0.tailles[l.o.t].nom.toLowerCase();
const lineDet = l => [COL[l.kind == 'p' ? l.o.col : l.o.fcol], 'emballage ' + (WR[l.o.wrap]).toLowerCase(), 'ruban ' + RB[l.o.rib].toLowerCase()].join(', ');
const lineArt = l => l.kind == 'p' ? art(prod(l.pid), l.o) : boxArt(boxOpts(l.o));
const sum = c => c.reduce((a, l) => a + priceLine(l).unit * l.qty, 0);
const table = (rows, tot) => `<table class="lines">${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${F(r[1])}</td></tr>`).join('')}${tot != null ? `<tr class="t"><td>Total</td><td>${F(tot)}</td></tr>` : ''}</table>`;
const toast = (t, i = 'check') => { const e = $('#toast'); e.innerHTML = `<i class="fa-solid fa-${i}"></i>${esc(t)}`; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2800) };
const chip = (on, attr, txt, dis) => `<button type="button" class="chip" aria-pressed="${!!on}" ${attr} ${dis ? 'disabled' : ''}>${txt}</button>`;
const swatch = (obj, map, cur, k) => `<div class="sw">${Object.keys(map).map(c => `<button type="button" aria-pressed="${c == cur}" aria-label="${map[c]}" title="${map[c]}" data-${k}="${c}" style="background:${obj[c][k == 'rib' ? 0 : 1]}"></button>`).join('')}</div>`;

/* ---------- Catalogue ---------- */
const FL = { rose: 'Roses', pivoine: 'Roses anciennes', tulipe: 'Tulipes', gerbera: 'Tournesols', lys: 'Arums', billet: 'Billets pliés' };
const flt = { occ: '', cat: '', fl: '', col: '', style: '', del: '', dispo: '', fav: '' };
const uniq = k => [...new Set(P0.map(p => p[k]))];
const sel = (id, lab, opts) => `<label>${lab}<select id="f-${id}" data-f="${id}"><option value="">Tous</option>${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`;
$('#filtres').innerHTML = sel('cat', 'Catégorie', uniq('cat').map(c => [c, c])) + sel('fl', 'Fleurs', Object.entries(FL)) + sel('col', 'Couleur', Object.entries(COL)) + sel('style', 'Style', uniq('style').map(c => [c, c])) + sel('del', 'Délai', [[1, 'Dès demain'], [2, '2 jours maximum'], [3, '3 jours maximum']]) + sel('dispo', 'Disponibilité', [[1, 'Disponibles']]) + sel('fav', 'Favoris', [[1, 'Mes favoris']]) + `<button class="btn ghost" id="fReset"><i class="fa-solid fa-rotate-left"></i>Effacer</button>`;
$('#occ').innerHTML = OCC.map(([o, i]) => `<button data-occ="${o}" aria-pressed="false"><i class="fa-solid fa-${i}"></i>${o}</button>`).join('');
const TR = [['Tous les budgets', 0, 1e5], ['Moins de 20 000', 0, 20000], ['20 000 à 35 000', 20000, 35000], ['35 000 à 50 000', 35000, 50000], ['50 000 et plus', 50000, 1e5]];
const cardHtml = p => `<article class="card" data-id="${p.id}" data-flip-id="${p.id}"><button class="pic" data-open="${p.id}" aria-label="Personnaliser ${p.nom}">${cad('p-' + p.id)}</button><button class="fav" data-fav="${p.id}" aria-label="Ajouter ${p.nom} aux favoris"><i class="fa-regular fa-heart"></i></button><h3>${p.nom}</h3><p class="px"></p><p class="dl"></p></article>`;
$('#grid').innerHTML = P0.map(cardHtml).join('') + '<p class="vide" hidden>Aucun bouquet à ce prix avec ces filtres. Élargissez le budget, ou <a href="#photo">demandez une création sur mesure</a>.</p>';
function paint() { // met à jour prix/état des cartes et le tri/filtre
  const lo = +$('#bMin').value, hi = +$('#bMax').value, q = $('#q').value.trim().toLowerCase(), norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const top = hi >= 1e5 ? Infinity : hi;
  let list = prods().filter(p => p.px >= lo && p.px <= top && (!flt.occ || p.occ.includes(flt.occ)) && (!flt.cat || p.cat == flt.cat) && (!flt.fl || p.fl.includes(flt.fl)) && (!flt.col || p.col == flt.col) && (!flt.style || p.style == flt.style) && (!flt.del || p.del <= +flt.del) && (!flt.dispo || !p.off) && (!flt.fav || S.fav.includes(p.id)) && (!q || norm([p.nom, p.desc, p.cat, ...p.occ, ...p.fl.map(f => FL[f] || ''), COL[p.col]].join(' ')).includes(norm(q))));
  const s = $('#tri').value; list.sort((a, b) => s == 'asc' ? a.px - b.px : s == 'desc' ? b.px - a.px : s == 'new' ? (b.neuf || 0) - (a.neuf || 0) : s == 'pop' ? b.pop - a.pop : 0);
  const ids = list.map(p => p.id), g = $('#grid');
  ids.forEach(id => g.append(g.querySelector(`[data-id="${id}"]`)));
  $$('.card').forEach(c => { const p = prod(c.dataset.id), f = S.fav.includes(p.id); c.hidden = !ids.includes(p.id); c.classList.toggle('off', !!p.off); c.querySelector('.px').textContent = 'Dès ' + F(p.px); c.querySelector('.dl').textContent = p.off ? 'Indisponible en ce moment' : p.del == 1 ? 'Livrable dès demain' : `Prêt en ${p.del} jours`; c.querySelector('.fav i').className = `fa-${f ? 'solid' : 'regular'} fa-heart`; c.querySelector('.fav').setAttribute('aria-pressed', f); c.querySelector('.tag')?.remove(); if (p.neuf || p.best) c.insertAdjacentHTML('beforeend', `<span class="tag">${p.neuf ? 'Nouveau' : 'Best-seller'}</span>`) });
  $('.vide').hidden = !!ids.length; $('#count').textContent = ids.length > 1 ? `${ids.length} créations` : ids.length ? '1 création' : '';
  $('#budOut').textContent = lo == 0 && hi >= 1e5 ? 'Tous les budgets' : hi >= 1e5 ? `${F(lo)} et plus` : lo == 0 ? `Jusqu’à ${F(hi)}` : `${F(lo)} à ${F(hi)}`;
  $('#fill').style.cssText = `left:${lo / 1e3}%;right:${100 - hi / 1e3}%`;
  $('#tranches').innerHTML = TR.map((t, i) => chip(lo == t[1] && hi == t[2], `data-tr="${i}"`, t[0])).join('');
  const n = ['cat', 'fl', 'col', 'style', 'del', 'dispo', 'fav'].filter(k => flt[k]).length; $('#fN').hidden = !n; $('#fN').textContent = n;
  $$('[data-occ]').forEach(b => b.setAttribute('aria-pressed', b.dataset.occ == flt.occ));
}
const refresh = () => M.grid(paint);
$('#bMin').oninput = e => { if (+e.target.value > +$('#bMax').value - 5000) e.target.value = +$('#bMax').value - 5000; refresh() };
$('#bMax').oninput = e => { if (+e.target.value < +$('#bMin').value + 5000) e.target.value = +$('#bMin').value + 5000; refresh() };
$('#q').oninput = refresh; $('#tri').onchange = refresh;
$('#filtres').onchange = e => { flt[e.target.dataset.f] = e.target.value; refresh() };
$('#fBtn').onclick = e => { const f = $('#filtres'); f.hidden = !f.hidden; e.currentTarget.setAttribute('aria-expanded', !f.hidden) };

/* ---------- Fiche produit ---------- */
let cur;
function openProd(id) { const p = prod(id); cur = { kind: 'p', pid: id, qty: 1, o: { t: 's', col: p.col, wrap: p.wrap, rib: 'dore', ex: {}, msg: '', sub: false } }; drawProd(1); $('#dProd').showModal(); $('#dProd').scrollTop = 0 }
function drawProd(full, anim) {
  const p = prod(cur.pid), o = cur.o, pr = priceLine(cur);
  if (full) $('#dProd').innerHTML = `<button class="x" data-close aria-label="Fermer"><i class="fa-solid fa-xmark"></i></button><div class="prod"><div class="vis"></div><div class="inf"><h2>${p.nom}</h2><p>${p.desc}</p><div id="opts"></div>
    <label class="q">Message sur la carte<textarea id="oMsg" rows="2" maxlength="220" placeholder="220 caractères maximum"></textarea></label><label class="ck"><input type="checkbox" id="oSub">J’accepte une fleur équivalente en cas de rupture</label><div class="buy"></div>
    <button class="lien" id="share"><i class="fa-solid fa-link"></i>Copier la fiche à partager</button></div></div>`;
  $('#dProd .vis').innerHTML = art(p, o) + `<p class="leg">${artKey(p, o)[0] == 'c' ? 'Photo d’exemple de la teinte ' + COL[o.col].toLowerCase() : 'Photo provisoire'}. Le cadre montre l’emballage et le ruban choisis.</p>`; if (anim) M.prod();
  $('#opts').innerHTML = `<div class="q"><b>Taille (obligatoire)</b><div class="chips">${TAILLES.map(t => chip(o.t == t[0], `data-t="${t[0]}"`, `${t[1]}, ${F(Math.round(p.px * t[2] / 500) * 500)}`)).join('')}</div></div>
    <div class="q"><b>Couleur des fleurs : ${COL[o.col].toLowerCase()}</b>${swatch(PAL, COL, o.col, 'col')}</div><div class="q"><b>${p.box ? 'Box' : 'Emballage'} : ${WR[o.wrap].toLowerCase()}</b>${swatch(WRAP, WR, o.wrap, 'wrap')}</div><div class="q"><b>Ruban : ${RB[o.rib].toLowerCase()}</b>${swatch(RUB, RB, o.rib, 'rib')}</div>
    <div class="q"><b>Ajouter une attention</b>${EXTRAS.map(([id, n, px, mx]) => { const q = o.ex[id] || 0; return `<div class="ex"><span>${n}<br>+ ${F(px)}</span><span class="qty"><button type="button" data-ex="${id}" data-d="-1" aria-label="Retirer ${n}" ${q ? '' : 'disabled'}><i class="fa-solid fa-minus"></i></button><span>${q}</span><button type="button" data-ex="${id}" data-d="1" aria-label="Ajouter ${n}" ${q < mx ? '' : 'disabled'}><i class="fa-solid fa-plus"></i></button></span></div>` }).join('')}</div>`;
  $('#dProd .buy').innerHTML = p.off ? `<span>Indisponible en ce moment.</span><button class="btn noir" data-close data-go="#photo">Demander une création proche</button>` : `<div><strong>${F(pr.unit)}</strong><br><small>Hors livraison, prêt en ${p.del} jour${p.del > 1 ? 's' : ''}</small></div><button class="btn noir" id="addP"><i class="fa-solid fa-bag-shopping"></i>Ajouter au panier</button>`;
}
$('#dProd').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, o = cur.o;
  const key = d.t ? `[data-t="${d.t}"]` : d.col ? `[data-col="${d.col}"]` : d.wrap ? `[data-wrap="${d.wrap}"]` : d.rib ? `[data-rib="${d.rib}"]` : d.ex ? `[data-ex="${d.ex}"][data-d="${d.d}"]` : '';
  if (d.t) o.t = d.t; else if (d.col) o.col = d.col; else if (d.wrap) o.wrap = d.wrap; else if (d.rib) o.rib = d.rib; else if (d.ex) o.ex[d.ex] = (o.ex[d.ex] || 0) + +d.d;
  if (key) { drawProd(0, !d.ex); $('#dProd ' + key)?.focus({ preventScroll: true }) }
  if (b.id == 'addP') { o.msg = $('#oMsg').value; o.sub = $('#oSub').checked; add(cur, b) }
  if (b.id == 'share') { const p = prod(cur.pid); navigator.clipboard?.writeText(`${p.nom}, Maison Samira, dès ${F(p.px)}. ${p.desc}`).then(() => toast('Fiche copiée'), () => toast('Copie refusée par le navigateur', 'triangle-exclamation')) }
});

/* ---------- Panier ---------- */
function add(l, from) { const n = structuredClone(l); n.id = Date.now(); n.seen = priceLine(n).unit; S.cart.push(n); save(); M.fly(from, n); from.closest('dialog')?.close(); badge(); toast(`${lineName(n)} ajouté au panier`) }
function badge() { const n = S.cart.reduce((a, l) => a + l.qty, 0), b = $('#cartN'); b.hidden = !n; b.textContent = n; const m = $('#cartBar b'); m.hidden = !n; m.textContent = n; $('#cartBtn').setAttribute('aria-label', `Ouvrir le panier, ${n} article${n > 1 ? 's' : ''}`) }
function drawCart() {
  $('#dCart').innerHTML = `<button class="x" data-close aria-label="Fermer"><i class="fa-solid fa-xmark"></i></button><div class="pad"><h2>Panier</h2>${S.cart.length ? S.cart.map(l => { const p = priceLine(l); return `<div class="cl"><div class="mini">${lineArt(l)}</div><div><b>${lineName(l)}</b><small>${lineDet(l)}</small>${p.rows.slice(1).map(r => `<small>${r[0]}</small>`).join('')}${l.o.msg ? `<small>« ${esc(l.o.msg)} »</small>` : ''}${p.ok ? '' : `<small class="err">${p.why}</small>`}<div class="r"><span class="qty"><button data-q="${l.id}" data-d="-1" aria-label="Retirer un"><i class="fa-solid fa-${l.qty > 1 ? 'minus' : 'trash-can'}"></i></button><span>${l.qty}</span><button data-q="${l.id}" data-d="1" aria-label="Ajouter un"><i class="fa-solid fa-plus"></i></button></span><b>${F(p.unit * l.qty)}</b></div></div></div>` }).join('') + `<table class="lines"><tr class="t"><td>Sous-total</td><td>${F(sum(S.cart))}</td></tr></table><p>La livraison se calcule à l’étape suivante.</p><br><button class="btn noir" id="goCheck" style="width:100%">Commander</button>` : `<p style="margin:16px 0 22px">Votre panier attend ses premières fleurs.</p><button class="btn noir" data-close data-go="#bouquets">Voir les bouquets</button>`}</div>`;
}
$('#cartBar').onclick = $('#cartBtn').onclick = () => { drawCart(); $('#dCart').showModal() };
$('#dCart').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.q) { const l = S.cart.find(x => x.id == b.dataset.q); l.qty += +b.dataset.d; if (l.qty < 1) S.cart = S.cart.filter(x => x != l); save(); badge(); drawCart() } if (b.id == 'goCheck') openCheck() });

/* ---------- Commande ---------- */
let pending;
const minDel = () => Math.max(1, ...S.cart.map(l => l.kind == 'p' ? prod(l.pid).del : 2));
const fee = () => (ZONES.find(z => z[0] == $('#dZone').value) || [0, 0])[1];
$('#dZone').innerHTML = '<option value="">Choisir</option>' + ZONES.map(z => `<option value="${z[0]}">${z[0]}, ${F(z[1])}</option>`).join('');
function openCheck() {
  const bad = S.cart.find(l => !priceLine(l).ok); if (bad) return toast(priceLine(bad).why + ' Retirez l’article pour continuer.', 'triangle-exclamation');
  const chg = S.cart.filter(l => priceLine(l).unit != l.seen); $('#cErr').textContent = chg.length ? `Le prix de ${chg.map(lineName).join(', ')} a changé depuis l’ajout. Vérifiez le total avant de valider.` : ''; chg.forEach(l => l.seen = priceLine(l).unit); save();
  $('#dCart').close(); $('#dDate').min = inDays(minDel()); if (!$('#dDate').value || $('#dDate').value < $('#dDate').min) $('#dDate').value = $('#dDate').min; recap(); pending = ref('MS'); $('#cGo').disabled = false; $('#dCheck').showModal(); $('#dCheck').scrollTop = 0;
}
function recap() { const s = sum(S.cart); $('#cRecap').innerHTML = table([...S.cart.map(l => [`${lineName(l)}\u00a0×\u00a0${l.qty}`, priceLine(l).unit * l.qty]), ['Livraison' + ($('#dZone').value ? ' ' + $('#dZone').value : ' (choisir la commune)'), fee()]], s + fee()) }
$('#dZone').onchange = recap;
$('#cSame').onchange = e => { if (e.target.checked) { $('#dNom').value = $('#cNom').value; $('#dTel').value = $('#cTel').value } };
const invalid = f => { let first; f.querySelectorAll('[required]').forEach(i => { const bad = i.type == 'checkbox' ? !i.checked : !i.value.trim() || (i.type == 'tel' && tel(i.value).length < 8) || (i.type == 'date' && i.min && i.value < i.min); i.setAttribute('aria-invalid', bad); if (bad && !first) first = i }); return first };
$('#fCheck').onsubmit = e => {
  e.preventDefault(); const b = invalid(e.target);
  if (b) { $('#cErr').textContent = b.type == 'date' ? `Votre panier demande un délai de ${minDel()} jour(s). Choisissez une date à partir du ${jour(b.min)}.` : b.type == 'tel' ? 'Vérifiez le numéro de téléphone : il manque des chiffres.' : b.id == 'cOk' ? 'Acceptez les conditions de vente pour continuer.' : 'Complétez les champs entourés en rouge.'; b.focus(); return }
  if ($('#cGo').disabled || S.orders.some(o => o.ref == pending)) return; $('#cGo').disabled = true; // anti double-clic
  const v = i => $(i).value.trim(), o = { ref: pending, lines: S.cart.map(l => ({ nom: lineName(l), det: lineDet(l), rows: priceLine(l).rows, unit: priceLine(l).unit, qty: l.qty, msg: l.o.msg, sub: !!l.o.sub })), sous: sum(S.cart), frais: fee(), nom: v('#cNom'), tel: v('#cTel'), mail: v('#cMail'), dia: $('#cDia').checked, mkt: $('#cMkt').checked, dnom: v('#dNom'), dtel: v('#dTel'), zone: v('#dZone'), adr: v('#dQua') + ', ' + v('#dAdr'), date: v('#dDate'), cre: v('#dCre'), ins: v('#dIns'), sur: $('#dSur').checked, st: 'Commande créée', log: [[stamp(), 'Commande créée']] };
  o.total = o.sous + o.frais; S.orders.unshift(o); S.cart = []; save(); badge(); $('#dCheck').close(); pay(o);
};
function pay(o) {
  $('#dPay').innerHTML = `<button class="x" data-close aria-label="Fermer"><i class="fa-solid fa-xmark"></i></button><div class="pad"><h2>Commande enregistrée</h2><p class="big-n">${o.ref}</p><p>Payez <b>${F(o.total)}</b> avec Wave en rappelant cette référence. Gardez-la avec votre téléphone pour suivre la commande.</p><p class="over"><i class="fa-solid fa-circle-info"></i> Démo : la page Wave n’est pas encore reliée. Aucun paiement n’est effectué.</p><button class="btn noir" id="paid" style="width:100%"><i class="fa-solid fa-mobile-screen"></i>J’ai payé avec Wave</button><p class="note">Ce bouton nous prévient. La préparation démarre après vérification par l’équipe.</p></div>`;
  $('#dPay').showModal(); $('#paid').onclick = () => { setSt(o.ref, 'Paiement à vérifier', 'Paiement annoncé par le client'); $('#dPay').close(); $('#sRef').value = o.ref; $('#sTel').value = o.tel; track(); go('#suivi') };
}
function setSt(r, st, note) { const o = S.orders.find(x => x.ref == r); o.st = st; o.log.push([stamp(), note || st]); save() }

/* ---------- Suivi ---------- */
function track() {
  const r = $('#sRef').value.trim().toUpperCase(), t = tel($('#sTel').value), o = [...S.orders, ...S.dem].find(x => x.ref == r && t && tel(x.tel) == t), out = $('#suiviOut');
  if (!r || !t) return out.innerHTML = '<p class="err">Renseignez la référence et le téléphone.</p>';
  if (!o) return out.innerHTML = '<p class="err">Aucune commande ne correspond. Vérifiez la référence et le numéro de téléphone.</p>';
  if (o.st && o.lines) {
    const i = FLOW.indexOf(o.st);
    out.innerHTML = `<h3>${o.ref}</h3><p>${F(o.total)}, livraison ${jour(o.date)}, ${o.cre}</p>` + (i < 0 ? `<p class="over"><b>${esc(o.st)}.</b> ${esc(o.log.at(-1)[1])}</p>` + (o.st == 'Paiement non retrouvé' ? `<button class="btn noir" data-repay="${o.ref}">Annoncer un nouveau paiement</button>` : '') : `<ol class="tl">${FLOW.map((s, k) => `<li class="${k <= i ? 'ok' : ''} ${k == i ? 'now' : ''}"><b>${s}</b><small>${(o.log.filter(l => l[2] == s || l[1] == s).at(-1) || (k == i ? o.log.at(-1) : ['']))[0]}</small></li>`).join('')}</ol>`);
  } else out.innerHTML = `<h3>${o.ref}</h3><p><span class="st">${esc(o.st)}</span></p>` + (o.prop ? `<div class="over"><b>Proposition n° ${o.prop.v}</b><p>${esc(o.prop.txt)}</p>${table([['Création', o.prop.px], ['Livraison ' + o.zone, o.frais]], o.prop.px + o.frais)}<p>Livraison ${jour(o.prop.date)}</p></div>` : '<p>Votre demande est chez nous. La proposition chiffrée apparaîtra ici.</p>') + (o.st == 'Proposition envoyée' ? `<div class="act"><button class="btn noir" data-dem="ok"><i class="fa-solid fa-check"></i>Accepter</button><button class="btn ghost" data-dem="mod">Demander une modification</button><button class="lien" data-dem="no">Refuser</button></div>` : '');
}
$('#suiviOut').innerHTML = `<h3>Les étapes de votre commande</h3><ol class="tl">${FLOW.map(s => `<li><b>${s}</b></li>`).join('')}</ol>`;
$('#fSuivi').onsubmit = e => { e.preventDefault(); track() };
$('#suiviOut').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; if (b.dataset.repay) { setSt(b.dataset.repay, 'Paiement à vérifier', 'Nouveau paiement annoncé par le client'); return track() }
  const d = S.dem.find(x => x.ref == $('#sRef').value.trim().toUpperCase()), a = b.dataset.dem; if (!d || !a) return;
  if (a == 'ok') { // conversion en commande, contenu, prix et délai figés
    const o = { ref: ref('MS'), dem: d.ref, lines: [{ nom: 'Création sur mesure', det: d.prop.txt, rows: [['Création sur mesure', d.prop.px]], unit: d.prop.px, qty: 1 }], sous: d.prop.px, frais: d.frais, total: d.prop.px + d.frais, nom: d.nom, tel: d.tel, dnom: d.nom, dtel: d.tel, zone: d.zone, adr: 'Adresse à compléter', date: d.prop.date, cre: 'créneau à confirmer', st: 'Commande créée', log: [[stamp(), 'Commande créée depuis ' + d.ref]] };
    S.orders.unshift(o); d.st = 'Commande créée'; d.log.push([stamp(), 'Acceptée, commande ' + o.ref]); save(); $('#suiviOut').innerHTML = ''; $('#sRef').value = o.ref; pay(o);
  } else { d.st = a == 'mod' ? 'Modification demandée' : 'Refusée'; d.log.push([stamp(), d.st]); save(); track() }
};

/* ---------- Box surprise ---------- */
const bx = { step: 0, t: 'moyenne', forme: 'ronde', wrap: 'poudre', fl: 'rose', fcol: 'rouge', g: { chocolats: 1, peluche: 1 }, rib: 'dore', msg: '', bud: '' };
const boxOpts = o => ({ taille: o.t, forme: o.forme, col: o.wrap, fleur: o.fl, fcol: o.fcol, rib: o.rib, gifts: Object.entries(o.g).flatMap(([k, q]) => Array(q).fill(k)) });
const STEPS = ['Box', 'Fleurs', 'Cadeaux', 'Finitions', 'Synthèse'], nG = () => Object.values(bx.g).reduce((a, b) => a + b, 0), bxLine = () => ({ kind: 'box', qty: 1, o: bx });
function drawBox(fx) {
  const pr = priceLine(bxLine()), t = el('tailles', bx.t), n = nG(); let h = '';
  $('#boxArt').innerHTML = boxArt(boxOpts(bx)); $('#boxTot').textContent = F(pr.unit); $('#boxCap').textContent = `${n} cadeau${n > 1 ? 'x' : ''} sur ${t.cap}`;
  $('#boxSteps').innerHTML = STEPS.map((s, i) => `<li><button data-step="${i}" class="${i < bx.step ? 'ok' : ''}" ${i == bx.step ? 'aria-current="step"' : ''}>${s}</button></li>`).join('');
  if (bx.step == 0) h = `<div class="q"><b>Taille</b><div class="chips">${Object.keys(B0.tailles).map(k => { const x = el('tailles', k); return chip(k == bx.t, `data-bt="${k}"`, `${x.nom}, ${F(x.px)}`) }).join('')}</div></div><div class="q"><b>Forme</b><div class="chips">${chip(bx.forme == 'ronde', 'data-fo="ronde"', 'Ronde')}${chip(bx.forme == 'carree', 'data-fo="carree"', 'Carrée')}</div></div><div class="q"><b>Couleur : ${WR[bx.wrap].toLowerCase()}</b>${swatch(WRAP, WR, bx.wrap, 'wrap')}</div>`;
  if (bx.step == 1) h = `<div class="q"><b>Composition florale (obligatoire)</b><div class="chips">${Object.keys(B0.fleurs).map(k => { const x = el('fleurs', k); return chip(k == bx.fl, `data-bf="${k}"`, `${x.nom}, ${x.off ? 'en rupture' : F(x.px)}`, x.off) }).join('')}</div></div><div class="q"><b>Couleur : ${COL[bx.fcol].toLowerCase()}</b>${swatch(PAL, COL, bx.fcol, 'col')}</div>`;
  if (bx.step == 2) h = `<div class="gifts-l">${Object.keys(B0.cadeaux).map(k => { const x = el('cadeaux', k), q = bx.g[k] || 0, inc = x.not == bx.t, why = x.off ? 'En rupture' : inc ? 'Trop grand pour une petite box' : ''; return `<div class="gi ${q ? 'on' : ''} ${why ? 'no' : ''}">${giftIco(k)}<div><b>${x.nom}</b><span>${why || F(x.px)}${x.sub && !why ? '<br>' + x.sub : ''}</span></div><div class="qty"><button data-g="${k}" data-d="-1" aria-label="Retirer ${x.nom}" ${q ? '' : 'disabled'}><i class="fa-solid fa-minus"></i></button><span>${q}</span><button data-g="${k}" data-d="1" aria-label="Ajouter ${x.nom}" ${why || q >= x.max || n >= t.cap ? 'disabled' : ''}><i class="fa-solid fa-plus"></i></button></div></div>` }).join('')}</div>${n >= t.cap ? `<p class="over">Votre box est pleine. ${bx.t != 'grande' ? 'Passez à la taille supérieure pour en ajouter.' : 'Retirez un cadeau pour en changer.'}</p>` : ''}`;
  if (bx.step == 3) h = `<div class="q"><b>Ruban : ${RB[bx.rib].toLowerCase()}</b>${swatch(RUB, RB, bx.rib, 'rib')}</div><label class="q">Message à glisser dedans<textarea id="bMsg" rows="3" maxlength="220">${esc(bx.msg)}</textarea></label><label class="q">Budget à ne pas dépasser, en FCFA (facultatif)<input id="bBud" inputmode="numeric" value="${esc(bx.bud)}"></label>`;
  if (bx.step == 4) { const over = +bx.bud && pr.unit > +bx.bud; h = table(pr.rows, pr.unit) + (over ? `<p class="over"><b>Budget dépassé de ${F(pr.unit - bx.bud)}.</b> Retirez un cadeau ou choisissez une box plus petite.</p>` : '') + `<p style="margin-top:12px">Prête en 2 jours. Livraison ajoutée selon la commune.</p>` }
  $('#boxBody').innerHTML = h; $('#boxPrev').style.visibility = bx.step ? 'visible' : 'hidden'; $('#boxNext').innerHTML = bx.step == 4 ? '<i class="fa-solid fa-bag-shopping"></i>Ajouter au panier' : 'Continuer';
  if (fx) M.box(fx);
}
const boxErr = () => { const t = el('tailles', bx.t), n = nG(), f = bx.fl && el('fleurs', bx.fl); if (n > t.cap) return `Une box ${t.nom.toLowerCase()} contient ${t.cap} cadeaux au maximum. Retirez-en ${n - t.cap}.`; const b = Object.keys(bx.g).find(k => bx.g[k] && el('cadeaux', k).not == bx.t); if (b) return `${el('cadeaux', b).nom} : trop grand pour une petite box. Retirez-le ou agrandissez la box.`; const r = Object.keys(bx.g).find(k => bx.g[k] && el('cadeaux', k).off); if (r) return `${el('cadeaux', r).nom} : en rupture. Retirez-le pour continuer.`; if (!f) return bx.step > 0 ? 'Choisissez une composition florale.' : ''; if (f.off) return `${f.nom} : en rupture. Choisissez une autre fleur.`; return '' };
$('#box').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset; let fx = 'pop', key = '';
  if (d.bt) bx.t = d.bt, key = 'bt'; else if (d.fo) bx.forme = d.fo, key = 'fo'; else if (d.wrap) bx.wrap = d.wrap, key = 'wrap'; else if (d.bf) bx.fl = d.bf, fx = 'fleurs', key = 'bf'; else if (d.col) bx.fcol = d.col, fx = 'fleurs', key = 'col'; else if (d.rib) bx.rib = d.rib, fx = 'bow', key = 'rib';
  else if (d.g) { bx.g[d.g] = (bx.g[d.g] || 0) + +d.d; fx = +d.d > 0 ? 'drop:' + d.g : 'pop'; key = 'g' }
  else if (d.step) { const er = +d.step > bx.step && boxErr(); if (er) return $('#boxErr').textContent = er; bx.step = +d.step; fx = '' }
  else if (b.id == 'boxPrev') bx.step--, fx = ''; else if (b.id == 'boxNext') { const er = boxErr(); if (er) return $('#boxErr').textContent = er; if (bx.step == 4) { add({ ...bxLine(), o: { ...bx } }, b); bx.step = 0; return drawBox() } bx.step++; fx = '' } else return;
  $('#boxErr').textContent = d.bt ? boxErr() : ''; drawBox(fx); if (key) $(`#box [data-${key}="${d[key]}"]${key == 'g' ? `[data-d="${d.d}"]` : ''}`)?.focus({ preventScroll: true });
});
$('#box').addEventListener('input', e => { if (e.target.id == 'bMsg') bx.msg = e.target.value; if (e.target.id == 'bBud') bx.bud = e.target.value.replace(/\D/g, '') });

/* ---------- Demande sur photo ---------- */
let photos = [];
$('#pOcc').innerHTML = [...OCC.map(o => o[0]), 'Fiançailles ou dot', 'Entreprise', 'Autre'].map(o => `<option>${o}</option>`).join(''); $('#pZone').innerHTML = ZONES.map(z => `<option>${z[0]}</option>`).join(''); $('#pDate').min = inDays(2);
const thumbs = () => $('#thumbs').innerHTML = photos.map((p, i) => `<div class="th"><img src="${p}" alt="Photo d’inspiration ${i + 1}"><button type="button" data-rm="${i}" aria-label="Retirer la photo ${i + 1}"><i class="fa-solid fa-xmark"></i></button></div>`).join('');
async function take(files) {
  $('#pErr').textContent = '';
  for (const f of files) {
    if (photos.length >= 5) { $('#pErr').textContent = 'Cinq photos au maximum.'; break }
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { $('#pErr').textContent = `${f.name} n’est pas une photo JPG, PNG ou WebP.`; continue }
    if (f.size > 8e6) { $('#pErr').textContent = `${f.name} dépasse 8 Mo.`; continue }
    try { const b = await createImageBitmap(f), k = Math.min(1, 700 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); photos.push(c.toDataURL('image/jpeg', .75)) } catch { $('#pErr').textContent = `${f.name} est illisible.` }
  } thumbs();
}
$('#files').onchange = e => { take([...e.target.files]); e.target.value = '' };
['dragover', 'dragleave', 'drop'].forEach(t => $('#drop').addEventListener(t, e => { e.preventDefault(); $('#drop').classList.toggle('over2', t == 'dragover'); if (t == 'drop') take([...e.dataTransfer.files]) }));
$('#thumbs').onclick = e => { const b = e.target.closest('[data-rm]'); if (b) { photos.splice(+b.dataset.rm, 1); thumbs() } };
$('#fPhoto').onsubmit = e => {
  e.preventDefault(); const b = invalid(e.target); if (b) { $('#pErr').textContent = b.type == 'date' ? 'Choisissez une date, au moins deux jours à l’avance.' : 'Complétez les champs entourés en rouge.'; return b.focus() }
  const z = $('#pZone').value, d = { ref: ref('DP'), photos, desc: $('#pDesc').value.trim(), occ: $('#pOcc').value, bud: +$('#pBud').value.replace(/\D/g, ''), date: $('#pDate').value, zone: z, frais: ZONES.find(x => x[0] == z)[1], nom: $('#pNom').value.trim(), tel: $('#pTel').value.trim(), st: 'Nouvelle', log: [[stamp(), 'Demande reçue']] };
  S.dem.unshift(d); save(); photos = []; thumbs(); e.target.reset(); $('#pErr').textContent = ''; $('#sRef').value = d.ref; $('#sTel').value = d.tel; track(); toast('Demande ' + d.ref + ' envoyée'); go('#suivi');
};

/* ---------- Services ---------- */
const SV = [['Surprises', 'Un scénario, des complices, une remise parfaitement orchestrée. À la maison, au bureau ou au restaurant.', 'Anniversaire'], ['Décoration', 'Tables, arches et fleurs, avec installation et démontage.', 'Autre'], ['Grands événements', 'Mariage, dot, soirée d’entreprise : du moodboard au jour J.', 'Mariage'], ['Ateliers', 'Apprenez à composer votre bouquet, en petit groupe.', 'Autre']];
$('#acc').innerHTML = SV.map((s, i) => `<div class="sv ${i ? '' : 'on'}" data-sv="${i}">${cad('s' + (i + 1))}<h3>${s[0]}</h3><p>${s[1]}</p><button class="btn blanc" data-svgo="${i}">Parler de mon projet</button></div>`).join('');
/* Galerie */
const GAL = [['g1', 1.4], ['g2', .74], ['g3', 1.4], ['g4', .8], ['g5', 1.2], ['g6', .8], ['g7', 1.5], ['g8', .8]];
$('#rail').innerHTML = GAL.map(([k, r], i) => `<button class="gf ${r < 1 ? 'arch' : ''}" style="aspect-ratio:${r}" data-zoom="${k}" aria-label="Agrandir : ${MEDIA[k][0]}">${cad(k)}</button>`).join('');
$$('[data-gal]').forEach(b => b.onclick = () => $('#rail').scrollBy({ left: b.dataset.gal * $('#rail').clientWidth * .7, behavior: 'smooth' }));
const svOn = t => { const s = t.closest('.sv'); if (s) $$('.sv').forEach(x => x.classList.toggle('on', x == s)) };
$('#acc').addEventListener('pointerover', e => e.pointerType == 'mouse' && svOn(e.target)); $('#acc').addEventListener('focusin', e => svOn(e.target));
$('#acc').onclick = e => { svOn(e.target); const b = e.target.closest('[data-svgo]'); if (b) { const s = SV[b.dataset.svgo]; $('#pOcc').value = s[2]; $('#pDesc').value = `Projet « ${s[0]} » : `; go('#photo'); setTimeout(() => $('#pDesc').focus({ preventScroll: true }), 700) } };
$('#zones').innerHTML = ZONES.map(z => `<div><span>${z[0]}</span><b>${F(z[1])}</b></div>`).join('');

/* ---------- Espace atelier (démo) ---------- */
let tab = 'cmd';
function admin() {
  const pay = S.orders.filter(o => o.st == 'Paiement à vérifier').length, ca = S.orders.filter(o => FLOW.indexOf(o.st) >= 2).reduce((a, o) => a + o.total, 0);
  const cmd = S.orders.map(o => { const i = FLOW.indexOf(o.st); return `<details class="od" ${o.st == 'Paiement à vérifier' ? 'open' : ''}><summary><b>${o.ref}</b><span>${esc(o.nom)}</span><span class="st ${i == 1 ? 'a' : ''}">${esc(o.st)}</span><span>${F(o.total)}</span></summary><div class="in">${table([...o.lines.map(l => [`${l.nom} × ${l.qty} (${l.det})`, l.unit * l.qty]), ['Livraison ' + o.zone, o.frais]], o.total)}<p><b>Pour</b> ${esc(o.dnom)}, ${esc(o.dtel)}, ${esc(o.zone)}, ${esc(o.adr)}<br>${jour(o.date)}, ${esc(o.cre)}${o.sur ? ', remise surprise' : ''}${o.dia ? ', acheteur à l’étranger' : ''}${o.ins ? '<br>' + esc(o.ins) : ''}${o.lines.filter(l => l.msg).map(l => `<br>Carte : « ${esc(l.msg)} »`).join('')}</p>
    ${i == 1 ? `<div class="act"><label>Référence vue dans Wave<input id="w-${o.ref}"></label><button class="btn noir" data-a="conf" data-r="${o.ref}"><i class="fa-solid fa-check"></i>Confirmer le paiement</button><button class="btn ghost" data-a="rej" data-r="${o.ref}">Non retrouvé</button></div>` : i >= 2 && i < 6 ? `<div class="act"><button class="btn noir" data-a="next" data-r="${o.ref}">Passer à « ${FLOW[i + 1]} »</button></div>` : i == 0 ? '<p>Paiement attendu : la production reste bloquée.</p>' : ''}<ul class="log">${o.log.map(l => `<li>${l[0]} : ${esc(l[1])}</li>`).join('')}</ul></div></details>` }).join('') || '<p>Aucune commande. Passez-en une depuis la boutique pour la voir arriver ici.</p>';
  const dem = S.dem.map(d => `<details class="od" ${/Nouvelle|Modification/.test(d.st) ? 'open' : ''}><summary><b>${d.ref}</b><span>${esc(d.nom)}, ${esc(d.occ)}</span><span class="st ${/Nouvelle|Modification/.test(d.st) ? 'a' : ''}">${esc(d.st)}</span><span>${F(d.bud)}</span></summary><div class="in"><div style="display:flex;gap:10px;flex-wrap:wrap">${d.photos.map(p => `<img src="${p}" alt="Inspiration" style="height:120px;border-radius:12px">`).join('')}</div><p>${esc(d.desc)}</p><p>Souhaité ${jour(d.date)}, ${esc(d.zone)}, ${esc(d.tel)}</p>${/Commande|Refus/.test(d.st) ? '' : `<div class="act"><label>Proposition<input id="pt-${d.ref}" value="${esc(d.prop?.txt || '')}" placeholder="Ce que nous réaliserons"></label><label>Prix en FCFA<input id="pp-${d.ref}" inputmode="numeric" value="${d.prop?.px || ''}"></label><button class="btn noir" data-a="prop" data-r="${d.ref}">Envoyer la proposition</button></div>`}<ul class="log">${d.log.map(l => `<li>${l[0]} : ${esc(l[1])}</li>`).join('')}</ul></div></details>`).join('') || '<p>Aucune demande sur mesure pour le moment.</p>';
  const row = (pic, nom, k, px, off) => `<div class="pr">${pic}<b>${nom}</b><input aria-label="Prix de ${nom}" inputmode="numeric" data-px="${k}" value="${px}"><label class="ck"><input type="checkbox" data-on="${k}" ${off ? '' : 'checked'}>Disponible</label></div>`;
  const cat = `<h3 style="margin:24px 0 8px">Catalogue</h3>${prods().map(p => row(cad('p-' + p.id), p.nom, 'p.' + p.id, p.px, p.off)).join('')}<h3 style="margin:32px 0 8px">Éléments de la box</h3>${Object.keys(B0.fleurs).map(k => { const x = el('fleurs', k); return row(cad(k == 'rose' ? 'c-rose' : 'f-' + k), x.nom, 'fleurs.' + k, x.px, x.off) }).join('')}${Object.keys(B0.cadeaux).map(k => { const x = el('cadeaux', k); return row(giftIco(k), x.nom, 'cadeaux.' + k, x.px, x.off) }).join('')}`;
  const med = `<p style="max-width:70ch">Choisissez une photo ou une vidéo pour chaque cadre : elle est recadrée automatiquement. L’aperçu reste dans ce navigateur, il ne change pas encore le site pour les autres visiteurs.</p><div class="mg">${['hero1', 'hero1b', 'hero2', 'hero3', 'eclosion', ...P0.map(p => 'p-' + p.id), ...GAL.map(g => g[0]), 's1', 's2', 's3', 's4', ...Object.keys(MEDIA).filter(k => /^[cf]-/.test(k))].map(k => `<div class="mc">${cad(k)}<b>${frName(k)}</b><label class="btn ghost" for="m-${k}"><i class="fa-solid fa-${k == 'eclosion' ? 'film' : 'image'}"></i>Remplacer<input type="file" id="m-${k}" data-med="${k}" accept="${k == 'eclosion' ? '' : 'image/jpeg,image/png,image/webp,'}video/mp4,video/webm"></label>${OV[k] ? `<button class="lien" data-unmed="${k}">Remettre l’original</button>` : ''}</div>`).join('')}</div>`;
  $('#admin').innerHTML = `<h2>Atelier</h2><p style="margin-top:12px;max-width:70ch">Démonstration sans mot de passe : les données restent dans ce navigateur. <a href="#accueil">Retour à la boutique</a></p><div class="kp"><div><b>${pay}</b>paiement${pay > 1 ? 's' : ''} à vérifier</div><div><b>${S.orders.filter(o => [2, 3, 4].includes(FLOW.indexOf(o.st))).length}</b>en production</div><div><b>${S.dem.filter(d => /Nouvelle|Modification/.test(d.st)).length}</b>demandes à étudier</div><div><b>${F(ca)}</b>encaissé et vérifié</div></div><div class="chips">${[['cmd', 'Commandes', 'receipt'], ['dem', 'Sur mesure', 'camera'], ['cat', 'Produits et prix', 'tags'], ['med', 'Photos et vidéos', 'images']].map(t => chip(tab == t[0], `data-tab="${t[0]}"`, `<i class="fa-solid fa-${t[2]}"></i> ${t[1]}`)).join('')}</div><br>${{ cmd, dem, cat, med }[tab]}`;
}
$('#admin').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const { a, r } = b.dataset; if (b.dataset.tab) tab = b.dataset.tab;
  if (b.dataset.unmed) { setMedia(b.dataset.unmed).catch(() => { }); toast('Image d’origine remise') }
  if (a == 'conf') { const w = document.getElementById('w-' + r); if (!w.value.trim()) { w.setAttribute('aria-invalid', true); w.focus(); return toast('Notez la référence vue dans Wave', 'triangle-exclamation') } setSt(r, 'Paiement confirmé', 'Paiement confirmé par l’atelier, réf. ' + w.value.trim()); toast('Paiement confirmé, production autorisée') }
  if (a == 'rej') setSt(r, 'Paiement non retrouvé', 'Paiement non retrouvé, commande suspendue');
  if (a == 'next') { const o = S.orders.find(x => x.ref == r); setSt(r, FLOW[FLOW.indexOf(o.st) + 1]) }
  if (a == 'prop') { const d = S.dem.find(x => x.ref == r), t = document.getElementById('pt-' + r), p = document.getElementById('pp-' + r), px = +p.value.replace(/\D/g, ''); if (!t.value.trim() || !px) return toast('Décrivez la création et indiquez un prix', 'triangle-exclamation'); d.prop = { v: (d.prop?.v || 0) + 1, txt: t.value.trim(), px, date: d.date }; d.st = 'Proposition envoyée'; d.log.push([stamp(), `Proposition n° ${d.prop.v} : ${F(px)}`]); save(); toast('Proposition visible dans le suivi du client') }
  admin();
});
$('#admin').addEventListener('change', e => { const mk = e.target.dataset.med, mf = e.target.files?.[0]; if (mk) { if (!mf) return; if (!/^(image\/(jpeg|png|webp)|video\/(mp4|webm))$/.test(mf.type)) return toast('Choisissez une photo JPG, PNG, WebP ou une vidéo MP4, WebM', 'triangle-exclamation'); if (mf.size > 6e7) return toast('Fichier trop lourd : 60 Mo maximum', 'triangle-exclamation'); setMedia(mk, mf).catch(() => { }); admin(); return toast(frName(mk) + ' : média remplacé') } const k = e.target.dataset.px || e.target.dataset.on; if (!k) return; const [g, id] = k.split('.'), st = g == 'p' ? S.pov : S.bov, kk = g == 'p' ? id : k, o = st[kk] = st[kk] || {}; if (e.target.dataset.px) { const v = +e.target.value.replace(/\D/g, ''); if (!v) return admin(); o.px = v } else o.off = e.target.checked ? 0 : 1; save(); paint(); drawBox(); toast('Boutique mise à jour') });

document.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') == 'true' && (e.target.value || e.target.checked)) { e.target.removeAttribute('aria-invalid'); const f = e.target.closest('form'); if (f && !f.querySelector('[aria-invalid=true]')) f.querySelectorAll('.err').forEach(x => x.textContent = '') } });

/* ---------- Navigation générale ---------- */
const go = h => { if (location.hash == h) document.querySelector(h)?.scrollIntoView(); else location.hash = h };
function route() { const ad = location.hash == '#atelier'; $('#admin').hidden = !ad; $('#site').hidden = ad; if (ad) { admin(); scrollTo(0, 0) } else { try { document.querySelector(location.hash || '#x')?.scrollIntoView() } catch { } } window.ScrollTrigger?.refresh() }
addEventListener('hashchange', route);
const FR_N = { hero1: 'Accueil, grand cadre', hero1b: 'Accueil, grand cadre (2e image)', hero2: 'Accueil, cadre carré', hero3: 'Accueil, petit cadre', eclosion: 'Vidéo au scroll', s1: 'Service Surprises', s2: 'Service Décoration', s3: 'Service Événements', s4: 'Service Ateliers' };
const frName = k => FR_N[k] || (k.startsWith('p-') ? prod(k.slice(2)).nom : k.startsWith('c-') ? 'Roses, teinte ' + COL[k.slice(2)].toLowerCase() : k.startsWith('f-') ? 'Box, ' + B0.fleurs[k.slice(2)].nom.toLowerCase() : 'Galerie, photo ' + k.slice(1));
const LEG = { cred: ['Crédits photo et vidéo', ''], cgv: ['Conditions de vente', 'Texte à rédiger et à faire valider avant l’ouverture : annulation, remboursement, substitution, livraison et acompte.'], conf: ['Confidentialité', 'Texte à rédiger et à faire valider avant l’ouverture : données collectées, durée de conservation, droits d’accès et de suppression. Les photos des clients ne sont publiées qu’avec leur accord explicite.'] };
document.addEventListener('click', e => {
  const t = e.target; const d = t.closest('button,a')?.dataset || {};
  if (t.tagName == 'DIALOG') t.close(); if ('close' in d) t.closest('dialog').close(); if (d.go) go(d.go); if (d.open) openProd(d.open);
  if (d.fav) { S.fav = S.fav.includes(d.fav) ? S.fav.filter(x => x != d.fav) : [...S.fav, d.fav]; save(); paint() }
  if (d.occ) { flt.occ = flt.occ == d.occ ? '' : d.occ; refresh(); if (flt.occ) $('#bouquets').scrollIntoView() }
  if (d.tr) { const x = TR[d.tr]; $('#bMin').value = x[1]; $('#bMax').value = x[2]; refresh() }
  if (t.closest('#fReset')) { Object.keys(flt).forEach(k => flt[k] = ''); $$('#filtres select').forEach(s => s.value = ''); $('#q').value = ''; $('#bMin').value = 0; $('#bMax').value = 1e5; refresh() }
  if (d.zoom) { $('#dZoom').innerHTML = `<button class="x" data-close aria-label="Fermer"><i class="fa-solid fa-xmark"></i></button>${cad(d.zoom)}`; $('#dZoom').showModal() }
  if (d.legal) { if (d.legal == 'cred') { const u = {}; Object.values(MEDIA).forEach(m => u[m[2]] = m); LEG.cred[1] = 'Images provisoires, recadrées pour le site. Merci à leurs auteurs.<br><br>' + Object.values(u).map(m => `${m[0]} : <a href="${m[2]}">${esc(m[1])}</a>, ${m[3] == 'CC0' ? 'CC0' : `<a href="https://creativecommons.org/licenses/by/2.0/">${m[3]}</a>`}`).join('<br>') } $('#dLegal').innerHTML = `<button class="x" data-close aria-label="Fermer"><i class="fa-solid fa-xmark"></i></button><div class="pad"><h2>${LEG[d.legal][0]}</h2><p style="margin-top:14px">${LEG[d.legal][1]}</p></div>`; $('#dLegal').showModal() }
  const m = $('#menu'), op = t.closest('#burger') ? !m.classList.contains('on') : false; if (t.closest('#burger') || m.classList.contains('on')) { m.classList.toggle('on', op); $('#burger').setAttribute('aria-expanded', op) }
});
/* Mobile : onglet actif et fenêtres que l'on ferme en glissant vers le bas */
{
  const tabs = $$('.bar a'), io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) tabs.forEach(a => a.toggleAttribute('aria-current', a.hash == '#' + (({ galerie: 'box', eclosion: 'bouquets' })[e.target.id] || e.target.id))) }), { rootMargin: '-45% 0px -50% 0px' });
  $$('#site > section[id]').forEach(s => io.observe(s));
  $$('dialog').forEach(d => {
    let y0 = null, dy = 0;
    d.addEventListener('touchstart', e => { y0 = innerWidth <= 760 && d.scrollTop <= 0 && !e.target.closest('input,textarea,select') ? e.touches[0].clientY : null; dy = 0 }, { passive: true });
    d.addEventListener('touchmove', e => { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (d.scrollTop > 0) { y0 = null; dy = 0 } d.style.transform = dy > 8 ? `translateY(${dy}px)` : '' }, { passive: true });
    d.addEventListener('touchend', () => { if (y0 == null) return; d.style.transform = ''; if (dy > 110) d.close(); y0 = null });
  });
}
paint(); drawBox(); badge(); if (location.hash) route();
