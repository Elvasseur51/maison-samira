/* Cadres photo et vidéo. Chaque cadre a une clé : l'espace atelier peut y placer une autre photo ou vidéo. */
const MEDIA = {
  "hero1": ["Hibiscus rouge en pleine floraison", "rawpixel", "https://www.rawpixel.com", "CC0"],
  "hero1b": ["Arums blancs et leur feuillage", "rawpixel", "https://www.rawpixel.com", "CC0"],
  "hero2": ["Bouquet de roses rouges emballé", "momo", "https://www.flickr.com/photos/kudumomo/2607130050/", "CC BY 2.0"],
  "hero3": ["Roses pastel serrées", "Clyde Robinson", "https://www.flickr.com/photos/crobj/494803274/", "CC BY 2.0"],
  "p-aube": ["Roses pastel", "Clyde Robinson", "https://www.flickr.com/photos/crobj/494803274/", "CC BY 2.0"],
  "p-nuit": ["Bouquet rond de roses rouge profond", "E'Lisa Campbell", "https://www.flickr.com/photos/eccampbellphotography/5419629292/", "CC BY 2.0"],
  "p-eclat": ["Roses roses", "Aaron Phillips", "https://www.flickr.com/photos/ampphoto/1446090416/", "CC BY 2.0"],
  "p-merci": ["Tulipes orange sur fond clair", "Lisa Brewster", "https://www.flickr.com/photos/sophistechate/3449794006/", "CC BY 2.0"],
  "p-lagune": ["Bouquet de roses blanches", "george ruiz", "https://www.flickr.com/photos/koadmunkee/3909587261/", "CC BY 2.0"],
  "p-oui": ["Roses fuchsia", "Clyde Robinson", "https://www.flickr.com/photos/crobj/1469726748/", "CC BY 2.0"],
  "p-velours": ["Roses rouges veloutées", "Dennis Hill", "https://www.flickr.com/photos/fontplaydotcom/3268459296/", "CC BY 2.0"],
  "p-bassam": ["Tournesols et fleurs rouges", "Rob Shenk", "https://www.flickr.com/photos/rcsj/3846717708/", "CC BY 2.0"],
  "p-major": ["Bouquet de tournesols", "Kelly Cookson", "https://www.flickr.com/photos/mscaprikell/6953297/", "CC BY 2.0"],
  "p-doudou": ["Roses pêche", "Mark Engelbrecht", "https://www.flickr.com/photos/menegue/13279526615/", "CC BY 2.0"],
  "p-reve": ["Roses anciennes", "Audrey", "https://www.flickr.com/photos/audreyjm529/295257304/", "CC BY 2.0"],
  "p-fete": ["Bouquet rouge de fin d’année", "Aaron Phillips", "https://www.flickr.com/photos/ampphoto/1445228333/", "CC BY 2.0"],
  "c-rouge": ["Roses rouges", "Karen", "https://www.flickr.com/photos/56832361@N00/1485142251/", "CC BY 2.0"],
  "c-rose": ["Roses roses", "Clyde Robinson", "https://www.flickr.com/photos/crobj/1775233884/", "CC BY 2.0"],
  "c-blanc": ["Roses blanches", "Christine Majul", "https://www.flickr.com/photos/kitkaphotogirl/410421672/", "CC BY 2.0"],
  "c-fuchsia": ["Roses fuchsia", "Clyde Robinson", "https://www.flickr.com/photos/crobj/1469726748/", "CC BY 2.0"],
  "c-peche": ["Roses pêche", "Mark Engelbrecht", "https://www.flickr.com/photos/menegue/13279526615/", "CC BY 2.0"],
  "c-or": ["Roses dorées", "Morgaine", "https://www.flickr.com/photos/morgaine/2675221506/", "CC BY 2.0"],
  "f-pivoine": ["Roses anciennes", "Audrey", "https://www.flickr.com/photos/audreyjm529/295257304/", "CC BY 2.0"],
  "f-tulipe": ["Tulipes pâles", "Matthias Bachmann", "https://www.flickr.com/photos/matthiasb2009/12557176134/", "CC BY 2.0"],
  "f-gerbera": ["Tournesols", "Rob Shenk", "https://www.flickr.com/photos/rcsj/3846717708/", "CC BY 2.0"],
  "f-lys": ["Arums", "rawpixel", "https://www.rawpixel.com", "CC0"],
  "g1": ["Bouquet rond de roses parme", "MissMessie", "https://www.flickr.com/photos/97335141@N00/5172171681/", "CC BY 2.0"],
  "g2": ["Anthurium rouge", "rawpixel", "https://www.rawpixel.com", "CC0"],
  "g3": ["Composition orange dans un pot en jute", "ProFlowers", "https://www.flickr.com/photos/proflowers/15255964274/", "CC BY 2.0"],
  "g4": ["Roses rouges et gypsophile", "Sharon Mollerus", "https://www.flickr.com/photos/clairity/568715474/", "CC BY 2.0"],
  "g5": ["Dahlia pêche", "danielbuechele", "https://www.flickr.com/photos/vultilion/", "CC BY 2.0"],
  "g6": ["Roses bicolores sur fond noir", "Sonny Abesamis", "https://www.flickr.com/photos/enerva/16229215579/", "CC BY 2.0"],
  "g7": ["Prairie fleurie", "rawpixel", "https://www.rawpixel.com", "CC0"],
  "g8": ["Fleur jaune en gros plan", "rawpixel", "https://www.rawpixel.com", "CC0"],
  "s1": ["Bouquet rouge dans un vase habillé de sucres d’orge", "ProFlowers", "https://www.flickr.com/photos/proflowers/15922772266/", "CC BY 2.0"],
  "s2": ["Centre de table fleuri", "Golf Resort Achental Team", "https://www.flickr.com/photos/chiemseehotel/15186434972/", "CC BY 2.0"],
  "s3": ["Bouquet de mariée", "E'Lisa Campbell", "https://www.flickr.com/photos/eccampbellphotography/5419629292/", "CC BY 2.0"],
  "s4": ["Compositions sous cloches de verre", "ProFlowers", "https://www.flickr.com/photos/proflowers/15255964454/", "CC BY 2.0"]};
MEDIA.eclosion = ['Vidéo d’une fleur rouge qui s’ouvre', 'MDN Web Docs', 'https://github.com/mdn/shared-assets', 'CC0'];
const PAL = { rose: ['#FBD3DC', '#F0A3B7'], rouge: ['#DD3B58', '#BC1F41'], blanc: ['#FFFDFA', '#F8EEEA'], fuchsia: ['#F0659A', '#D83C7D'], or: ['#F7E3AE', '#E8B94F'], peche: ['#FFDCC4', '#F9B895'] };
const WRAP = { poudre: ['#FBE3E8', '#F2C3CE', '#E3A2B2'], noir: ['#3A2830', '#1E1218', '#120A0E'], ivoire: ['#FFFFFF', '#F5EBE6', '#E2D2CA'], dore: ['#F3DDA2', '#DDB662', '#B98A35'] };
const RUB = { dore: ['#E8C675', '#B98A35'], rose: ['#E77F9D', '#B5446A'], noir: ['#3A2830', '#120A0E'], ivoire: ['#FFFFFF', '#DCC8BF'] };
const OV = {}; // médias remplacés : clé -> { url, video }
const mediaHtml = k => { const o = OV[k], a = (MEDIA[k] || [''])[0]; return o?.video ? `<video src="${o.url}" autoplay muted loop playsinline aria-label="${a}"></video>` : `<img src="${o ? o.url : `media/${k}.jpg`}" alt="${a}" ${k.startsWith('hero') ? '' : 'loading="lazy"'} draggable="false">` };
const cad = (k, cls = '') => `<span class="cad ${cls}" data-m="${k}">${mediaHtml(k)}</span>`;
const fillMedia = k => document.querySelectorAll(k ? `[data-m="${k}"]` : '[data-m]').forEach(e => { if (k || !e.children.length) e.innerHTML = mediaHtml(e.dataset.m) });
const bow = r => `<svg class="bow" viewBox="-60 -34 120 102" aria-hidden="true"><path d="M-4 4L-26 62L-14 56L-8 66L4 6Z" fill="${RUB[r][1]}"/><path d="M4 4L28 58L16 55L11 66L-3 6Z" fill="${RUB[r][0]}"/><path d="M0 0C-20-30-56-26-52-2C-50 20-18 16 0 0ZM0 0C20-30 56-26 52-2C50 20 18 16 0 0Z" fill="${RUB[r][0]}"/><path d="M0 0C-16-12-38-14-40-2C-34 8-14 6 0 0ZM0 0C16-12 38-14 40-2C34 8 14 6 0 0Z" fill="${RUB[r][1]}"/><rect x="-9" y="-9" width="18" height="18" rx="6" fill="${RUB[r][0]}"/></svg>`;
/* Photo encadrée : le passe-partout prend la couleur de l'emballage, le bandeau celle du ruban */
const framed = (k, wrap, rib) => `<span class="fr" style="--w:${WRAP[wrap][1]};--r:${RUB[rib][0]}">${cad(k)}<i class="band-r"></i>${bow(rib)}</span>`;
const ICO = { chocolats: 'cookie-bite', parfum: 'spray-can-sparkles', peluche: 'paw', bijou: 'gem', snacks: 'bowl-food', argent: 'money-bill-wave', carte: 'envelope' };
const giftIco = k => `<i class="gico fa-solid fa-${ICO[k]}"></i>`;
/* Box vue du dessus : couvercle, fleurs en photo, cadeaux en compartiments */
function boxArt({ forme = 'ronde', col = 'poudre', fleur = 'rose', fcol = 'rouge', gifts = [], rib = 'dore', taille = 'moyenne' }) {
  const w = WRAP[col], g = gifts.slice(0, 6);
  return `<div class="bx ${forme}" style="--w:${w[1]};--w0:${w[0]};--w2:${w[2]};--r:${RUB[rib][0]};--k:${{ petite: .82, moyenne: .92, grande: 1 }[taille]}"><div class="lid"><i></i><i></i>${bow(rib)}</div><div class="tray"><div class="dedans">${cad(fleur == 'rose' ? 'c-' + fcol : 'f-' + fleur, 'flw')}<div class="gs">${g.map(k => `<span class="g" data-id="${k}">${giftIco(k)}</span>`).join('') || '<small>Ajoutez des cadeaux</small>'}</div></div></div></div>`;
}
/* Remplacements enregistrés dans ce navigateur (IndexedDB) */
const DBM = () => new Promise((ok, ko) => { const r = indexedDB.open('maison-samira-medias', 1); r.onupgradeneeded = () => r.result.createObjectStore('m'); r.onsuccess = () => ok(r.result); r.onerror = ko });
async function setMedia(k, file) {
  if (OV[k]) URL.revokeObjectURL(OV[k].url);
  if (file) OV[k] = { url: URL.createObjectURL(file), video: file.type.startsWith('video/') }; else delete OV[k];
  fillMedia(k); if (k == 'eclosion') document.dispatchEvent(new Event('film'));
  const d = await DBM(), t = d.transaction('m', 'readwrite').objectStore('m'); file ? t.put(file, k) : t.delete(k);
}
const mediaReady = DBM().then(d => new Promise(ok => { const c = d.transaction('m').objectStore('m').openCursor(); c.onsuccess = () => { const r = c.result; if (!r) return ok(); OV[r.key] = { url: URL.createObjectURL(r.value), video: r.value.type.startsWith('video/') }; fillMedia(r.key); r.continue() }; c.onerror = ok })).catch(() => { });
fillMedia();
