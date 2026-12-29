/* Animations GSAP. Sans GSAP ou avec « réduire les animations », le site reste complet et lisible. */
if (window.gsap && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger, Flip, SplitText); ScrollTrigger.config({ ignoreMobileResize: true });
  const out = 'power4.out', fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* 1. Les cadres s'ouvrent, puis respirent */
  const tl = gsap.timeline({ defaults: { ease: 'power4.inOut' } });
  $$('.ar').forEach((f, i) => tl.from(f, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, clearProps: 'clipPath' }, i * .22).from(f.querySelector('.cad'), { scale: 1.5, duration: 1.7, ease: 'power3.out' }, .3 + i * .22));
  document.fonts.ready.then(() => SplitText.create('h1', { type: 'words,chars', mask: 'words', onSplit: s => gsap.from(s.chars, { yPercent: 115, rotation: 8, duration: 1, stagger: .028, ease: out, onComplete: () => s.revert() }) }));
  const heroOn = { trigger: '#accueil', start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' };
  gsap.timeline({ repeat: -1, delay: 3.5, scrollTrigger: heroOn }).fromTo('.alt', { clipPath: 'inset(100% 0 0% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 1.2, ease: 'power3.inOut' }).fromTo('.alt img', { scale: 1.3 }, { scale: 1, duration: 1.6, ease: 'power3.out' }, .1).to('.alt', { clipPath: 'inset(0% 0 100% 0)', duration: 1.2, ease: 'power3.inOut' }, '+=3').to({}, { duration: 3.4 });
  $$('.ar').forEach(f => gsap.to(f, { yPercent: -7 * f.dataset.sp, ease: 'none', scrollTrigger: { trigger: '#accueil', start: 'top top', end: 'bottom top', scrub: .6 } }));
  if (fine) { const mv = $$('.ar').map(f => [gsap.quickTo(f, 'x', { duration: 1, ease: 'power3' }), 12 * f.dataset.sp]); $('#accueil').addEventListener('pointermove', e => mv.forEach(([x, k]) => x((e.clientX / innerWidth - .5) * -k))) }

  /* 2. Catalogue : les cartes se réorganisent */
  M.grid = f => {
    const cards = $$('.card'), st = Flip.getState(cards); f();
    Flip.from(st, { targets: cards, duration: .55, ease: 'power3.inOut', absolute: false, onEnter: e => gsap.fromTo(e, { scale: .85, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, ease: out }), onComplete: () => ScrollTrigger.refresh() });
  };
  /* bouquets qui se redressent à l'entrée */
  ScrollTrigger.batch('.card', { start: 'top 92%', once: true, onEnter: b => { const c = b.map(x => x.querySelector('.pic')); gsap.from(c, { clipPath: 'inset(85% 0% 0% 0%)', duration: 1.1, stagger: .09, ease: 'power4.inOut', clearProps: 'clipPath' }); gsap.from(c.map(x => x.querySelector('.cad')), { scale: 1.5, duration: 1.5, stagger: .09, ease: 'power3.out', clearProps: 'transform' }) } });

  /* 3. La fleur s'ouvre au scroll et le cadre devient plein écran */
  $('.ecl').classList.add('js-ecl');
  const v = $('#film'), mots = $$('.mot'), pos = { t: 0 }; let ready = false;
  const seek = () => { if (ready && v.duration && !v.seeking && Math.abs(v.currentTime - pos.t * (v.duration - .06)) > .015) v.currentTime = pos.t * (v.duration - .06) };
  v.addEventListener('loadeddata', () => { ready = true; v.play().then(() => v.pause()).catch(() => { }).finally(seek) }); v.addEventListener('seeked', seek);
  gsap.set(mots.slice(1), { autoAlpha: 0, y: 60 });
  const small = innerWidth < 760, i0 = small ? 'inset(16% 14% 34% 14% round 200px 200px 20px 20px)' : 'inset(9% 36% 13% 36% round 300px 300px 20px 20px)';
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#eclosion', start: 'top top', end: small ? '+=190%' : '+=260%', pin: true, scrub: .6, anticipatePin: 1 } })
    .to(pos, { t: 1, duration: 3, onUpdate: seek }, 0)
    .fromTo('.film', { clipPath: i0 }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', duration: 1.7, ease: 'power2.inOut' }, 0).fromTo(v, { scale: small ? 1 : 1.25 }, { scale: 1, duration: 3 }, 0)
    .to(mots[0], { autoAlpha: 0, y: -60, duration: .35 }, .85).to(mots[1], { autoAlpha: 1, y: 0, duration: .35 }, 1.15)
    .to(mots[1], { autoAlpha: 0, y: -60, duration: .35 }, 2.05).to(mots[2], { autoAlpha: 1, y: 0, duration: .35 }, 2.35).to({}, { duration: .4 });

  /* 4. Box : chaque choix a sa réaction */
  M.box = fx => {
    if (fx.startsWith('drop')) { const g = $$(`#boxArt .g[data-id="${fx.slice(5)}"]`).pop(); if (g) gsap.from(g, { y: -220, scale: 1.8, rotation: 40, duration: .8, ease: 'bounce.out' }); gsap.fromTo('#boxArt .tray', { scale: .97 }, { scale: 1, duration: .6, delay: .28, ease: 'elastic.out(1,.4)' }) }
    else if (fx == 'fleurs') { gsap.fromTo('#boxArt .flw', { clipPath: 'circle(0% at 50% 60%)' }, { clipPath: 'circle(110% at 50% 60%)', duration: .8, ease: 'power3.out' }); gsap.from('#boxArt .flw img', { scale: 1.5, duration: 1, ease: 'power3.out' }) }
    else if (fx == 'bow') gsap.from('#boxArt .bow', { scale: 0, rotation: -40, duration: .6, ease: 'back.out(2.2)' });
    else gsap.fromTo('#boxArt .bx', { rotation: -3 }, { rotation: 0, duration: .6, ease: 'back.out(3)' });
  };
  gsap.from('#boxArt', { y: 120, rotation: -7, duration: 1.1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '#box .cfg', start: 'top 78%', once: true, onEnter: () => M.box('fleurs') } });
  M.prod = () => { gsap.from('#dProd .fr img', { scale: 1.3, duration: .7, ease: out }); gsap.from('#dProd .bow', { scale: .4, rotation: -25, duration: .5, ease: 'back.out(2.2)' }) };

  /* 5. L'article s'envole vers le panier */
  M.fly = (from, l) => {
    const a = from.getBoundingClientRect(), tgt = innerWidth <= 760 ? '#cartBar' : '#cartBtn', b = $(tgt).getBoundingClientRect(), d = document.createElement('div'); d.className = 'fly'; d.innerHTML = lineArt(l); document.body.append(d);
    gsap.timeline({ onComplete: () => d.remove() }).set(d, { left: a.left + a.width / 2 - 35, top: a.top - 20 }).to(d, { x: b.left + b.width / 2 - a.left - a.width / 2, duration: .8, ease: 'power1.in' }, 0).to(d, { y: b.top - a.top + 6, duration: .8, ease: 'power3.out' }, 0).to(d, { scale: .3, rotation: 200, duration: .8, ease: 'power2.in' }, 0);
    navigator.vibrate?.(12); gsap.fromTo(tgt, { scale: 1.35 }, { scale: 1, duration: .7, delay: .75, ease: 'elastic.out(1.1,.4)' });
  };

  /* 6. Titres de section et détails */
  document.fonts.ready.then(() => { $$('#site .band h2, .svc h2, .gal h2').forEach(h => SplitText.create(h, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: s => gsap.from(s.lines, { yPercent: 105, duration: .9, stagger: .1, ease: out, scrollTrigger: { trigger: h, start: 'top 88%', once: true } }) })); ScrollTrigger.refresh() });
  gsap.from('.sv', { yPercent: 35, rotation: i => [-4, 3, -3, 4][i], duration: 1, stagger: .09, ease: 'back.out(1.3)', clearProps: 'transform', scrollTrigger: { trigger: '#acc', start: 'top 85%', once: true } });
  gsap.from('.gf', { x: 260, duration: 1.2, stagger: .07, ease: out, clearProps: 'transform', scrollTrigger: { trigger: '#rail', start: 'top 85%', once: true } });
  gsap.from('.zones div', { scaleX: 0, transformOrigin: '0 50%', duration: .7, stagger: .04, ease: out, scrollTrigger: { trigger: '#zones', start: 'top 85%', once: true } });
  gsap.from('.path i', { scale: 0, rotation: -120, duration: .7, stagger: .15, ease: 'back.out(2)', scrollTrigger: { trigger: '.path', start: 'top 85%', once: true } });

  /* 7. Boutons magnétiques */
  if (fine) $$('.mag').forEach(b => { const x = gsap.quickTo(b, 'x', { duration: .4, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .4, ease: 'power3' }); b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .25); y((e.clientY - r.top - r.height / 2) * .35) }); b.addEventListener('pointerleave', () => { x(0); y(0) }) });
}

/* Vidéo : chargée en entier pour un défilement image par image fluide */
{
  const f = $('#film'), src = innerWidth <= 760 ? 'media/eclosion-m.mp4' : 'media/eclosion.mp4', load = async () => { if (OV.eclosion) return f.src = OV.eclosion.url; try { f.src = URL.createObjectURL(await (await fetch(src)).blob()) } catch { f.src = src } };
  mediaReady.then(() => { new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); load() } }, { rootMargin: '2500px' }).observe($('#eclosion')) });
  document.addEventListener('film', load);
  if (!$('.js-ecl')) f.controls = true;
}
